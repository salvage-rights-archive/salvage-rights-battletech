// The creators: what the Dig Digests credit to whom is in the light index (run with -u to write it again after a digest changed), nobody is missing, and nothing is
// counted twice.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ARCHAEOLOGY_LEADS } from "../../data/archaeology-leads";
import { FANZINES } from "../../data/fanzines";
import { FICTION_SITES } from "../../data/fiction-sites";
import { AND_OTHERS, GROUPS, SITE_MAKERS, peopleOf } from "../../data/people";
import { ARMORY_TYPES } from "../../data/solaris7-armories";
import type { ArmoryDigest } from "../../data/solaris7-armory-designs";
import type { Solaris7Command } from "../../data/solaris7-commands";
import type { Solaris7Writing } from "../../data/solaris7-writings";
import { ON_SOLARIS7, SAME_PEOPLE, samePerson } from "../../data/same-person";
import { SHARED_SITE_PEOPLE } from "../../data/shared-site-people";
import { CREATORS, CREATOR_ROWS, creatorByName, creatorMeta, creatorWorks } from "./creators";
import { designersOf } from "./fan-lists";
import { FAN_UNITS } from "./fan-units";
import { leadDigest } from "./archaeology";
import { SHARED_SITES, sharedDigest, sharedHref } from "./shared-sites";
import type { SharedWorks } from "./shared-sites";
import { SOLARIS7_AUTHORS, plainName } from "./solaris7-authors";

const digest = <T,>(id: string): T => (JSON.parse(readFileSync(`digests/${id}.json`, "utf8")) as { data: T }).data;
const KINDS = ["Units", "Equipment", "Rules", "Scenarios", "Campaigns", "Factions", "RPG", "Planets", "Fiction", "Articles", "Tools"] as const;
type Kind = (typeof KINDS)[number];
/** What a forum work is, by the first of its kinds that says so. The rest are units under another name. */
const BAY_KINDS: Readonly<Record<string, Kind>> = { Equipment: "Equipment", Rules: "Rules", Scenario: "Scenarios", Campaign: "Campaigns", Faction: "Factions", "Mercenary unit": "Factions", NPCs: "RPG", Lore: "Articles", Fiction: "Fiction", Crossover: "Articles", Artwork: "Articles" };
/** What a work of the old Solaris7 is, by its category there. The rest are articles. */
const WRITING_KINDS: Readonly<Record<string, Kind>> = { Novella: "Fiction", "Short Stories": "Fiction", "Story vault": "Fiction", "House Rules": "Rules", Tool: "Tools", Scenario: "Scenarios", Campaign: "Campaigns", Equipment: "Equipment" };
/** A note about the author is on their page, and is no work of theirs. */
const ABOUT = "About the author";

