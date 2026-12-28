// How the BattleMechs of the Fan units page are narrowed and ordered: by the figures of data/fan-mech-facts.ts, one set for each layout of each model.
import { RULES_LEVELS } from "../../data/chassis";
import { ERAS, eraLabel } from "../../data/editions";
import { FAN_MECH_FACTS, MECH_LEVELS, MECH_ROLES, MECH_TECH } from "../../data/fan-mech-facts";
import { quirkRow } from "../../rules/quirks";
import { eraOfYear } from "../../rules/time";
import { NOT_KNOWN } from "./browse";
import type { BrowseFilter, BrowseSort } from "./browse";
import type { UnitRow } from "./fan-lists";

export interface MechFacts {
  /** The model it is a layout of. */
  readonly id: string;
  readonly tech?: string;
  readonly year?: number;
  readonly level?: string;
  readonly walk?: number;
  readonly jump?: number;
  readonly value?: number;
  readonly role?: string;
  readonly quirks: readonly string[];
}
const figure = (text: string | undefined): number | undefined => (text === undefined || text === "" ? undefined : Number(text));
const at = (names: readonly string[], text: string | undefined): string | undefined => (text === undefined || text === "" ? undefined : names[Number(text)]);
const FACTS = new Map<string, MechFacts[]>();
for (const line of FAN_MECH_FACTS.split("\n")) {
  const [id = "", tech = "", year, level, walk, jump, value, role, quirks = ""] = line.split(",");
  const one = { id, tech: MECH_TECH[tech], year: figure(year), level: at(MECH_LEVELS, level), walk: figure(walk), jump: figure(jump), value: figure(value), role: at(MECH_ROLES, role), quirks: quirks === "" ? [] : quirks.split("+") };
  FACTS.set(id, [...(FACTS.get(id) ?? []), one as MechFacts]);
}
/** A model's layouts; the bare base of an Omni has none. */
export const factsOf = (id: string): readonly MechFacts[] => FACTS.get(id) ?? [];

const TECH_WORDS: Readonly<Record<string, string>> = { "inner-sphere": "Inner Sphere tech", clan: "Clan tech", mixed: "mixed tech" };
/** A model's tech base in words, where the models of its entry differ in it; undefined where they are alike, or nobody has it. */
export function techInEntry(id: string, group: UnitRow["group"]): string | undefined {
  const techs = new Set(group.models.flatMap((unit) => factsOf(unit.id).map(({ tech }) => tech)).filter((tech) => tech !== undefined));
  const [own] = factsOf(id);
  return techs.size < 2 || own?.tech === undefined ? undefined : TECH_WORDS[own.tech];
}

const BY_ROW = new WeakMap<UnitRow["group"], readonly MechFacts[]>();
/** Every layout of a chassis, model by model: the order all the filters and orders go by. A model without figures still has its place. */
export function layoutsOfRow({ group }: UnitRow): readonly MechFacts[] {
  const held = BY_ROW.get(group) ?? group.models.filter((unit) => unit.base !== true).flatMap(({ id }) => (FACTS.has(id) ? factsOf(id) : [{ id, quirks: [] }]));
  BY_ROW.set(group, held);
  return held;
}

const UNKNOWN = "unknown";
const none = { value: UNKNOWN, name: NOT_KNOWN };
const known = (value: string | undefined): readonly string[] => [value ?? UNKNOWN];
const layouts = (of: (facts: MechFacts) => readonly string[]) => (row: UnitRow) => layoutsOfRow(row).map(of);
const count = (n: number): string => n.toLocaleString("en-US");

/** The weight classes, with the most tons of each. */
const CLASSES = [
  { value: "light", name: "Light, to 35 t", most: 35 },
  { value: "medium", name: "Medium, 36 to 55 t", most: 55 },
  { value: "heavy", name: "Heavy, 56 to 75 t", most: 75 },
  { value: "assault", name: "Assault, 76 to 100 t", most: 100 },
  { value: "superheavy", name: "Superheavy, over 100 t", most: Infinity },
] as const;
const tonsOf = ({ group }: UnitRow): number => Number(group.mass.replace(/ t$/, "").replaceAll(",", ""));

/** Battle Values, each step up to the next. */
const VALUES = [0, 1000, 1500, 2000, 2500, 3000];
const valueStep = (value: number | undefined): string => (value === undefined ? UNKNOWN : String(VALUES.findLast((from) => value >= from) ?? 0));
const LEAST_WALK = [4, 5, 6, 7, 8];
const MOST_WALK = [3, 4];
const LEAST_JUMP = [4, 5, 6, 7];

