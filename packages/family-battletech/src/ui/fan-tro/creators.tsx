// Everyone whose work is in the Fan TROs, in one list: the designers of the units, the makers of the recovered sites, Solaris7's players, and the writers of rules,
// scenarios, planets, fiction and magazines. One name is one creator, however the sources write it, and what is counted is each layout, not each chassis.
import type { ListRow, ListSort } from "@salvage-rights/shared";
import { ARCHAEOLOGY_LEADS, LEAD_KINDS } from "../../data/archaeology-leads";
import { ARCHAEOLOGY_SITES } from "../../data/archaeology-tro";
import { SALVAGE_RIGHTS_PUBLISHER } from "../../data/fan-tro";
import { FORUM_PLANET_MAKERS } from "../../data/fan-planets";
import { FANZINES } from "../../data/fanzines";
import { FICTION_SITES } from "../../data/fiction-sites";
import { MEKTEK } from "../../data/mektek-gear";
import { otherWork } from "../../data/not-stories";
import type { OtherWork } from "../../data/not-stories";
import { AND_OTHERS, GROUPS, SITE_MAKERS, peopleOf } from "../../data/people";
import { ON_SOLARIS7, SAME_PEOPLE, nameKeeper } from "../../data/same-person";
import { SHARED_SITE_PEOPLE } from "../../data/shared-site-people";
import { TABLE_GEAR, tableGearId } from "../../data/site-gear";
import { SITE_RULES, rulePageOf } from "../../data/site-rules";
import { SITE_SCENARIOS } from "../../data/site-scenarios";
import { DIGEST_KINDS, DIGEST_PEOPLE, REPEATED_UNITS } from "../../data/solaris7-people";
import { creatorHref, fanzineHref, gearHref, makerHref, ruleHref, scenarioHref, siteHref } from "./archaeology";
import { armoryBuilt } from "./armories";
import { FAN_UNITS, designerOf } from "./fan-units";
import { AMMO_WEAPONS, GEAR, PLEIADES, TEAM, UNIT_ROWS, byName, count, designersOf, tableMaker } from "./fan-lists";
import { SOLARIS7_AUTHORS, authorHref, authorState, plainName } from "./solaris7-authors";
import type { Solaris7Author } from "./solaris7-authors";
import { SHARED_SITES, sharedHref } from "./shared-sites";
import { StateMark } from "./WiringMark";

export const WORK_KINDS = [...LEAD_KINDS, "Planets", "Fiction", "Books", "Articles", "Magazines"] as const;
export type WorkKind = (typeof WORK_KINDS)[number];
type Counts = Partial<Record<WorkKind, number>>;

/** A work with a page to open: ours, or its own on the web. */
export interface CreatorWork {
  readonly title: string;
  readonly kind: WorkKind;
  readonly place: string;
  readonly to?: string;
  readonly href?: string;
}
export interface CreatorSite {
  readonly id: string;
  readonly title: string;
  readonly to?: string;
  readonly href?: string;
  /** Its works, or on a site where every work names its writer, those of this one. */
  readonly works: number;
  /** Others made it too, and it does not say of each work who did. */
  readonly shared: boolean;
  readonly kinds: readonly WorkKind[];
}
export interface Creator {
  readonly name: string;
  /** Their name on the site itself, where someone else has it too and ours adds the site. */
  readonly called: string;
  /** Others of that name, on other sites: nothing proves that they are the same person. */
  readonly namesakes: readonly string[];
  /** Why their work on several sites is together. */
  readonly proof?: string;
  /** Their name on Solaris7, where it is another. */
  readonly solaris7?: string;
  /** Whose lists on the Fan units page have their units. */
  readonly makers: readonly string[];
  /** A club, a team, a publication, or a site whose maker nobody names. */
  readonly group: boolean;
  readonly counts: Readonly<Counts>;
  /** Their units you can open here: how many layouts, of how many chassis. */
  readonly layouts: number;
  readonly chassis: number;
  readonly sites: readonly CreatorSite[];
  readonly works: readonly CreatorWork[];
  readonly author?: Solaris7Author;
  /** Where the counted works are: a site's id, Solaris7, or our own pages. */
  readonly places: readonly string[];
}