function index(): string {
  const people = new Map<string, { name: string; counts: Map<Kind, number>; writes: boolean }>();
  /** The names of the units each person has anywhere, to know one again on another site. */
  const unitNames = new Map<string, Set<string>>();
  const namesOf = (site: string, name: string): Set<string> => {
    const key = samePerson(site, name)?.name ?? `${site} ${plainName(name) || name}`;
    const known = unitNames.get(key) ?? new Set<string>();
    unitNames.set(key, known);
    return known;
  };
  const add = (name: string, kind: Kind, n: number, writes = false) => {
    const key = plainName(name) || name;
    const one = people.get(key) ?? { name, counts: new Map<Kind, number>(), writes: false };
    one.counts.set(kind, (one.counts.get(kind) ?? 0) + n);
    one.writes ||= writes;
    people.set(key, one);
  };
  for (const author of SOLARIS7_AUTHORS) {
    // A design on two of an author's lists is one design, and so is one that the forum has too.
    const units = new Set<string>();
    const names = namesOf(ON_SOLARIS7, author.name);
    const weapons = new Set<string>();
    for (const [key] of author.armories) {
      digest<ArmoryDigest>(`armory/${key}`).designs.forEach((list, type) => {
        for (const [name] of list) {
          (ARMORY_TYPES[type] === "Weapon" ? weapons : units).add(`${String(type)} ${plainName(name) || name}`);
          names.add(plainName(name));
        }
      });
    }
    if (units.size > 0) add(author.name, "Units", units.size);
    if (weapons.size > 0) add(author.name, "Equipment", weapons.size);
    if (author.bay === undefined) continue;
    for (const work of digest<{ bay: { works: readonly { title: string; kinds: readonly string[] }[] } }>(author.bay.digest).bay.works) {
      const known = work.kinds.find((kind) => kind in BAY_KINDS || /Mech|Vehicle|Aerospace|Ship|Armor/.test(kind)) ?? "";
      const kind = BAY_KINDS[known] ?? "Units";
      if (kind !== "Units" || !names.has(plainName(work.title))) add(author.name, kind, 1);
    }
  }
  for (const work of digest<readonly Solaris7Writing[]>("list/solaris7-writings")) for (const name of peopleOf(work.author)) add(name, WRITING_KINDS[work.kind ?? ""] ?? "Articles", work.kind === ABOUT ? 0 : 1, true);
  for (const { player } of digest<readonly Solaris7Command[]>("list/solaris7-commands")) for (const name of peopleOf(player)) add(name, "Factions", 1, true);
  for (const planet of digest<readonly { kind: string; maker: string }[]>("list/fan-planets")) {
    if (planet.kind === "official") continue;
    // One is credited to an armory: it is its keeper's.
    const keeper = SOLARIS7_AUTHORS.find((author) => author.armories.some((row) => plainName(row[1]).startsWith(plainName(planet.maker))));
    add(people.has(plainName(planet.maker)) ? planet.maker : (keeper?.name ?? planet.maker), "Planets", 1);
  }
  for (const lead of ARCHAEOLOGY_LEADS) {
    const makers = (SITE_MAKERS[lead.id] ?? []).filter((name) => name !== AND_OTHERS);
    if (makers.length > 0) for (const title of digest<{ Units?: readonly string[] }>(leadDigest(lead)).Units ?? []) for (const name of makers) namesOf(lead.id, name).add(plainName(title));
  }
  const again: string[] = [];
  for (const site of SHARED_SITES) {
    for (const [name] of SHARED_SITE_PEOPLE[site.id]?.people ?? []) {
      const known = namesOf(site.id, name);
      const units = (digest<SharedWorks>(sharedDigest(site.id, name))[name] ?? expect.fail(`${name} has no works of ${site.id}`)).filter((work) => work[1] === undefined || work[1] === "Units" || typeof work[2] === "number");
      const repeated = units.filter(([title]) => plainName(title) !== "" && known.has(plainName(title))).length;
      if (repeated > 0) again.push(`  ${JSON.stringify([site.id, name, repeated])},`);
      for (const [title] of units) known.add(plainName(title));
    }
  }
  const rows = [...people.values()].sort((a, b) => (a.name < b.name ? -1 : 1)).map(({ name, counts, writes }) => `  ${JSON.stringify([name, ...KINDS.map((kind) => counts.get(kind) ?? 0), writes ? 1 : 0])},`);
  return `// GENERATED by creators.test.ts (npx vitest run creators -u): how much the Dig Digests credit to each player of the old and the new Solaris7, and to the makers of planets.
export const DIGEST_KINDS = ${JSON.stringify(KINDS)} as const;
/** [name, works of each kind in the order above, 1 where they have stories, articles, rules or commands on the old site] */
export const DIGEST_PEOPLE: readonly (readonly [name: string, ...counts: number[]])[] = [
${rows.join("\n")}
];
/** [a site that many share, a person, how many of their units there they have elsewhere too, under the same name] */
export const REPEATED_UNITS: readonly (readonly [site: string, name: string, units: number])[] = [
${again.join("\n")}
];
`;
}

