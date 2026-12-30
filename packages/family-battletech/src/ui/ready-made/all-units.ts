// Every unit of the Workshop's Ready-made part: the official ones, from the digest that docs/ready-made-units/build.mjs writes, and the fan-made ones of the Fan
// TROs. The digest has the figures the filters go by; an official unit it has no file for is on mordel.net.
import { RULES_LEVELS } from "../../data/chassis";
import type { RulesLevel } from "../../data/chassis";
import type { EraRow } from "../../data/editions";
import type { ClassicType } from "../classicTypes";
import { FAN_UNITS, choiceWord, entryName, groupFanUnits, optionLabel } from "../fan-tro/fan-units";
import type { FanUnit } from "../fan-tro/fan-units";

/** Year, tech base (i, c or m), place among the rules levels and the editions it fits, one bit each in the order of the list. An empty text, null or -1 is not known. */
type Figures = readonly [year: number | null, tech: string, level: number, editions: number];
/** `where` is a Mordel number ("bm 474"), or the digest that holds the unit's file and its key there ("aero-3/3671"). `chassis` counts the letters of the name that are its chassis.
 * `page`: we wrote the file ourselves from that page of `book`, and `note` says where the book has a misprint; without a page the file is MegaMek's. */
export type OfficialLine = readonly [name: string, tons: number | null, ...figures: Figures, where: string, inMul: 0 | 1, book: string, chassis: number, kind?: string | null, page?: number, note?: string];
export interface ReadyMadeDigest {
  readonly editions: readonly string[];
  readonly official: readonly OfficialLine[];
  readonly fan: Readonly<Record<string, Figures>>;
}
export const readyMadeId = (type: ClassicType): string => `list/ready-made-${type}`;

export type Tech = "inner-sphere" | "clan" | "mixed";
const TECH: Readonly<Record<string, Tech>> = { i: "inner-sphere", c: "clan", m: "mixed" };
export const TECH_NAMES: readonly (readonly [Tech, string])[] = [["inner-sphere", "Inner Sphere"], ["clan", "Clan"], ["mixed", "Mixed"]];

/** One model, configuration or mode of an entry. */
export interface ReadyModel {
  readonly key: string;
  readonly name: string;
  /** What the chooser calls it. */
  readonly label: string;
  readonly year?: number;
  readonly tech?: Tech;
  /** Its place among RULES_LEVELS. */
  readonly level?: number;
  /** The editions that have all of its parts; undefined where nobody worked it out. */
  readonly editions?: readonly string[];
  /** The bare base of an Omni, which is shown with any of its configurations. */
  readonly base?: true;
  readonly source: { readonly official: true; readonly mordel?: { readonly unitType: string; readonly id: number }; readonly file?: { readonly digest: string; readonly key: string }; readonly mul: boolean; readonly book: string; readonly page?: number; readonly note?: string } | { readonly official: false; readonly fan: FanUnit };
}
/** Units of one chassis and tonnage, official or fan-made: one entry of the list. */
export interface ReadyEntry {
  readonly key: string;
  readonly name: string;
  readonly mass: string;
  readonly kind: string;
  /** Its chassis and mass: the same for an official entry and a fan-made one of that chassis. */
  readonly chassis: string;
  readonly official: boolean;
  readonly word: string;
  readonly text: string;
  readonly models: readonly ReadyModel[];
  /** The model it opens on: the one a search names, or else the oldest. */
  readonly first?: string;
}

