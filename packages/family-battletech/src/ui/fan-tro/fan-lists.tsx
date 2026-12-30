// The rows of every Fan TROs list, each made from the data itself: a thing in the data is on its list, and a tile counts what its list holds.
import { useDigest } from "@salvage-rights/shared";
import type { ListRow } from "@salvage-rights/shared";
import { SOLARIS7_CAMPAIGNS, SOLARIS7_SCENARIOS } from "../../data/solaris7-writings";
import { ARCHAEOLOGY_LEADS } from "../../data/archaeology-leads";
import type { ArchaeologyLead } from "../../data/archaeology-leads";
import { ARCHAEOLOGY_EQUIPMENT, ARCHAEOLOGY_SITES } from "../../data/archaeology-tro";
import { DARK_PHOENIX, DARK_PHOENIX_GEAR, DARK_PHOENIX_ID } from "../../data/dark-phoenix";
import { CAVALIER_ID, CLAN_2830, CLAN_2830_GEAR } from "../../data/clan-2830";
import { DRAGONS_HOBBIES, DRAGONS_HOBBIES_GEAR, DRAGONS_HOBBIES_ID } from "../../data/dragons-hobbies";
import { MEKTEK, MEKTEK_GEAR, MEKTEK_GEAR_PAGE } from "../../data/mektek-gear";
import { FUTURE_WARS, FUTURE_WARS_GEAR, futureWarsGearPage } from "../../data/future-wars-gear";
import { IZZY193, IZZY193_GEAR, IZZY193_THREAD } from "../../data/izzy193-weapons";
import { MORDEL_FORUM, MORDEL_FORUM_GEAR, mordelForumThread } from "../../data/mordel-forum-gear";
import { VIDEO_GAMES, VIDEO_GAME_GEAR, videoGameThread } from "../../data/video-game-weapons";
import { ORION, ORION_ADDENDUM, ORION_GEAR, ORION_SITE_ID } from "../../data/orion-gear";
import { FROGGIE, FROGGIE_GEAR, FROGGIE_ID, froggiePage } from "../../data/froggie-gear";
import { HEAVY_METAL_GEAR, HEAVY_METAL_MAKER, SSW_LIST_MAKER, isSswItem } from "../../data/heavy-metal-gear";
import { DAMAGE_INC, DAMAGE_INC_GEAR, DAMAGE_INC_ID, DAMAGE_INC_PAGE, GAUSS_BEAR, GAUSS_BEAR_GEAR, GAUSS_BEAR_ID, GAUSS_BEAR_PAGE } from "../../data/old-site-gear";
import { SITE_RULES, rulePageOf, siteRules } from "../../data/site-rules";
import { SHARED_SITE_PEOPLE } from "../../data/shared-site-people";
import { SITE_SCENARIOS } from "../../data/site-scenarios";
import { SITE_STATES, SITE_STATUS } from "../../data/site-status";
import { SALVAGE_RIGHTS_PUBLISHER } from "../../data/fan-tro";
import { FANZINES } from "../../data/fanzines";
import type { Fanzine, FanzineIssue } from "../../data/fanzines";
import { familyState, itemWiring, wiringState } from "../../data/fan-tro-wiring";
import { FICTION_SITES } from "../../data/fiction-sites";
import { CAMPAIGN_LINES, languageOf, otherWork } from "../../data/not-stories";
import type { OtherWork } from "../../data/not-stories";
import { peopleOf } from "../../data/people";
import { PLEIADES_PILOT_SUIT } from "../../data/pleiades-mechworks";
import { TEAM_SAMPLES } from "../../data/team-samples";
import { SOLARIS7_META } from "../../data/solaris7-bays";
import { SOLARIS7_MECH_GEAR, SOLARIS7_MECH_GEAR_NOTES } from "../../data/solaris7-mech-gear";
import { SOLARIS7_VEHICLE_GEAR, SOLARIS7_VEHICLE_GEAR_NOTES } from "../../data/solaris7-vehicle-gear";
import { SITE_GEAR_NOTES, TABLE_GEAR, tableGearId } from "../../data/site-gear";
import type { GearNote, TableGear } from "../../data/site-gear";
import { SOLARIS7_WEAPONS_DIGEST, SOLARIS7_WEAPON_LOST, SOLARIS7_WEAPON_PAGES } from "../../data/solaris7-weapon-figures";
import { expand } from "../../rules/catalog";
import type { EquipmentRow } from "../../rules/catalog";
import { SOLARIS7_HOME, SOLARIS7_WORK_COUNT, fanzineHref, gearHref, leadMeta, leadState, leadWorkCount, ruleHref, scenarioHref, rowWiring, siteHref, siteStanding, siteState, unitHref } from "./archaeology";
import { amount, equipmentLine, slotsText } from "./ArchaeologyEntries";
import type { BrowseRow } from "./browse";
import type { ChassisGroup } from "./chassis-groups";
import { matchesUnit } from "./ChassisList";
import { kindOfChassis } from "./unit-homes";
import type { UnitKind } from "./unit-homes";
import { designArtBy, designerOf, FAN_UNITS, entryName, groupFanUnits } from "./fan-units";
import type { FanUnit } from "./fan-units";
import { HOUSE_CAMPAIGNS, HOUSE_RULES } from "./house-rules";
import { GEAR_KINDS, PLEIADES_ROWS } from "./PleiadesParts";
import { kindOfGear, weaponsOfAmmo } from "./gear-homes";
import type { GearKind } from "./gear-homes";
import { SOLARIS7_AUTHORS, authorOfArmory, plainName, solaris7State } from "./solaris7-authors";
import { POSTED_AGAIN, WEAPON_GROUPS } from "./Solaris7Weapons";
import type { Solaris7WeaponPage } from "./Solaris7Weapons";
import { StateMark, WiringMark } from "./WiringMark";

