// Everyone whose work is in the Fan TROs, in one list: the designers of the units, the makers of the recovered sites, Solaris7's players, and the writers of rules,
// scenarios, planets, fiction and magazines. One name is one creator, however the sources write it, and what is counted is each layout, not each chassis.
import type { ListRow, ListSort } from "@salvage-rights/shared";
import { ARCHAEOLOGY_LEADS, LEAD_KINDS } from "../../data/archaeology-leads";
import { ARCHAEOLOGY_SITES } from "../../data/archaeology-tro";
import { SALVAGE_RIGHTS_PUBLISHER } from "../../data/fan-tro";
import { FANZINES } from "../../data/fanzines";
import { FICTION_SITES } from "../../data/fiction-sites";
import { AND_OTHERS, GROUPS, SITE_MAKERS, peopleOf } from "../../data/people";
import { SITE_RULES, rulePageOf } from "../../data/site-rules";
import { SITE_SCENARIOS } from "../../data/site-scenarios";
import { DIGEST_KINDS, DIGEST_PEOPLE } from "../../data/solaris7-people";
import { creatorHref, fanzineHref, makerHref, ruleHref, scenarioHref, siteHref } from "./archaeology";
import { armoryBuilt } from "./armories";
import { FAN_UNITS, designerOf } from "./fan-units";
import { GEAR, PLEIADES, TEAM, UNIT_ROWS, byName, count, designersOf } from "./fan-lists";
import { SOLARIS7_AUTHORS, authorHref, authorState, plainName } from "./solaris7-authors";
import type { Solaris7Author } from "./solaris7-authors";
import { StateMark } from "./WiringMark";

export const WORK_KINDS = [...LEAD_KINDS, "Planets", "Fiction", "Articles", "Magazines"] as const;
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
  const made: Draft = { name, group, named: new Map(), held: new Map(), layouts: 0, chassis: new Set(), sites: [], works: [] };
  drafts.set(key, made);
  return made;
}
function add(who: Draft, place: string, kind: WorkKind, n = 1): void {
  const counts = who.named.get(place) ?? {};
  counts[kind] = (counts[kind] ?? 0) + n;
  who.named.set(place, counts);
}
const total = (counts: Counts): number => Object.values(counts).reduce((sum, n) => sum + n, 0);

// Our own names first, then Solaris7's, whose spelling the author pages have.
creator(PLEIADES, false);
creator(TEAM, true);
for (const author of SOLARIS7_AUTHORS) {
  const who = creator(author.name);
  who.author = author;
  // Beside the saved lists: the designs built from pages that name no list we have, and those a list lacks.
  const more = author.loose.length + author.armories.reduce((sum, row) => sum + armoryBuilt(row)[2], 0);
  if (more > 0) add(who, SOLARIS7, "Units", more);
}
for (const [name, ...counts] of DIGEST_PEOPLE) {
  const who = creator(name);
  DIGEST_KINDS.forEach((kind, i) => {
    if ((counts[i] ?? 0) > 0) add(who, kind === "Planets" ? HERE : SOLARIS7, kind, counts[i]);
  });
}