const EDITORS: Readonly<Record<string, ClassicType>> = {
  "/battletech/classic/editor": "mech",
  "/battletech/classic/vehicle-editor": "vehicle",
  "/battletech/aerotech/editor": "aero",
  "/battletech/classic/battlearmor-editor": "battle-armor",
  "/battletech/classic/support-vehicle-editor": "support-vehicle",
  "/battletech/classic/infantry-editor": "infantry",
  "/battletech/classic/protomech-editor": "protomech",
};
export const MORDEL_TYPES: Readonly<Record<string, ClassicType>> = { bm: "mech", im: "mech", cv: "vehicle", pm: "protomech" };
/** The Classic kind of a fan unit, by the editor that opens it, or by its Mordel number where Mordel holds it. */
export function fanType(unit: Pick<FanUnit, "editor">): ClassicType | undefined {
  const [path = "", query] = unit.editor.split("?");
  return EDITORS[path] ?? MORDEL_TYPES[(new URLSearchParams(query).get("ref") ?? "").split(" ")[0] ?? ""];
}

const figures = ([year, tech, level, mask]: Figures, editions: readonly string[]): Pick<ReadyModel, "year" | "tech" | "level" | "editions"> => ({
  ...(year === null ? {} : { year }),
  ...(TECH[tech] === undefined ? {} : { tech: TECH[tech] }),
  ...(level < 0 ? {} : { level }),
  ...(mask < 0 ? {} : { editions: editions.filter((_, at) => (mask & (1 << at)) !== 0) }),
});
const baseFirst = (a: ReadyModel, b: ReadyModel): number => Number(b.base === true) - Number(a.base === true);
const order = new Intl.Collator("en", { numeric: true }).compare;

function officialModel([name, , year, tech, level, mask, where, mul, book, chassis, , page, note]: OfficialLine, editions: readonly string[]): ReadyModel {
  const number = /^([a-z]+) (\d+)$/.exec(where);
  const [digest = "", key = ""] = where.split("/");
  const base = name.includes("[BASE]");
  return {
    key: where,
    name: base ? `${name.slice(0, chassis)} (base)` : name,
    label: base ? "Base" : name.slice(chassis).trim() || name,
    ...figures([year, tech, level, mask], editions),
    ...(base ? { base } : {}),
    source: { official: true, ...(number === null ? { file: { digest: `official/${digest}`, key } } : { mordel: { unitType: number[1] ?? "", id: Number(number[2]) } }), mul: mul === 1, book, ...(page === undefined ? {} : { page }), ...(note === undefined ? {} : { note }) },
  };
}

/** The official units of a list one by one, without the bare bases, for a search by name. */
export const officialModels = (digest: ReadyMadeDigest): { readonly model: ReadyModel; readonly tons: number | null; readonly mordel?: { readonly unitType: string; readonly id: number }; readonly mul: boolean }[] =>
  digest.official.flatMap((line) => {
    const model = officialModel(line, digest.editions);
    if (model.base === true || !model.source.official) return [];
    const { mordel, mul } = model.source;
    return [{ model, tons: line[1], ...(mordel === undefined ? {} : { mordel }), mul }];
  });

const chassisKey = (chassis: string, mass: string, own = ""): string => `${chassis.trim().toLowerCase()}|${mass}|${own}`;
/** How many chassis the entries are of. An official chassis and the fan-made versions of it are two entries of one. */
export const chassisCount = (entries: readonly ReadyEntry[]): number => new Set(entries.map((entry) => entry.chassis)).size;

