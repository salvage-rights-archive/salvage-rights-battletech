// The tank bunker on the Classic map board: an old tank buried to its turret ring (data/tank-bunker.ts, rules A to F).
//
// The figures are kept here and not read from data/, for the reason given in ui/maps/unitChoices.ts: a data file of the fan rules
// in the board's code splits the bundle.
import type { TerrainKind } from "./format";
import type { BoardUnit } from "./units";
import type { BoardWeapon } from "./weapons";

/** Where the rules are cited in a line the board writes. */
export const BUNKER_CITE = "Tank bunker";

export type BunkerWorks = "hasty" | "deliberate";
/** The Construction Factor of the works by how they were dug (rule B). */
export const BUNKER_CF: Readonly<Record<BunkerWorks, number>> = { hasty: 15, deliberate: 45 };
/** The motive types that can be buried (rule A). */
export const BUNKER_MOTIVES: readonly string[] = ["tracked", "wheeled", "hover"];
/** The heaviest vehicle that can be buried (rule A). */
export const BUNKER_MOST_TONS = 100;

/** Ground that cannot be dug (rule B). */
const NO_DIGGING = new Set<TerrainKind>(["water", "depth-1", "depth-2", "bridge", "building", "ice", "cliff", "cave", "seafloor", "reef"]);

/** The locations above the ground: the turret, and the second one of a vehicle with two. */
const ABOVE = new Set(["t", "t2"]);

/** True while the unit is dug in, with or without works left standing. */
export const isBunker = (unit: Pick<BoardUnit, "vehicle">): boolean => unit.vehicle?.bunker !== undefined;

/** True when the board's record of the unit is one that can be dug in at all: a ground vehicle of 100 tons or less with a turret. */
export const canBeBunker = (unit: BoardUnit): boolean =>
  unit.vehicle !== undefined && unit.role !== "vtol" && BUNKER_MOTIVES.includes(unit.vehicle.motive) && unit.tons <= BUNKER_MOST_TONS && unit.locations?.t !== undefined && unit.locations.CT === undefined;

/** True for a weapon under the earth: only the turret of a bunker fires (rule D). */
export const buriedWeapon = (unit: BoardUnit, weapon: BoardWeapon): boolean => isBunker(unit) && !ABOVE.has(weapon.location ?? "");

/** True once the game has touched the unit: it is too late to dig it in or out. */
const touched = (unit: BoardUnit): boolean =>
  unit.spent > 0 || (unit.hexes ?? 0) > 0 || unit.fired === true || unit.vehicle?.destroyed === true || unit.vehicle?.stunned === true || (unit.vehicle?.crits?.length ?? 0) > 0 || (unit.vehicle?.motiveHits?.length ?? 0) > 0;

/** Why the unit cannot be dug in (`works`) or taken out again (null) now, or null when it can (rules A and B). */
export function bunkerProblem(unit: BoardUnit, works: BunkerWorks | null, turn: number, ground: TerrainKind | null): string | null {
  if (!canBeBunker(unit)) return `${unit.name} cannot be a tank bunker: that takes a tracked, wheeled or hover vehicle of ${String(BUNKER_MOST_TONS)} tons or less with a turret (${BUNKER_CITE}, rule A).`;
  if (works === null && !isBunker(unit)) return `${unit.name} is not dug in.`;
  if (turn > 1 || touched(unit)) return `${unit.name} is dug in or out only before it acts in the first turn (${BUNKER_CITE}, rule B).`;
  const bunker = unit.vehicle?.bunker;
  if (bunker !== undefined && bunker.works !== bunker.full) return `${unit.name} is already under fire (${BUNKER_CITE}, rule B).`;
  if (works !== null && ground !== null && NO_DIGGING.has(ground)) return `Nothing can be dug in on this ground (${BUNKER_CITE}, rule B).`;
  if (works !== null && bunker?.full === BUNKER_CF[works]) return `${unit.name} is already dug in that way.`;
  return null;
}

/** The unit dug in, or taken out again. */
export function withBunker(unit: BoardUnit, works: BunkerWorks | null): BoardUnit {
  if (unit.vehicle === undefined) return unit;
  const vehicle = { ...unit.vehicle };
  if (works === null) {
    delete vehicle.bunker;
    delete vehicle.immobile;
    const out: BoardUnit = { ...unit, vehicle };
    delete out.turret;
    return out;
  }
  vehicle.bunker = { works: BUNKER_CF[works], full: BUNKER_CF[works] };
  vehicle.immobile = true;
  // The hull never turns again, so the turret gets a facing of its own (rule D).
  return { ...unit, vehicle, turret: unit.turret ?? unit.facing };
}

/** What the works take of a hit on a buried location (rule E): all of it while they stand, and the rest goes through. */
export function onWorks(unit: BoardUnit, code: string, points: number): { unit: BoardUnit; taken: number; left: number } {
  const bunker = unit.vehicle?.bunker;
  if (unit.vehicle === undefined || bunker === undefined || ABOVE.has(code)) return { unit, taken: 0, left: 0 };
  const taken = Math.min(bunker.works, points);
  const left = bunker.works - taken;
  return { unit: { ...unit, vehicle: { ...unit.vehicle, bunker: { ...bunker, works: left } } }, taken, left };
}