const SOLARIS7 = "Solaris7";
const HERE = "here";
interface Draft {
  name: string;
  called: string;
  readonly makers: Set<string>;
  group: boolean;
  /** What is credited to them by name, and what a site of their own holds, by place. The larger of the two is the count: a site's own works are among those it holds. */
  readonly named: Map<string, Counts>;
  readonly held: Map<string, Counts>;
  layouts: number;
  readonly chassis: Set<string>;
  readonly sites: CreatorSite[];
  readonly works: CreatorWork[];
  author?: Solaris7Author;
}
const drafts = new Map<string, Draft>();
function creator(name: string, group = GROUPS.has(name)): Draft {
  const key = plainName(name) || name;
  const known = drafts.get(key);
  if (known !== undefined) return known;
  const made: Draft = { name, called: name, makers: new Set(), group, named: new Map(), held: new Map(), layouts: 0, chassis: new Set(), sites: [], works: [] };
  drafts.set(key, made);
  return made;
}
function add(who: Draft, place: string, kind: WorkKind, n = 1): void {
  const counts = who.named.get(place) ?? {};
  counts[kind] = (counts[kind] ?? 0) + n;
  who.named.set(place, counts);
}
const SITE_TITLES = new Map<string, string>([...ARCHAEOLOGY_SITES, ...ARCHAEOLOGY_LEADS, ...FICTION_SITES].map((site) => [site.id, site.title]));
const keep = nameKeeper((site) => SITE_TITLES.get(site) ?? site);
/** The creator that a name on a site stands for (data/same-person.ts). */
function creatorOn(site: string, name: string, group = GROUPS.has(name)): Draft {
  const known = keep(site, name);
  const who = creator(known, group);
  if (known.startsWith(`${name} (`)) who.called = name;
  return who;
}
const total = (counts: Counts): number => Object.values(counts).reduce((sum, n) => sum + n, 0);

// Our own names first, then Solaris7's, whose spelling the author pages have.
creator(PLEIADES, false);
creator(TEAM, true);
for (const author of SOLARIS7_AUTHORS) {
  const who = creatorOn(ON_SOLARIS7, author.name);
  who.author = author;
  // Beside the saved lists: the designs built from pages that name no list we have, and those a list lacks.
  const more = author.loose.length + author.armories.reduce((sum, row) => sum + armoryBuilt(row)[2], 0);
  if (more > 0) add(who, SOLARIS7, "Units", more);
}
for (const [name, ...counts] of DIGEST_PEOPLE) {
  DIGEST_KINDS.forEach((kind, i) => {
    if ((counts[i] ?? 0) === 0) return;
    // The planets are from several sites.
    if (kind === "Planets" && FORUM_PLANET_MAKERS.includes(name)) add(creatorOn("battletech_forum", name), "battletech_forum", kind, counts[i]);
    else if (kind === "Planets") add(creator(name), HERE, kind, counts[i]);
    else add(creatorOn(ON_SOLARIS7, name), SOLARIS7, kind, counts[i]);
  });
}

