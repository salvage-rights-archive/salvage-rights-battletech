// The tank bunker on the Classic map board (maps/bunker.ts, data/tank-bunker.ts rules A to F).
import { describe, expect, it } from "vitest";
import type { ClassicBoard } from "../table/games/classic";
import { weaponTable } from "../table/weapon-table";
import { bunkerProblem, withBunker } from "./bunker";
import { playBoard, type BoardOrder } from "./board-actions";
import { checkUnit } from "./board-check";
import { newBoard } from "./board-state";
import { isOut } from "./damage";
import { shotProblem, weaponWorks } from "./fire";
import { emptyMap, setHex, type MapFile } from "./format";
import { seedForTotal, testMech } from "./test-mech";
import { readBoard, type BoardUnit } from "./units";
import { strikeVehicle, vehicleLocations } from "./vehicles";

const tank = (patch: Partial<BoardUnit> = {}): BoardUnit => ({
  id: "t", name: "Old Tank", tons: 60, side: 0, column: 4, row: 6, facing: 0, role: "vehicle", move: 4, spent: 0,
  locations: vehicleLocations(["f", "l", "r", "b", "t"], { f: 30, l: 20, r: 20, b: 10, t: 20 }, 6),
  vehicle: { motive: "tracked", fusion: true, cruise: 4 },
  weapons: [
    { name: "Large Laser", short: 5, medium: 10, long: 15, damage: 8, location: "t", type: "DE", mounts: ["w1"] },
    { name: "Medium Laser", short: 3, medium: 6, long: 9, damage: 5, location: "f", type: "DE", mounts: ["w2"] },
  ],
  ...patch,
});
const foe = testMech({ id: "m", side: 1, column: 4, row: 2, facing: 3 });
const field = emptyMap("Field", 8, 8);
const board = (units: BoardUnit[], { on = true, map = field }: { on?: boolean; map?: MapFile } = {}): ClassicBoard => ({
  ...newBoard({ map: map.name, mapFile: map }, 1), edition: "total-warfare", phase: "play", accepted: [true, true], units, options: { enabled: on ? ["tank-bunker"] : [], settings: {} },
});
const at = { column: 4, row: 6 };
const dig = (works: "hasty" | "deliberate" | null): BoardOrder => ({ kind: "dig", at, works });
const play = (from: ClassicBoard, order: BoardOrder) => playBoard(from, 0, order, 5);
const played = (from: ClassicBoard, order: BoardOrder): ClassicBoard => {
  const result = play(from, order);
  if ("error" in result) throw new Error(result.error);
  return result.board;
};
const refused = (from: ClassicBoard, order: BoardOrder): string => {
  const result = play(from, order);
  return "error" in result ? result.error : "accepted";
};

describe("digging in (rules A and B)", () => {
  it("digs a tank in with works of 15 or 45, and out again", () => {
    const dug = played(board([tank(), foe]), dig("hasty"));
    expect(dug.units[0]?.vehicle).toMatchObject({ bunker: { works: 15, full: 15 }, immobile: true });
    const deep = played(dug, dig("deliberate"));
    expect(deep.units[0]?.vehicle?.bunker).toEqual({ works: 45, full: 45 });
    expect(played(deep, dig(null)).units[0]).toEqual(tank());
  });

  it("needs the option, a turret, a ground motive, 100 tons at most, dry open ground and an untouched first turn", () => {
    expect(refused(board([tank(), foe], { on: false }), dig("hasty"))).toMatch(/does not play with tank bunkers/);
    const { t: _turret, ...hull } = tank().locations!;
    void _turret;
    for (const wrong of [tank({ locations: hull }), tank({ vehicle: { motive: "wige", fusion: true, cruise: 4 } }), tank({ tons: 120 })]) expect(refused(board([wrong, foe]), dig("hasty"))).toMatch(/cannot be a tank bunker/);
    expect(refused(board([tank(), foe], { map: setHex(field, 4, 6, { terrain: "depth-1", elevation: 0 }) }), dig("hasty"))).toMatch(/on this ground/);
    expect(refused(board([tank({ spent: 1 }), foe]), dig("hasty"))).toMatch(/before it acts/);
    expect(bunkerProblem(tank(), "hasty", 2, "clear")).toMatch(/first turn/);
  });

  it("is kept with the saved board, and is not taken with a unit placed on a shared table", () => {
    const dug = withBunker(tank(), "deliberate");
    expect(readBoard(field, { units: [structuredClone(dug)] }).units[0]?.vehicle?.bunker).toEqual({ works: 45, full: 45 });
    expect(checkUnit(dug, weaponTable())).not.toBeNull();
  });
});

describe("a dug-in tank in play (rules C to F)", () => {
  const dug = played(board([tank(), foe]), dig("hasty"));
  const held = dug.units[0]!;

  it("never moves or turns its hull, and still turns its turret", () => {
    expect(refused(dug, { kind: "move", from: at, to: { column: 4, row: 5 }, jump: false })).toMatch(/never moves/);
    expect(refused(dug, { kind: "turn", at, sides: 1 })).toMatch(/never moves/);
    expect(played(dug, { kind: "turret", at, value: 1 }).units[0]).toMatchObject({ facing: 0, turret: 1 });
  });

  it("fires its turret weapons alone", () => {
    expect(held.weapons?.map((weapon) => weaponWorks(held, weapon))).toEqual([true, false]);
    expect(shotProblem(field, dug.units, held, foe)).toBeNull();
    expect(shotProblem(field, dug.units, { ...held, turret: 3 }, foe)).not.toBeNull();
  });

  it("takes a hit on the hull on its works, and lets through what they cannot hold", () => {
    // 7 from the front is the front; it is no critical hit and no motive damage.
    const first = strikeVehicle(held, [10], "front", seedForTotal(7));
    expect(first.unit.vehicle?.bunker?.works).toBe(5);
    expect(first.unit.locations).toEqual(held.locations);
    expect(first.places[0]).toMatch(/^10 on the earthworks, 5 left/);
    const second = strikeVehicle(first.unit, [10], "front", seedForTotal(7));
    expect(second.unit.vehicle?.bunker?.works).toBe(0);
    expect(second.unit.locations?.f?.armor).toBe(25);
    expect(second.places).toHaveLength(2);
    expect(strikeVehicle(second.unit, [10], "front", seedForTotal(7)).unit.locations?.f?.armor).toBe(15);
  });

  it("takes a hit on the turret on the turret, and never rolls for its tracks", () => {
    const hit = strikeVehicle(held, [10], "front", seedForTotal(11));
    expect(hit.unit.vehicle?.bunker?.works).toBe(15);
    expect(hit.unit.locations?.t?.armor).toBe(10);
    const bare: BoardUnit = { ...held, vehicle: { ...held.vehicle!, bunker: { works: 0, full: 15 } } };
    for (let seed = 1; seed < 200; seed += 1) expect(strikeVehicle(bare, [1], "left", seed).notes.join(" ")).not.toContain("Motive roll");
    expect(isOut(strikeVehicle(held, [60], "front", seedForTotal(11)).unit)).toBe(true);
  });
});
