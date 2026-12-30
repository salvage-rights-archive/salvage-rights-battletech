// The tank bunker's Alpha Strike and Aces card (data/tank-bunker.ts, "Alpha Strike and Aces"): an old tank's own card, played as an emplacement that
// fires with its turret alone. Our house rule; the tank's saved card is never changed.
import type { TableState } from "./as-table";
import { pointValue } from "./as-pv";
import { parseDamage } from "./as-unit";
import type { AsCard, AsDamage, AsSpecial, AsUnit } from "./as-unit";

export type AsBunkerWorks = "hasty" | "deliberate";
/** The armor the works add: the CF the building table gives a small Light and a small Medium gun emplacement (ASCE p. 73), which an armed building may carry as armor (p. 138, errata v7.01). */
export const AS_BUNKER_ARMOR: Readonly<Record<AsBunkerWorks, number>> = { hasty: 2, deliberate: 4 };
export const AS_BUNKER_WORKS: readonly AsBunkerWorks[] = ["hasty", "deliberate"];
export const bunkerModeName = (works: AsBunkerWorks): string => `tank bunker, ${works} works`;

/** What still works underground: armor, electronics, ammunition protection and crew. Every weapon ability comes from the turret instead. */
const KEPT = new Set([
  "ABA", "AECM", "AFC", "AMS", "ARM", "BAR", "BFC", "BH", "BRA", "C3BSM", "C3BSS", "C3EM", "C3I", "C3M", "C3RS", "C3S", "CASE", "CASEII", "CASEP", "CR", "CRW", "DRO", "ECM", "EE", "ENE", "FC", "FR", "IRA",
  "LECM", "LMAS", "LPRB", "LTAG", "MAS", "MHQ", "NOVA", "PRB", "RAMS", "RCA", "RCN", "RFA", "RSD", "SEAL", "STL", "TAG", "WAT",
]);
const BIG = new Set(["LG", "VLG", "SLG"]);

const turretOf = (card: AsCard): AsSpecial | undefined => card.specials.find((one) => one.code === "TUR");

/** A ground combat or support vehicle with a turret, up to Size 4: tracked, wheeled or hover, or a trailer with no Move of its own. */
export const canBeAsBunker = (card: AsCard): boolean =>
  (card.type === "CV" || card.type === "SV") && card.size <= 4 && turretOf(card) !== undefined && card.move.every((move) => ["t", "w", "h"].includes(move.mode)) && !card.specials.some((one) => BIG.has(one.code));

const value = (text: string | undefined): AsDamage => {
  const read = parseDamage(text ?? "");
  return read.ok ? read.value : null;
};

/** The card of the tank once it is dug in, or null for a unit that cannot be. */
export function bunkerCard(card: AsCard, works: AsBunkerWorks): AsCard | null {
  const turret = turretOf(card);
  if (turret === undefined || !canBeAsBunker(card)) return null;
  const inner = turret.inner ?? [];
  const specials: AsSpecial[] = [
    ...card.specials.filter((one) => KEPT.has(one.code) && !inner.some((other) => other.code === one.code)),
    ...inner,
    turret,
    { code: "IMMOBILE", values: [], raw: "IMMOBILE" },
  ];
  const next: AsCard = structuredClone({
    type: "BD",
    size: card.size,
    tmm: null,
    move: [],
    role: null,
    pv: card.pv,
    damage: { s: value(turret.values[0]), m: value(turret.values[1]), l: value(turret.values[2]) },
    ov: 0,
    armor: card.armor + AS_BUNKER_ARMOR[works],
    structure: card.structure,
    specials,
  });
  // Priced as the vehicle it was, standing still. A card the PV rules cannot price keeps the tank's own.
  next.pv = pointValue({ ...next, type: card.type, tmm: 0 }).value ?? card.pv;
  return next;
}

/** A saved unit of its own for the roster: the tank, dug in. */
export function bunkerUnit(unit: AsUnit, works: AsBunkerWorks, id: string): AsUnit | null {
  const card = bunkerCard(unit.card, works);
  if (card === null) return null;
  const next: AsUnit = { ...structuredClone(unit), id, card, mode: bunkerModeName(works), rulesLevel: "fan-made" };
  // The card is no longer the published or fetched one.
  next.source = { kind: "manual", ...(unit.source.credit === undefined ? {} : { credit: unit.source.credit }) };
  delete next.quirks;
  delete next.sample;
  return next;
}

/** The works a table's unit is dug in behind, or null. */
export const bunkerAt = (table: TableState, index: number): AsBunkerWorks | null => AS_BUNKER_WORKS.find((works) => bunkerModeName(works) === table.units[index]?.mode?.name) ?? null;

/** Whether the unit may still be dug in or out: the first turn, before anything was marked on it. */
export function mayDig(table: TableState, index: number, own: AsCard): boolean {
  const entry = table.units[index];
  if (entry === undefined || table.turn !== 1 || !canBeAsBunker(own)) return false;
  const card = entry.mode?.card ?? own;
  const { play } = entry;
  return play.armor === card.armor && play.structure === card.structure && play.staged.length === 0 && play.moved === null && !entry.attacked && !play.destroyed && !play.escaped && play.moveHits.length === 0 && Object.values(play.crits).every((hits) => hits === 0);
}

/** The table with one unit dug in, or back on its own card (null). The table's conditions stay on it. */
export function digIn(table: TableState, index: number, own: AsCard, works: AsBunkerWorks | null): TableState {
  if (!mayDig(table, index, own)) return table;
  const card = works === null ? own : bunkerCard(own, works);
  if (card === null) return table;
  return {
    ...table,
    units: table.units.map((entry, i) => {
      if (i !== index) return entry;
      const next = { ...entry, play: { ...entry.play, armor: card.armor, structure: card.structure } };
      if (works === null) delete next.mode;
      else next.mode = { card, name: bunkerModeName(works) };
      return next;
    }),
  };
}

/** The house rule switched on or off for the table. Off, every bunker that has not been touched goes back to its own card. */
export function withBunkers(table: TableState, own: readonly AsCard[], on: boolean): TableState {
  if (on) return { ...table, bunkers: true };
  let next: TableState = { ...table };
  own.forEach((card, index) => {
    if (bunkerAt(next, index) !== null) next = digIn(next, index, card, null);
  });
  delete next.bunkers;
  return next;
}