// The recovered sites, and the fiction sites with no page of ours.
interface FoundSite extends Omit<CreatorSite, "works" | "shared" | "kinds"> {
  readonly counts: Counts;
}
const LEAD_IDS = new Set(ARCHAEOLOGY_LEADS.map((lead) => lead.id));
const FICTION = new Map(FICTION_SITES.map((site) => [site.id, site]));
const OTHER_KINDS: Readonly<Record<OtherWork, WorkKind>> = { Campaign: "Campaigns", Article: "Articles", Gallery: "Articles", Index: "Articles", Magazine: "Magazines", Book: "Books", Rules: "Rules" };
/** What a work on a fiction site is: not all of them are fiction. */
const kindOfWork = (url: string): WorkKind => {
  const other = otherWork(url);
  return other === undefined ? "Fiction" : OTHER_KINDS[other];
};
/** A lead's own counts with the works listed for reading: a campaign or a rule among those may be in its own counts already. */
const withWorks = (counts: Counts, id: string): Counts => {
  const listed: Counts = {};
  for (const [, , , url] of FICTION.get(id)?.works ?? []) listed[kindOfWork(url)] = (listed[kindOfWork(url)] ?? 0) + 1;
  return { ...counts, ...Object.fromEntries(Object.entries(listed).map(([kind, n]) => [kind, Math.max(n, counts[kind as WorkKind] ?? 0)])) };
};
const SITES: readonly FoundSite[] = [
  ...ARCHAEOLOGY_SITES.map((site) => ({ id: site.id, title: site.title, to: siteHref(site.id), counts: { Units: (site.designIds ?? []).length, Equipment: site.itemIds.length + (site.armor ?? []).length } })),
  ...ARCHAEOLOGY_LEADS.map((lead) => ({ id: lead.id, title: lead.title, to: siteHref(lead.id), counts: withWorks({ ...lead.counts, ...(lead.designs === undefined ? {} : { Units: Math.max(lead.designs.layouts, lead.counts.Units ?? 0) }) }, lead.id) })),
];
// On a site that many share, each work is its designer's, and only what nobody signed stands under the site's own title.
const signed = new Map<string, Counts>();
/** The units a person has there that they have elsewhere too: these count once. */
const repeated = new Map(REPEATED_UNITS.map(([site, name, n]) => [`${site} ${name}`, n]));
for (const { id } of SHARED_SITES) {
  const { kinds, people } = SHARED_SITE_PEOPLE[id] ?? { kinds: [], people: [] };
  signed.set(id, Object.fromEntries(kinds.map((kind, i) => [kind, people.reduce((sum, row) => sum + Number(row[i + 1] ?? 0), 0)])));
}
const TITLES = new Map(SITES.map((site) => [site.id, site.title]));
/** Who made a site: the people it names, or itself. */
const makersOf = (id: string): readonly string[] => {
  const title = TITLES.get(id);
  return (SITE_MAKERS[id] ?? [AND_OTHERS]).flatMap((name) => (name !== AND_OTHERS ? [name] : title === undefined ? [] : [title]));
};
for (const { counts: held, ...site } of SITES) {
  const theirs = signed.get(site.id);
  const counts: Counts = theirs === undefined ? held : Object.fromEntries(Object.entries(held).map(([kind, n]) => [kind, Math.max(0, n - (theirs[kind as WorkKind] ?? 0))]));
  if (theirs !== undefined && total(counts) === 0) continue;
  const makers = makersOf(site.id);
  for (const name of makers) {
    const who = creatorOn(site.id, name, GROUPS.has(name) || SITE_MAKERS[site.id]?.includes(name) !== true);
    // A site's own title stands for everyone who worked on it, so all of it is counted there.
    const shared = makers.length > 1 && name !== site.title;
    who.sites.push({ ...site, works: total(counts), shared, kinds: WORK_KINDS.filter((kind) => (counts[kind] ?? 0) > 0) });
    if (!shared) who.held.set(site.id, counts);
  }
}