export const PLEIADES = "Pleiades Mechworks";
export const TEAM = SALVAGE_RIGHTS_PUBLISHER.name;
export const SOLARIS7 = "Solaris7";
export const count = (n: number, one: string, many: string): string => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;

// Units: one row for each chassis (chassis-groups.ts).

/** The types in the order the filter gives them. A test holds every unit to one of them. */
export const UNIT_TYPES: readonly string[] = ["'Mech", "Vehicle", "Support vehicle", "Infantry", "Battle armor", "ProtoMech", "Transforming unit", "Aerospace fighter", "Conventional fighter", "Small craft", "DropShip", "JumpShip", "WarShip", "Space station"];

const SPELLINGS = new Map<string, string>();
/** The people a unit's credit names, each in one spelling: the first that a unit's page has. */
export const designersOf = (unit: Pick<FanUnit, "by">): readonly string[] =>
  peopleOf(unit.by).map((name) => {
    const key = plainName(name) || name;
    const known = SPELLINGS.get(key) ?? name;
    SPELLINGS.set(key, known);
    return known;
  });
/** How the units write a designer's name, which the Fan units page lists them by. */
export const designerNamed = (name: string): string | undefined => SPELLINGS.get(plainName(name) || name);

export interface UnitRow extends BrowseRow {
  readonly group: ChassisGroup<FanUnit>;
  /** Its kind on the Fan units page (unit-homes.ts). */
  readonly kind: UnitKind;
}

/** Our own versions of a fan's design are found by the original's name and its designer too. */
const IDEAS = new Map(TEAM_SAMPLES.map((spec) => [spec.id, spec.inspiredBy?.text]));

export const UNIT_ROWS: readonly UnitRow[] = groupFanUnits(FAN_UNITS)
  .sort((a, b) => a.chassis.localeCompare(b.chassis, "en", { numeric: true }))
  .map((group) => {
    const makers = [...new Set(group.models.map((unit) => unit.maker))];
    const designers = [...new Set(group.models.flatMap((unit) => designersOf(unit)))];
    const models = group.models.filter((unit) => unit.base !== true).length;
    const by = [...(models > 1 ? [`${String(models)} models`] : []), designers.length > 0 ? `${makers.join(", ")}: ${designers.slice(0, 3).join(", ")}${designers.length > 3 ? ` and ${String(designers.length - 3)} more` : ""}` : makers.join(", ")].join(" · ");
    return {
      id: group.key,
      group,
      kind: kindOfChassis(group),
      makers,
      designers,
      name: entryName(group),
      figure: group.mass,
      by,
      meta: `${group.type}, ${group.mass} · ${by}`,
      mark: <StateMark state={familyState(group.models.map((unit) => wiringState(unit.wiring)))} />,
      search: group.models.map((unit) => `${unit.name} ${unit.model} ${designerOf(unit) ?? ""} ${designArtBy(unit.id) ?? ""} ${IDEAS.get(unit.id) ?? ""}`).join(" "),
      values: { type: [group.type], maker: makers },
    };
  });