const EVERY = [...FACTS.values()].flat();
const TONS = "Exact tonnage";

export const mechFilters = (rows: readonly UnitRow[]): readonly BrowseFilter<UnitRow>[] => [
  {
    param: "weight",
    label: "Weight",
    all: "All weights",
    options: [...CLASSES.map(({ value, name }) => ({ value, name })), ...[...new Set(rows.map(tonsOf))].sort((a, b) => a - b).map((tons) => ({ value: String(tons), name: `${count(tons)} t`, group: TONS }))],
    of: (row) => [[CLASSES.find(({ most }) => tonsOf(row) <= most)?.value ?? "", String(tonsOf(row))]],
  },
  {
    param: "tech",
    label: "Tech base",
    all: "All tech bases",
    options: [{ value: "inner-sphere", name: "Inner Sphere" }, { value: "clan", name: "Clan" }, { value: "mixed", name: "Mixed" }, none],
    of: layouts(({ tech }) => known(tech)),
  },
  { param: "era", label: "Era", all: "All eras", options: [...ERAS.map((era) => ({ value: era.id, name: eraLabel(era) })), none], of: layouts(({ year }) => known(eraOfYear(year ?? null)?.id)) },
  { param: "level", label: "Rules level", all: "All rules levels", options: [...RULES_LEVELS.map(({ id, label }) => ({ value: id, name: label })), none], of: layouts(({ level }) => known(level)) },
  { param: "role", label: "Role", all: "All roles", options: [...MECH_ROLES.map((role) => ({ value: role, name: role })), none], of: layouts(({ role }) => known(role)) },
  {
    param: "bv",
    label: "Battle Value",
    all: "All values",
    options: [
      ...VALUES.map((from, i) => {
        const next = VALUES[i + 1];
        return { value: String(from), name: next === undefined ? `${count(from)} and up` : from === 0 ? `Under ${count(next)}` : `${count(from)} to ${count(next - 1)}` };
      }),
      none,
    ],
    of: layouts(({ value }) => [valueStep(value)]),
  },
  {
    param: "speed",
    label: "Speed",
    all: "All speeds",
    options: [...MOST_WALK.map((mp) => ({ value: `to-${String(mp)}`, name: `Walks ${String(mp)} or less` })), ...LEAST_WALK.map((mp) => ({ value: String(mp), name: `Walks ${String(mp)} or more` })), none],
    of: layouts(({ walk }) => (walk === undefined ? [UNKNOWN] : [...MOST_WALK.filter((mp) => walk <= mp).map((mp) => `to-${String(mp)}`), ...LEAST_WALK.filter((mp) => walk >= mp).map(String)])),
  },
  {
    param: "jump",
    label: "Jumping",
    all: "Jumps or not",
    options: [{ value: "yes", name: "Jumps" }, { value: "no", name: "Does not jump" }, ...LEAST_JUMP.map((mp) => ({ value: String(mp), name: `Jumps ${String(mp)} or more` })), none],
    of: layouts(({ jump }) => (jump === undefined ? [UNKNOWN] : jump === 0 ? ["no"] : ["yes", ...LEAST_JUMP.filter((mp) => jump >= mp).map(String)])),
  },
  {
    param: "quirks",
    label: "Design quirks",
    all: "",
    many: true,
    options: [...new Set(EVERY.flatMap(({ quirks }) => quirks))].map((id) => ({ value: id, name: (quirkRow(id, "unit") ?? quirkRow(id, "weapon"))?.name ?? id })).sort((a, b) => a.name.localeCompare(b.name, "en")),
    of: layouts(({ quirks }) => quirks),
  },
];

const figures = (of: (facts: MechFacts) => number | undefined) => (row: UnitRow) => layoutsOfRow(row).map(of);
const byValue = { of: figures(({ value }) => value), told: (value: number) => `BV ${count(value)}` };
const byYear = { of: figures(({ year }) => year), told: String };
const byTons = { of: (row: UnitRow) => [tonsOf(row)] };
export const MECH_SORTS: readonly BrowseSort<UnitRow>[] = [
  { value: "tons", name: "Lightest first", ...byTons },
  { value: "tons-down", name: "Heaviest first", down: true, ...byTons },
  { value: "year", name: "Oldest first", ...byYear },
  { value: "year-down", name: "Newest first", down: true, ...byYear },
  { value: "bv", name: "Lowest BV first", ...byValue },
  { value: "bv-down", name: "Highest BV first", down: true, ...byValue },
];