// The recovered sites, and the fiction sites with no page of ours.
interface FoundSite extends Omit<CreatorSite, "works" | "shared" | "kinds"> {
  readonly counts: Counts;
}
const LEAD_IDS = new Set(ARCHAEOLOGY_LEADS.map((lead) => lead.id));
const FICTION = new Map(FICTION_SITES.map((site) => [site.id, site]));
const fictionOf = (id: string): Counts => {
  const works = FICTION.get(id)?.works.length ?? 0;
  return works === 0 ? {} : { Fiction: works };
};
const SITES: readonly FoundSite[] = [
  ...ARCHAEOLOGY_SITES.map((site) => ({ id: site.id, title: site.title, to: siteHref(site.id), counts: { Units: (site.designIds ?? []).length, Equipment: site.itemIds.length + (site.armor ?? []).length } })),
  ...ARCHAEOLOGY_LEADS.map((lead) => ({ id: lead.id, title: lead.title, to: siteHref(lead.id), counts: { ...lead.counts, ...(lead.designs === undefined ? {} : { Units: Math.max(lead.designs.layouts, lead.counts.Units ?? 0) }), ...fictionOf(lead.id) } })),
];
const TITLES = new Map(SITES.map((site) => [site.id, site.title]));
/** Who made a site: the people it names, or itself. */
const makersOf = (id: string): readonly string[] => {
  const title = TITLES.get(id);
  return (SITE_MAKERS[id] ?? [AND_OTHERS]).flatMap((name) => (name !== AND_OTHERS ? [name] : title === undefined ? [] : [title]));
};
for (const { counts, ...site } of SITES) {
  const makers = makersOf(site.id);
  for (const name of makers) {
    const who = creator(name, GROUPS.has(name) || SITE_MAKERS[site.id]?.includes(name) !== true);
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
    const who = creator(name);
    who.layouts += 1;
    who.chassis.add(chassisKey.get(unit.id) ?? unit.id);
    // Solaris7's lists hold the ones not built yet too, so these are only counted where they are more.
    if (site !== undefined) add(who, decodeURIComponent(site), "Units");
    else if (unit.maker === PLEIADES || unit.maker === TEAM) add(who, HERE, "Units");
    else who.held.set(SOLARIS7, { Units: (who.held.get(SOLARIS7)?.Units ?? 0) + 1 });
  }
}
for (const { maker, site } of GEAR) {
  if (site !== undefined) for (const name of makersOf(site).filter((one) => makersOf(site).length === 1 || one === maker)) add(creator(name), site, "Equipment");
  else if (maker === PLEIADES) add(creator(maker), HERE, "Equipment");
}
const creditedOr = (credit: string, site: string): readonly string[] => {
  const names = peopleOf(credit);
  // A credit that is only the site's name says no more than its makers do.
  return names.length === 1 && names[0] === credit && !drafts.has(plainName(credit)) && makersOf(site).length > 0 ? makersOf(site) : names;
};
for (const site of SITE_RULES) for (const name of creditedOr(site.maker, site.id)) creator(name).works.push({ title: site.name, kind: "Rules", place: site.id, to: ruleHref(rulePageOf(site)) });
for (const type of SALVAGE_RIGHTS_PUBLISHER.classes) creator(TEAM).works.push({ title: type.name, kind: "Rules", place: HERE, to: ruleHref(type.id) });
for (const one of SITE_SCENARIOS) for (const name of creditedOr(one.maker, one.site)) creator(name).works.push({ title: one.name, kind: "Scenarios", place: one.site, to: scenarioHref(one.id) });
const ANTHOLOGIES = new Set(FANZINES.filter((zine) => zine.anthology === true).map((zine) => zine.home?.url));
for (const site of FICTION_SITES) {
  const makers = new Map<string, number>();
  for (const [title, credit, , href] of site.works) {
    const named = peopleOf(credit);
    // A story whose writer the archive does not name is counted for the site.
    for (const name of named.length > 0 ? named : [TITLES.get(site.id) ?? site.title]) {
      const who = creator(name, GROUPS.has(name) || named.length === 0);
      who.works.push({ title, kind: "Fiction", place: site.id, href });
      makers.set(name, (makers.get(name) ?? 0) + 1);
    }
  }
  if (LEAD_IDS.has(site.id) || ANTHOLOGIES.has(site.url)) continue;
  for (const [name, works] of makers) creator(name).sites.push({ id: site.id, title: site.title, href: site.url, works, shared: false, kinds: ["Fiction"] });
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

function finish({ named, held, chassis, ...rest }: Draft): Creator {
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
  return { ...rest, counts, chassis: chassis.size, places: [...new Set([...named.keys(), ...held.keys()])] };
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
const FROM = ["Solaris7", "Recovered sites", "Magazines and anthologies", "Reddit posts", "Our own team"] as const;
const sourcesOf = (who: Creator): string[] => {
  const has = {
    "Solaris7": who.places.includes(SOLARIS7),
    "Recovered sites": who.sites.length > 0 || who.places.some((place) => place !== HERE && place !== SOLARIS7),
    "Magazines and anthologies": who.works.some((work) => work.kind !== "Rules" && work.place === HERE),
    "Reddit posts": who.name === PLEIADES,
    "Our own team": who.name === TEAM,
  };
  return FROM.filter((from) => has[from]);
};
/** An author with nothing but designs and forum works on Solaris7 opens there; everyone else has a page that gathers it. */
const pageOf = (who: Creator): string => {
  const own = OWN[who.name];
  if (own !== undefined) return own[0];
  const more = who.sites.length > 0 || who.works.length > 0 || SOLARIS7_WRITERS.has(plainName(who.name) || who.name);
  if (who.author !== undefined && !more) return authorHref(who.author.name);
  const [site, ...rest] = who.sites;
  return who.group && site?.to !== undefined && site.title === who.name && rest.length === 0 ? site.to : makerHref(who.name);
};
/** Those with stories, articles, rules or commands on the old site, which their author page does not have. */
const SOLARIS7_WRITERS = new Set(DIGEST_PEOPLE.filter((row) => row.at(-1) === 1).map(([name]) => plainName(name) || name));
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
  search: [...(who.author?.armories.map((row) => row[1]) ?? []), ...who.sites.map((site) => site.title), ...who.works.map((work) => work.title)].join(" "),
  values: { kind: WORK_KINDS.filter((kind) => who.counts[kind] !== undefined || who.sites.some((site) => site.kinds.includes(kind))), from: sourcesOf(who), who: [who.group ? GROUP : PERSON] },
}));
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