/** A chassis opens on the model the words and the filters ask for, and on an Omni's base only when nothing else fits. */
export function unitRowTo(row: ListRow, words: readonly string[], wanted?: (unit: FanUnit) => boolean): string | undefined {
  if (!("group" in row)) return undefined;
  const every = (row as UnitRow).group.models;
  const [first, ...rest] = wanted === undefined ? every : every.filter(wanted);
  const models = first === undefined ? every : ([first, ...rest] as const);
  const asked = models.filter((unit) => matchesUnit(unit, words));
  return unitHref((asked.find((unit) => unit.base !== true) ?? asked[0] ?? models.find((unit) => unit.base !== true) ?? models[0]).id);
}

// Gear: the catalog rows of the makers and the recovered sites, then the old Solaris7 site's weapon pages, which are fetched.

const BUILT = "Built";
/** The state of an item that no builder offers. */
export const FOR_TABLE = "For the table";
export const PILOT_SUIT = "pilot-suit-interface";
export interface Gear {
  readonly row: EquipmentRow;
  readonly maker: string;
  /** The recovered site it is from. */
  readonly site?: string;
  /** The page or public thread its figures are from, where the item links one of its own. */
  readonly page?: string;
  /** How it plays and whose it is, where the catalog's own note is not all of it. */
  readonly note?: GearNote;
}
const siteRows = new Map(expand(ARCHAEOLOGY_EQUIPMENT).map((row) => [row.id, row]));
const NOTES = new Map([...SOLARIS7_MECH_GEAR_NOTES, ...SOLARIS7_VEHICLE_GEAR_NOTES, ...SITE_GEAR_NOTES].flatMap((note) => note.ids.map((id) => [id, note] as const)));
const MADE: readonly Gear[] = [
  ...PLEIADES_ROWS.map((row) => ({ row, maker: PLEIADES })),
  ...ARCHAEOLOGY_SITES.flatMap((site) =>
    site.itemIds.flatMap((id) => {
      const row = siteRows.get(id);
      return row === undefined ? [] : [{ row, maker: site.title, site: site.id }];
    }),
  ),
  ...expand(CLAN_2830_GEAR).map((row) => ({ row, maker: CLAN_2830, site: CAVALIER_ID })),
  ...expand(DRAGONS_HOBBIES_GEAR).map((row) => ({ row, maker: DRAGONS_HOBBIES, site: DRAGONS_HOBBIES_ID })),
  ...expand(DARK_PHOENIX_GEAR).map((row) => ({ row, maker: DARK_PHOENIX, site: DARK_PHOENIX_ID })),
  ...expand(VIDEO_GAME_GEAR).map((row) => ({ row, maker: VIDEO_GAMES, page: videoGameThread(row.id) })),
  ...expand(MEKTEK_GEAR).map((row) => ({ row, maker: MEKTEK, page: MEKTEK_GEAR_PAGE })),
  ...expand(FUTURE_WARS_GEAR).map((row) => ({ row, maker: FUTURE_WARS, page: futureWarsGearPage(row.id) })),
  ...expand(IZZY193_GEAR).map((row) => ({ row, maker: IZZY193, page: IZZY193_THREAD })),
  ...expand(MORDEL_FORUM_GEAR).map((row) => ({ row, maker: MORDEL_FORUM, page: mordelForumThread(row.id) })),
  ...expand(FROGGIE_GEAR).map((row) => ({ row, maker: FROGGIE, site: FROGGIE_ID, page: froggiePage(row.id) })),
  ...expand(DAMAGE_INC_GEAR).map((row) => ({ row, maker: DAMAGE_INC, site: DAMAGE_INC_ID, page: DAMAGE_INC_PAGE })),
  ...expand(GAUSS_BEAR_GEAR).map((row) => ({ row, maker: GAUSS_BEAR, site: GAUSS_BEAR_ID, page: GAUSS_BEAR_PAGE })),
  ...expand(ORION_GEAR).map((row) => ({ row, maker: ORION, site: ORION_SITE_ID, page: ORION_ADDENDUM })),
  ...expand([...SOLARIS7_MECH_GEAR, ...SOLARIS7_VEHICLE_GEAR]).map((row) => ({ row, maker: SOLARIS7 })),
  ...expand(HEAVY_METAL_GEAR).map((row) => ({ row, maker: isSswItem(row.id) ? SSW_LIST_MAKER : HEAVY_METAL_MAKER })),
];
export const GEAR: readonly Gear[] = MADE.map((one) => {
  const note = NOTES.get(one.row.id);
  return note === undefined ? one : { ...one, note };
});
/** Told apart where both tech bases have an item of one name. */
const techOf = (row: EquipmentRow): string => (GEAR.some((one) => one.row !== row && one.row.name === row.name && one.row.techBase !== row.techBase) ? `, ${row.techBase === "clan" ? "Clan" : "Inner Sphere"}` : "");
/** Players' files and lists that name nobody. */
const NO_CREATOR: readonly string[] = [HEAVY_METAL_MAKER, SSW_LIST_MAKER, VIDEO_GAMES];
/** Who a table item is listed under: the maker of its site's other gear, or of its site's rules. */
export const tableMaker = ({ site }: TableGear): string => GEAR.find((one) => one.site === site)?.maker ?? siteRules(site)?.maker ?? "";
export const tableGear = (id: string | null): TableGear | undefined => TABLE_GEAR.find((one) => tableGearId(one) === id);
export interface GearRow extends BrowseRow {
  readonly kind: GearKind;
}
export const GEAR_ROWS: readonly GearRow[] = [
  ...GEAR.map(({ row, maker, site, note }) => ({
    kind: kindOfGear(row.id),
    makers: [maker],
    designers: note?.by !== undefined ? [note.by] : maker === SOLARIS7 ? [] : NO_CREATOR.includes(maker) ? [] : [maker],
    figure: `${amount(row.tons)}, ${slotsText(row.slots)}`,
    by: `${maker}${note?.by === undefined ? "" : `: ${note.by}`}${techOf(row)}`,
    id: row.id,
    name: row.name,
    meta: `${site === undefined ? `${GEAR_KINDS[row.kind]}, ${amount(row.tons)}, ${slotsText(row.slots)}` : equipmentLine(row)}${techOf(row)} · ${maker}`,
    to: gearHref(row.id),
    mark: <WiringMark wiring={site === undefined || siteRules(site) !== undefined ? itemWiring(row.id, row.units) : rowWiring(row.id)} />,
    values: { maker: [maker], state: [row.rulesLevel === "unlimited" ? "Built at Unlimited" : BUILT] },
  })),
  ...TABLE_GEAR.map((item) => {
    const maker = tableMaker(item);
    const id = tableGearId(item);
    return { kind: item.kind, makers: [maker], designers: [item.by ?? maker], figure: item.figure, by: item.by === undefined ? maker : `${maker}: ${item.by}`, id, name: item.name, meta: `${item.kind}, for the table · ${maker}`, to: gearHref(id), values: { maker: [maker], state: [FOR_TABLE] } };
  }),
  { kind: kindOfGear(PILOT_SUIT), makers: [PLEIADES], designers: [PLEIADES], figure: "Cockpit", by: PLEIADES, id: PILOT_SUIT, name: "Pilot Suit Interface", meta: `Cockpit · ${PLEIADES}`, to: gearHref(PILOT_SUIT), search: PLEIADES_PILOT_SUIT, values: { maker: [PLEIADES], state: [BUILT] } },
];
/** The weapon each plain ammunition is for. It has no row of its own on the Fan equipment page: its weapon's page has it. */
export const AMMO_WEAPONS = weaponsOfAmmo(GEAR);
const AMMO_NAMES = new Map<string, string[]>();
for (const { row } of GEAR) {
  const weapon = AMMO_WEAPONS.get(row.id);
  if (weapon !== undefined) AMMO_NAMES.set(weapon, [...(AMMO_NAMES.get(weapon) ?? []), row.name]);
}
/** What the Fan equipment page lists of the catalog. A weapon is found by its ammunition's name too. */
export const EQUIPMENT_ROWS: readonly GearRow[] = GEAR_ROWS.filter((row) => !AMMO_WEAPONS.has(row.id)).map((row) => ({ ...row, search: [row.search ?? "", ...(AMMO_NAMES.get(row.id) ?? [])].join(" ") }));
/** Solaris7's experience table: a campaign rule posted among the weapons. */
const EXPERIENCE_TABLE = 2094;
/** The saved weapon pages with a thing on them. The rest keep only their reviews (they are on the Solaris7 page), one is a rule, and two
 * are second postings, on the first one's page. */