// What is credited to a name: units, gear, rules, scenarios, fiction and magazines.
const chassisKey = new Map(UNIT_ROWS.flatMap((row) => row.group.models.map((unit) => [unit.id, row.id] as const)));
for (const unit of FAN_UNITS.filter((one) => one.base !== true)) {
  const site = /archaeology\/site\?id=(.+)$/.exec(unit.about)?.[1];
  const names = unit.by !== undefined ? designersOf(unit) : designerOf(unit) !== undefined ? [] : site === undefined ? [unit.maker] : makersOf(decodeURIComponent(site));
  for (const name of new Set(names)) {
    const who = site !== undefined ? creatorOn(decodeURIComponent(site), name) : unit.maker === PLEIADES || unit.maker === TEAM ? creator(name) : creatorOn(ON_SOLARIS7, name);
    who.layouts += 1;
    who.makers.add(unit.maker);
    who.chassis.add(chassisKey.get(unit.id) ?? unit.id);
    // Solaris7's lists hold the ones not built yet too, so these are only counted where they are more.
    if (site !== undefined) add(who, decodeURIComponent(site), "Units");
    else if (unit.maker === PLEIADES || unit.maker === TEAM) add(who, HERE, "Units");
    else who.held.set(SOLARIS7, { Units: (who.held.get(SOLARIS7)?.Units ?? 0) + 1 });
  }
}
for (const { maker, site } of GEAR) {
  if (site !== undefined) for (const name of makersOf(site).filter((one) => makersOf(site).length === 1 || one === maker)) add(creatorOn(site, name), site, "Equipment");
  else if (maker === PLEIADES) add(creator(maker), HERE, "Equipment");
}
const creditedOr = (credit: string, site: string): readonly string[] => {
  const names = peopleOf(credit);
  // A credit that is only the site's name says no more than its makers do.
  return names.length === 1 && names[0] === credit && !drafts.has(plainName(credit)) && makersOf(site).length > 0 ? makersOf(site) : names;
};
for (const site of SITE_RULES) for (const name of creditedOr(site.maker, site.id)) creatorOn(site.id, name).works.push({ title: site.name, kind: site.tool ? "Tools" : site.game === undefined ? "Rules" : "Scenarios", place: site.id, to: (site.game === undefined ? ruleHref : scenarioHref)(rulePageOf(site)) });
for (const item of TABLE_GEAR) for (const name of creditedOr(item.by ?? tableMaker(item), item.site)) creatorOn(item.site, name).works.push({ title: item.name, kind: "Equipment", place: item.site, to: gearHref(tableGearId(item)) });
// MekTek's weapons come from a page of the magazine, not from a recovered site's list, so they are named here. Each has its ammunition on its own page.
for (const { row, maker } of GEAR) if (maker === MEKTEK && !AMMO_WEAPONS.has(row.id)) for (const name of peopleOf(maker)) creatorOn("mektek", name).works.push({ title: row.name, kind: "Equipment", place: "mektek", to: gearHref(row.id) });
for (const type of SALVAGE_RIGHTS_PUBLISHER.classes) creator(TEAM).works.push({ title: type.name, kind: "Rules", place: HERE, to: ruleHref(type.id) });
for (const one of SITE_SCENARIOS) for (const name of creditedOr(one.maker, one.site)) creatorOn(one.site, name).works.push({ title: one.name, kind: "Scenarios", place: one.site, to: scenarioHref(one.id) });
const ANTHOLOGIES = new Set(FANZINES.filter((zine) => zine.anthology === true).map((zine) => zine.home?.url));
for (const site of FICTION_SITES) {
  const kinds = new Set(site.works.map((work) => kindOfWork(work[3])));
  const makers = new Map<string, number>();
  for (const [title, credit, , href] of site.works) {
    const named = peopleOf(credit);
    // A story whose writer the archive does not name is counted for the site.
    for (const name of named.length > 0 ? named : [TITLES.get(site.id) ?? site.title]) {
      const who = creatorOn(site.id, name, GROUPS.has(name) || named.length === 0);
      who.works.push({ title, kind: kindOfWork(href), place: site.id, href });
      makers.set(name, (makers.get(name) ?? 0) + 1);
    }
  }
  if (LEAD_IDS.has(site.id) || ANTHOLOGIES.has(site.url)) continue;
  for (const [name, works] of makers) creatorOn(site.id, name).sites.push({ id: site.id, title: site.title, href: site.url, works, shared: false, kinds: WORK_KINDS.filter((kind) => kinds.has(kind)) });
}
for (const zine of FANZINES) {
  const to = fanzineHref(zine);
  // The books of an anthology are among the works of fiction above.
  if (zine.anthology !== true) for (const name of peopleOf(zine.by)) {
    const who = creator(name);
    who.works.push({ title: `${zine.title} (${count(zine.issues.length, "issue", "issues")})`, kind: "Magazines", place: HERE, to });
  }
  for (const issue of zine.issues) for (const [title, by, kind] of issue.contents ?? []) for (const name of peopleOf(by)) creator(name).works.push({ title: `${title}, in ${issue.name}`, kind: kind === "Story" ? "Fiction" : "Articles", place: HERE, to });
}
// Last, so that the names above keep their plain form: nobody here is someone in a magazine for having the same name.
for (const who of [...drafts.values()]) keep(HERE, who.name);
for (const { id, title } of SHARED_SITES) {
  const { kinds, people } = SHARED_SITE_PEOPLE[id] ?? { kinds: [], people: [] };
  for (const [name, ...counts] of people) {
    const who = creatorOn(id, name);
    kinds.forEach((kind, i) => {
      const n = counts[i] ?? 0;
      if (n === 0) return;
      const own = kind === "Units" ? n - (repeated.get(`${id} ${name}`) ?? 0) : n;
      if (own > 0) add(who, id, kind, own);
    });
    who.sites.push({ id, title, to: sharedHref(id, name), works: counts.reduce((sum, n) => sum + n, 0), shared: false, kinds: kinds.filter((_, i) => (counts[i] ?? 0) > 0) });
  }
}