describe("the creators", () => {
  it("have what the digests credit to them in the light index", async () => {
    await expect(index()).toMatchFileSnapshot("../../data/solaris7-people.ts");
  });

  it("are everyone the data credits, one row for each name", () => {
    expect(new Set(CREATOR_ROWS.map((row) => row.id)).size).toBe(CREATOR_ROWS.length);
    expect(new Set(CREATORS.map((who) => plainName(who.name) || who.name)).size).toBe(CREATORS.length);
    const credited = [
      ...FAN_UNITS.flatMap(designersOf),
      ...Object.values(SITE_MAKERS).flat().filter((name) => name !== AND_OTHERS),
      ...FICTION_SITES.flatMap((site) => site.works.flatMap((work) => peopleOf(work[1]))),
      ...FANZINES.flatMap((zine) => [...(zine.anthology === true ? [] : peopleOf(zine.by)), ...zine.issues.flatMap((issue) => (issue.contents ?? []).flatMap((item) => peopleOf(item[1])))]),
      ...SOLARIS7_AUTHORS.map((author) => author.name),
    ];
    expect(credited.filter((name) => creatorByName(name) === undefined)).toEqual([]);
    for (const lead of ARCHAEOLOGY_LEADS) expect(CREATORS.some((who) => who.sites.some((site) => site.id === lead.id)), lead.id).toBe(true);
    for (const id of Object.keys(SITE_MAKERS)) expect([...ARCHAEOLOGY_LEADS, ...FICTION_SITES].some((site) => site.id === id), id).toBe(true);
    expect([...GROUPS].filter((name) => creatorByName(name)?.group !== true)).toEqual([]);
    for (const who of CREATORS) expect((creatorWorks(who) ?? 0) + who.sites.length, who.name).toBeGreaterThan(0);
    for (const row of CREATOR_ROWS) for (const value of ["kind", "from", "who"]) expect(row.values?.[value]?.length, `${row.name} ${value}`).toBeGreaterThan(0);
  });

  it("have each designer of a shared site by name, with every work of theirs, and what nobody signed under the site", () => {
    for (const { id } of SHARED_SITES) {
      for (const [name, ...counts] of SHARED_SITE_PEOPLE[id]?.people ?? []) {
        const site = CREATORS.flatMap((who) => who.sites).find((one) => one.to === sharedHref(id, name));
        expect(site?.works, `${name} on ${id}`).toBe(counts.reduce((sum, n) => sum + n, 0));
      }
    }
    // What is official is under Catalyst's name there, and is no fan's.
    expect(creatorByName("Catalyst Game Labs")).toBeUndefined();
    expect(CREATORS.filter((who) => /\S+@[\w-]+\.\w/.test(who.name))).toEqual([]);
  });

  it("are one on several sites only where it is proven, and are told apart by the site otherwise", () => {
    for (const { name, on, proof, aka } of SAME_PEOPLE) {
      expect(proof.length, name).toBeGreaterThan(5);
      expect(creatorByName(name)?.proof, name).toBe(proof);
      expect(Object.keys(on).length + (aka ?? []).length, name).toBeGreaterThan(1);
    }
    for (const who of CREATORS) {
      const sites = new Set([...who.places.map((place) => (place === "Solaris7" ? ON_SOLARIS7 : place)).filter((place) => place !== "here"), ...who.sites.map((site) => site.id)]);
      if (sites.size > 1) expect(who.proof, `${who.name}: ${[...sites].join(", ")}`).toBeDefined();
    }
    expect(creatorByName("Rook")?.namesakes).toEqual(["Rook (Mordel)"]);
    expect(creatorByName("Rook (Mordel)")?.sites.map((site) => site.id)).toEqual(["mordel"]);
    expect(creatorByName("Original_Lucho")?.sites.map((site) => site.id)).toEqual(["mordel"]);
  });

  it("have Ashley Pollard once, with the magazine, the blog, the 'Mechs and the weapons", () => {
    const ashley = creatorByName("Ashley Pollard (Paint it Pink)");
    expect(CREATORS.filter((who) => who.name.includes("Ashley Pollard")).map((who) => who.name)).toEqual(["Ashley Pollard (Paint it Pink)"]);
    // The MekTek that the Fanon Wiki credits is not known to be the magazine.
    expect(creatorByName("MekTek")?.sites.map((site) => site.id)).toEqual(["fanonwiki"]);
    expect(ashley?.namesakes).toEqual([]);
    expect(ashley?.sites.map((site) => site.id).sort()).toEqual(["mektek", "paint_it_pink"]);
    expect(ashley?.works.filter((work) => work.kind === "Equipment" && work.to?.includes("id=mektek-") === true)).toHaveLength(12);
    expect(ashley?.counts).toMatchObject({ Units: 3, Equipment: 12, Magazines: 1 });
  });
  it("have each layout counted, and nothing twice", () => {
    const meta = (name: string) => creatorMeta(creatorByName(name) ?? expect.fail(name));
    const fuji = FAN_UNITS.filter((unit) => unit.by === "MT.fuji" && unit.base !== true).length;
    expect(meta("MT.fuji")).toMatch(new RegExp(`^${String(fuji)} units of \\d+ chassis, all in the app$`));
    // Two on one credit both have it.
    expect(creatorByName("Shotaro")?.layouts).toBe(FAN_UNITS.filter((unit) => /Shotaro/.test(unit.by ?? "")).length);
    // His site counts every layout, built or not; what is in the app is among them.
    // Of the eight on Mordel, six are among those.
    expect(creatorByName("CJ_Keys")?.counts.Units).toBe((ARCHAEOLOGY_LEADS.find((lead) => lead.id === "henderson")?.designs?.layouts ?? 0) + 2);
    // Thunder's two saved lists have seven designs in common.
    expect(creatorByName("Thunder")?.counts.Units).toBeLessThan(250 + (SHARED_SITE_PEOPLE["mordel"]?.people.find(([name]) => name === "Thunder")?.[1] ?? 0));
    expect(meta("Chris Hart")).toBe("1 book · shares in the 21 works of Built for War fan TRO");
  });
});