export const isEquipmentPage = (page: Solaris7WeaponPage): boolean => page.status.kind !== "lost" && page.id !== EXPERIENCE_TABLE && !POSTED_AGAIN.has(page.id);
/** How many the page holds when the weapon pages are here too. */
export const GEAR_COUNT = EQUIPMENT_ROWS.length + SOLARIS7_WEAPON_PAGES - SOLARIS7_WEAPON_LOST - POSTED_AGAIN.size - 1;
export const GEAR_STATES: readonly string[] = [...WEAPON_GROUPS.map((group) => group.title), FOR_TABLE];
const WEAPON_ID = "solaris7-page-";
export const weaponIdOf = (id: string | null): number | undefined => (id?.startsWith(WEAPON_ID) === true ? Number(id.slice(WEAPON_ID.length)) : undefined);
export const weaponRow = (page: Solaris7WeaponPage): GearRow => {
  const id = `${WEAPON_ID}${String(page.id)}`;
  const state = WEAPON_GROUPS.find((group) => group.pick(page))?.title ?? "";
  const designers = [...new Set(page.armories.flatMap((armory) => authorOfArmory(armory.id.replace(/^armory\//, ""))?.name ?? []))];
  return {
    kind: kindOfGear(id),
    makers: [SOLARIS7],
    designers,
    figure: page.printed?.["weight"] ?? "",
    by: [SOLARIS7, ...designers].join(": "),
    id,
    name: page.name ?? `Page ${String(page.id)}`,
    meta: [page.unit ?? "Weapon", state, SOLARIS7].join(" · "),
    to: gearHref(id),
    search: page.armories.map((armory) => armory.title).join(" "),
    values: { maker: [SOLARIS7], state: [state] },
  };
};
export const useWeaponPages = (wanted = true) => useDigest<readonly Solaris7WeaponPage[]>(wanted ? SOLARIS7_WEAPONS_DIGEST : undefined);

// Rules: the team's write-ups of players' ideas and of other sites' table rules, and the rules of the team's own unit classes.

export const RULE_ROWS: readonly ListRow[] = [
  ...HOUSE_RULES.map(({ id, name, line }) => ({ id, name, meta: line, to: ruleHref(id), values: { maker: [SOLARIS7] } })),
  { id: `solaris7-page-${String(EXPERIENCE_TABLE)}`, name: "MechWarrior experience table", meta: "Experience from battles, and what it buys. By a player of Solaris7.", to: gearHref(`solaris7-page-${String(EXPERIENCE_TABLE)}`), values: { maker: [SOLARIS7] } },
  ...SITE_RULES.filter((site) => site.game === undefined && site.tool === undefined).map((site) => ({ id: rulePageOf(site), name: site.name, meta: site.line, to: ruleHref(rulePageOf(site)), search: site.rules.map((one) => one.title).join(" "), values: { maker: [site.maker] } })),
  ...SALVAGE_RIGHTS_PUBLISHER.classes.map((type) => ({ id: type.id, name: type.name, meta: `Unit class: ${type.short} · ${TEAM}`, to: ruleHref(type.id), search: [type.summary, ...(type.others ?? []).flatMap(({ name, by }) => [name, by])].join(" "), values: { maker: [TEAM] } })),
];

// Scenarios: battles of sites that are still online, in our words, and those of the old Solaris7, each at the Internet Archive's copy. Campaigns too: three or more
// battles that lead on, the setting and the record of one that a group played, or the rules to run one. A tournament's format is here too.

export const BATTLE = "Battles";
export const CAMPAIGN = "Campaigns";
export const TOURNAMENT = "Tournaments";
export const FORCE = "Forces";
const CAMPAIGNS = new Set([
  "mercenarys-pride", "operation-red-array", "forum-ciampino", "forum-sldf-grand-campaign", "forum-battle-of-tukayyid", "outworlds-renorsal", "outworlds-linden", "outworlds-interstellar-expeditions", "periphery-chasing-shadows",
  "historias-first-contracts", "historias-davion-returns", "historias-exodus", "singapore-escorts", "singapore-raids", "singapore-hunts", "singapore-early",
  "new-earth", "war-of-3039", "aldebaran", "betelgeuse-1", "betelgeuse-2", "betelgeuse-3", "eruptio-1", "eruptio-2", "eruptio-3", "booker",
]);
export const SCENARIO_ROWS: readonly ListRow[] = [
  ...SITE_SCENARIOS.map(({ id, name, line, maker, parts, force }) => ({ id, name, meta: `${line} · ${maker}`, to: scenarioHref(id), search: parts.map(([, text]) => text).join(" "), values: { maker: [maker], kind: [force === true ? FORCE : CAMPAIGNS.has(id) ? CAMPAIGN : BATTLE] } })),
  ...SITE_RULES.flatMap((site) => (site.game === undefined ? [] : [{ id: rulePageOf(site), name: site.name, meta: `${site.line} · ${site.maker}`, to: scenarioHref(rulePageOf(site)), search: site.rules.map((one) => one.title).join(" "), values: { maker: [site.maker], kind: [site.game] } }])),
  ...HOUSE_CAMPAIGNS.map(({ id, name, line }) => ({ id, name, meta: line, to: scenarioHref(id), values: { maker: [SOLARIS7], kind: [CAMPAIGN] } })),
  ...FICTION_SITES.flatMap((site) =>
    site.works.filter((work) => otherWork(work[3]) === "Campaign").map(([title, credit, , url]) => ({
      id: url,
      name: title,
      meta: [CAMPAIGN_LINES[url], peopleOf(credit).join(" and ") || site.title, ...(languageOf(url, site.language) === undefined ? [] : [`in ${String(site.language)}`]), "on its own site"].filter((part) => part !== undefined).join(" · "),
      href: url,
      search: `${site.title} campaign`,
      values: { maker: [site.title], kind: [CAMPAIGN] },
    })),
  ),
  ...[...SOLARIS7_SCENARIOS.map((one) => ({ ...one, kind: BATTLE })), ...SOLARIS7_CAMPAIGNS.map((one) => ({ ...one, kind: CAMPAIGN }))].map(({ title, author, read, kind }) => ({ id: `solaris7 ${title}`, name: title, meta: `By ${author} · ${SOLARIS7}, in the Internet Archive`, href: read, values: { maker: [SOLARIS7], kind: [kind] } })),
];

const zineSearch = ({ about, issues }: Fanzine): string => [about, ...issues.flatMap((issue) => [issue.name, ...(issue.contents ?? []).flatMap(([name, author]) => [name, author])])].join(" ");

// Fanzines: one row for each magazine; its articles and their authors are searched too.

export const ALL_ONLINE = "Online";
export const SOME_ONLINE = "Partly online";
export const NOT_ONLINE = "Not found online";
const onlineState = (issues: readonly FanzineIssue[]): string => {
  const linked = issues.filter((issue) => issue.url !== undefined).length;
  return linked === issues.length ? ALL_ONLINE : linked > 0 ? SOME_ONLINE : NOT_ONLINE;
};
export const FANZINE_ROWS: readonly ListRow[] = FANZINES.filter((zine) => zine.anthology !== true).map((zine) => {
  const { id, title, by, language, run, issues } = zine;
  return {
    id,
    name: title,
    meta: [run ?? count(issues.length, "issue", "issues"), ...(language === "English" ? [] : [`in ${language}`]), ...(onlineState(issues) === ALL_ONLINE ? [] : [onlineState(issues)]), by].join(" · "),
    to: fanzineHref(zine),
    values: { language: [language], online: [onlineState(issues)] },
    search: zineSearch(zine),
  };
});

// Recovered sites: those with a page of their own, those found and saved, and the live fiction sites that are neither.

export const IN_APP = "In the app";
export const FOUND = "Found, not built yet";
export const IMPORTABLE = "Its files import";
export const LINKED = "Linked only";
const leadStanding = (lead: ArchaeologyLead): string => (lead.builtIn !== undefined ? IN_APP : lead.importable !== undefined ? IMPORTABLE : FOUND);
/** The leads with nothing to play yet. */
export const NOT_BUILT = ARCHAEOLOGY_LEADS.filter((lead) => leadStanding(lead) === FOUND);
const LEAD_IDS = new Set(ARCHAEOLOGY_LEADS.map((lead) => lead.id));
const SITE_KINDS: Readonly<Record<OtherWork | "Fiction", string>> = { Fiction: "Fiction", Campaign: "Campaigns", Rules: "Rules", Article: "Articles", Gallery: "Articles", Index: "Articles", Magazine: "Magazines", Book: "Books" };
const unique = (words: readonly string[]): string[] => [...new Set(words)];
const FICTION_IDS = new Set(FICTION_SITES.map((site) => site.id));
/** A row of the list, with whether the site is still there: a filter, and a word to search for as much as the kinds of work on it. */
const siteRow = (site: string, row: ListRow & { readonly values: Readonly<Record<string, readonly string[]>> }): ListRow => {
  const status = [SITE_STATUS[site]?.state ?? "Live"];
  return { ...row, search: [row.search, ...status, ...(row.values["kind"] ?? [])].filter((word) => word !== undefined).join(" "), values: { ...row.values, status } };
};
export const byName = (a: Pick<ListRow, "name">, b: Pick<ListRow, "name">): number => a.name.localeCompare(b.name, "en", { ignorePunctuation: true, numeric: true });
/** By name. */
export const SITE_ROWS: readonly ListRow[] = [
  siteRow("solaris7", { id: "solaris7", name: SOLARIS7_META.title, meta: `${siteStanding("solaris7")} · ${count(SOLARIS7_AUTHORS.length, "author", "authors")}`, to: SOLARIS7_HOME, mark: <StateMark state={solaris7State()} />, values: { state: [IN_APP], kind: ["Units", "Equipment", "Rules", "Factions"] } }),
  ...ARCHAEOLOGY_SITES.map((site) => siteRow(site.id, {
    id: site.id,
    name: site.title,
    meta: `${siteStanding(site.id)} · ${site.meta}`,
    to: siteHref(site.id),
    mark: <StateMark state={siteState(site)} />,
    values: { state: [IN_APP], kind: [...((site.designIds ?? []).length > 0 ? ["Units"] : []), "Equipment"] },
  })),
  ...ARCHAEOLOGY_LEADS.map((lead) => siteRow(lead.id, { id: lead.id, name: lead.title, meta: leadMeta(lead), to: siteHref(lead.id), mark: <StateMark state={leadState(lead)} {...(lead.importable === undefined ? {} : { detail: "Its files can be imported" })} />, search: lead.credit, values: { state: [leadStanding(lead)], kind: [...Object.keys(lead.counts), ...(FICTION_IDS.has(lead.id) || SHARED_SITE_PEOPLE[lead.id]?.kinds.includes("Fiction") === true ? ["Fiction"] : [])] } })),
  ...FICTION_SITES.filter((site) => !LEAD_IDS.has(site.id)).map((site) => siteRow(site.id, {
    id: `live ${site.id}`,
    name: site.title,
    meta: `${siteStanding(site.id)} · ${count(site.works.length, "work", "works")} to read`,
    href: site.url,
    search: site.works.map(([title]) => title).join(" "),
    values: { state: [LINKED], kind: unique(site.works.map((work) => SITE_KINDS[otherWork(work[3]) ?? "Fiction"])) },
  })),
].sort(byName);

// What the list is sorted by, for a row's id.
const siteOf = (row: ListRow): string => row.id.replace(/^live /, "");
/** The last change we know of: what the site prints or, for a dead one that prints none, its last saved copy. */
export const siteDate = (row: ListRow): string | undefined => SITE_STATUS[siteOf(row)]?.updated ?? SITE_STATUS[siteOf(row)]?.saved;
const WORKS = new Map([
  ...ARCHAEOLOGY_LEADS.map((lead) => [lead.id, leadWorkCount(lead)] as const),
  ...FICTION_SITES.filter((site) => !LEAD_IDS.has(site.id)).map((site) => [site.id, site.works.length] as const),
  ...ARCHAEOLOGY_SITES.map((site) => [site.id, site.itemIds.length + (site.armor ?? []).length + (site.designIds ?? []).length] as const),
  ["solaris7", SOLARIS7_WORK_COUNT] as const,
]);
export const siteWorks = (row: ListRow): number => WORKS.get(siteOf(row)) ?? 0;
export const siteStateOrder = (row: ListRow): number => SITE_STATES.indexOf(SITE_STATUS[siteOf(row)]?.state ?? "Live");