/** The entries of one kind of unit by name, an official chassis before a fan-made one that shares it. */
export function readyEntries(type: ClassicType, digest: ReadyMadeDigest): ReadyEntry[] {
  const official = new Map<string, { chassis: string; tons: number | null; kind: string; models: ReadyModel[] }>();
  for (const line of digest.official) {
    const chassis = line[0].slice(0, line[9]);
    const kind = line[10] ?? "";
    const key = `${chassis.toLowerCase()}|${String(line[1])}|${kind}`;
    const held = official.get(key) ?? { chassis, tons: line[1], kind, models: [] };
    held.models.push(officialModel(line, digest.editions));
    official.set(key, held);
  }
  const entries: ReadyEntry[] = [...official].map(([key, { chassis, tons, kind, models }]) => {
    const sorted = [...models].sort(baseFirst);
    const [first] = sorted;
    return {
      key,
      name: sorted.length === 1 && first !== undefined ? first.name : chassis,
      mass: tons === null ? "" : `${tons.toLocaleString("en-US")} t`,
      kind,
      chassis: chassisKey(chassis, tons === null ? "" : `${tons.toLocaleString("en-US")} t`),
      official: true,
      word: first?.base === true ? "configuration" : "model",
      text: [kind, ...sorted.map((model) => (model.source.official ? `${model.name} ${model.source.book}` : model.name))].join(" ").toLowerCase(),
      models: sorted,
    };
  });
  for (const group of groupFanUnits(FAN_UNITS.filter((unit) => fanType(unit) === type))) {
    const models = group.models.map((unit): ReadyModel => {
      const known = digest.fan[unit.id];
      return { key: unit.id, name: unit.name, label: optionLabel(unit, group), ...(known === undefined ? {} : figures(known, digest.editions)), ...(unit.base === true ? { base: true as const } : {}), source: { official: false, fan: unit } };
    });
    entries.push({
      key: `fan|${group.key}`,
      name: entryName(group),
      mass: group.mass,
      kind: type === "aero" ? group.type : "",
      chassis: chassisKey(group.chassis, group.mass, group.own),
      official: false,
      word: choiceWord(group),
      text: group.models.map((unit) => `${unit.name} ${unit.maker} ${unit.by ?? ""}`).join(" ").toLowerCase(),
      models: [...models].sort(baseFirst),
    });
  }
  return entries.sort((a, b) => order(a.name, b.name) || Number(b.official) - Number(a.official));
}

export interface ReadyFilter {
  readonly words: readonly string[];
  /** The edition the units are to be built under. */
  readonly edition: string;
  /** Units that were there by the end of this era. */
  readonly era?: EraRow;
  readonly tech?: string;
  /** The highest rules level wanted. */
  readonly level?: RulesLevel;
  readonly made?: string;
}
/** An edition whose rules the units nobody could compare were made for. */
const CURRENT = ["total-warfare", "bcr-tm", "tw-tm-so"];

function fits(model: ReadyModel, { edition, era, tech, level }: ReadyFilter): boolean {
  if (model.editions === undefined ? !CURRENT.includes(edition) : !model.editions.includes(edition)) return false;
  if (era !== undefined && (model.year === undefined || (era.endYear !== undefined && model.year > era.endYear))) return false;
  if (tech !== undefined && model.tech !== tech) return false;
  return level === undefined || (model.level !== undefined && model.level <= RULES_LEVELS.findIndex(({ id }) => id === level));
}
const oldest = (models: readonly ReadyModel[]): ReadyModel | undefined =>
  models.filter((model) => model.base !== true).reduce<ReadyModel | undefined>((held, model) => (held === undefined || (model.year ?? Infinity) < (held.year ?? Infinity) ? model : held), undefined);
/** The entries with a model that has all that is asked for, each with those models alone; an Omni's base stays with its configurations. */
export function findReady(entries: readonly ReadyEntry[], filter: ReadyFilter): ReadyEntry[] {
  return entries.flatMap((entry) => {
    if (filter.made !== undefined && (filter.made === "official") !== entry.official) return [];
    if (!filter.words.every((word) => entry.text.includes(word))) return [];
    const models = entry.models.filter((model) => model.base === true || fits(model, filter));
    if (models.every((model) => model.base === true)) return [];
    // A search that names one model of a chassis opens the entry on it.
    const named = filter.words.length === 0 ? undefined : models.find((model) => filter.words.every((word) => model.name.toLowerCase().includes(word)));
    const first = named !== undefined && !filter.words.every((word) => entry.name.toLowerCase().includes(word)) ? named : oldest(models);
    return [{ ...entry, models, ...(first === undefined ? {} : { first: first.key }) }];
  });
}