const CALLED = new Map<string, string[]>();
for (const { name, called } of drafts.values()) {
  const key = plainName(called) || called;
  CALLED.set(key, [...(CALLED.get(key) ?? []), name]);
}
const AKA = new Map(SAME_PEOPLE.map((one) => [one.name, [...Object.values(one.on), ...(one.aka ?? [])].join(" ")]));
const PROOFS = new Map(SAME_PEOPLE.map((one) => [one.name, one.proof]));
function finish({ named, held, chassis, makers, ...rest }: Draft): Creator {
  for (const work of rest.works) {
    const counts = named.get(work.place) ?? {};
    counts[work.kind] = (counts[work.kind] ?? 0) + 1;
    named.set(work.place, counts);
  }
  const counts: Counts = {};
  for (const place of new Set([...named.keys(), ...held.keys()])) {
    for (const kind of WORK_KINDS) {
      const most = Math.max(named.get(place)?.[kind] ?? 0, held.get(place)?.[kind] ?? 0);
      if (most > 0) counts[kind] = (counts[kind] ?? 0) + most;
    }
  }
  const there = SAME_PEOPLE.find((one) => one.name === rest.name)?.on[ON_SOLARIS7];
  const proof = PROOFS.get(rest.name);
  const namesakes = (CALLED.get(plainName(rest.called) || rest.called) ?? []).filter((name) => name !== rest.name);
  return { ...rest, namesakes, ...(proof === undefined ? {} : { proof }), ...(there === undefined ? {} : { solaris7: there }), makers: [...makers], counts, chassis: chassis.size, places: [...new Set([...named.keys(), ...held.keys()])] };
}
/** Everyone, by name. */
export const CREATORS: readonly Creator[] = [...drafts.values()].map(finish).sort(byName);
export const creatorByName = (name: string): Creator | undefined => {
  const key = plainName(name) || name;
  return CREATORS.find((one) => (plainName(one.name) || one.name) === key);
};

const WORDS: Readonly<Record<WorkKind, readonly [one: string, many: string]>> = {
  Units: ["unit", "units"],
  Equipment: ["item of equipment", "items of equipment"],
  Rules: ["set of rules", "sets of rules"],
  Scenarios: ["scenario", "scenarios"],
  Campaigns: ["campaign", "campaigns"],
  Factions: ["command or faction", "commands and factions"],
  Maps: ["map or map set", "maps and map sets"],
  RPG: ["RPG work", "RPG works"],
  Tools: ["tool", "tools"],
  Planets: ["planet", "planets"],
  Fiction: ["story", "stories"],
  Books: ["book", "books"],
  Articles: ["article or picture", "articles and pictures"],
  Magazines: ["magazine", "magazines"],
};
/** "250 units", for each kind they made, most numerous first. */
export const kindWords = ({ counts }: Creator): string[] =>
  WORK_KINDS.flatMap((kind): [WorkKind, number][] => (counts[kind] === undefined ? [] : [[kind, counts[kind]]]))
    .sort((a, b) => b[1] - a[1])
    .map(([kind, n]) => count(n, ...WORDS[kind]));
/** Their own works. One who only shared in a site has none that we can tell from the others'. */
export const creatorWorks = ({ counts }: Creator): number | undefined => total(counts) || undefined;
/** "68 units of 66 chassis, all in the app", or how many of them are. */
const unitWords = (who: Creator, units: string): string => {
  const chassis = count(who.chassis, "chassis", "chassis");
  if (who.layouts === 0) return units;
  if (who.layouts < (who.counts.Units ?? 0)) return `${units}, ${who.layouts.toLocaleString("en-US")} in the app (${chassis})`;
  return who.layouts === 1 ? `${units}, in the app` : `${units} of ${chassis}, all in the app`;
};
const sharedWords = ({ sites }: Creator): string[] => sites.filter((site) => site.shared).map((site) => `shares in the ${count(site.works, "work", "works")} of ${site.title}`);
export const creatorMeta = (who: Creator): string => [...kindWords(who).map((words) => (/^[\d,]+ units?$/.test(words) ? unitWords(who, words) : words)), ...sharedWords(who)].join(" · ");

/** Where a creator's work comes from. */
const OWN: Readonly<Record<string, readonly [to: string, from: string]>> = { [PLEIADES]: [creatorHref("pleiades"), "Reddit posts"], [TEAM]: [creatorHref("team"), "Our own team"] };
const FROM = ["Solaris7", ...SHARED_SITES.map((site) => site.title), "Recovered sites", "Magazines and anthologies", "Reddit posts", "Our own team"];
const sourcesOf = (who: Creator): string[] => {
  const shared = new Set(SHARED_SITES.map((site) => site.id));
  const has: Readonly<Record<string, boolean>> = {
    ...Object.fromEntries(SHARED_SITES.map((site) => [site.title, who.places.includes(site.id)])),
    "Solaris7": who.places.includes(SOLARIS7),
    "Recovered sites": who.sites.some((site) => !shared.has(site.id)) || who.places.some((place) => place !== HERE && place !== SOLARIS7 && !shared.has(place)),
    "Magazines and anthologies": who.works.some((work) => work.kind !== "Rules" && work.place === HERE),
    "Reddit posts": who.name === PLEIADES,
    "Our own team": who.name === TEAM,
  };
  return FROM.filter((from) => has[from] === true);
};
/** An author with nothing but designs and forum works on Solaris7 opens there; everyone else has a page that gathers it. */
const pageOf = (who: Creator): string => {
  const own = OWN[who.name];
  if (own !== undefined) return own[0];
  const more = who.sites.length > 0 || who.works.length > 0 || SOLARIS7_WRITERS.has(plainName(who.name) || who.name);
  if (who.author !== undefined && !more) return authorHref(who.author.name);
  const [site, ...rest] = who.sites;
  // Someone known from one shared site alone opens at their list there.
  if (who.author === undefined && who.works.length === 0 && who.layouts === 0 && rest.length === 0 && site?.to?.includes("/works?") === true && !writesOnSolaris7(who)) return site.to;
  return who.group && site?.to !== undefined && site.title === who.name && rest.length === 0 ? site.to : makerHref(who.name);
};
/** Those with stories, articles, rules or commands on the old site, which their author page does not have. */
const SOLARIS7_WRITERS = new Set(DIGEST_PEOPLE.filter((row) => row.at(-1) === 1).map(([name]) => keep(ON_SOLARIS7, name)).map((name) => plainName(name) || name));
export const writesOnSolaris7 = (who: Creator): boolean => SOLARIS7_WRITERS.has(plainName(who.name) || who.name);

export const CREATOR_FROM: readonly string[] = FROM;
export const PERSON = "People";
export const GROUP = "Clubs, teams and sites";
const BY_ID = new Map(CREATORS.map((who) => [who.name, who]));
export const CREATOR_ROWS: readonly ListRow[] = CREATORS.map((who) => ({
  id: who.name,
  name: who.name,
  meta: creatorMeta(who),
  to: pageOf(who),
  ...(who.author === undefined ? {} : { mark: <StateMark state={authorState(who.author)} /> }),
  search: [AKA.get(who.name) ?? "", ...(who.author?.armories.map((row) => row[1]) ?? []), ...who.sites.map((site) => site.title), ...who.works.map((work) => work.title)].join(" "),
  values: { kind: WORK_KINDS.filter((kind) => who.counts[kind] !== undefined || who.sites.some((site) => site.kinds.includes(kind))), from: sourcesOf(who), who: [who.group ? GROUP : PERSON] },
}));
/** The page of a creator, by the name in this list. */
export const creatorHrefOf = (name: string): string => {
  const who = BY_ID.get(name);
  return who === undefined ? makerHref(name) : pageOf(who);
};
const sortBy = (figure: (who: Creator) => number | undefined) => (row: ListRow) => {
  const who = BY_ID.get(row.id);
  return who === undefined ? undefined : figure(who);
};
export const CREATOR_SORTS: readonly ListSort[] = [
  { value: "name", label: "Name", by: (row) => row.name },
  { value: "works", label: "Most works", by: sortBy(creatorWorks), down: true },
  { value: "units", label: "Most units", by: sortBy((who) => who.counts.Units), down: true },
  { value: "here", label: "Most units in the app", by: sortBy((who) => who.layouts), down: true },
];
