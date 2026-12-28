// The video games' weapons (data/video-game-weapons.ts) and the Enhanced LRT (Tactical Operations: Advanced Units and Equipment, the Enhanced LRM's entry).
import { describe, expect, it } from "vitest";
import { IZZY193_BV } from "../data/izzy193-weapons";
import { VIDEO_GAME_BV } from "../data/video-game-weapons";
import { battleValue } from "./bv";
import { battleValue1 } from "./bv1";
import { loadCatalog } from "./catalog";
import { priceOf } from "./cost";
import { JBT_ITEMS } from "./builder-files/jbt-codes";
import { bipedRecord, mount } from "./fixtures";

const catalog = await loadCatalog();
/** A 50-ton 'Mech of this Walking MP with one weapon in its right torso. */
const withWeapon = (id: string, walk: number) => {
  const record = bipedRecord({ rulesLevel: "fan-made", year: null, mounts: [mount("w", id, "RT", 0)] });
  return { ...record, chassis: { ...record.chassis, engine: { ...record.chassis.engine, rating: record.tons * walk } } };
};

describe("the Enhanced LRT", () => {
  it.each([5, 10, 15, 20])("size %i has the Enhanced LRM's figures, ammunition and price, and no Battle Value", (n) => {
    const [lrt, lrm] = ["lrt", "lrm"].map((kind) => catalog.byId(`enhanced-${kind}-${String(n)}-is`));
    const figures = (row: typeof lrt) => [row?.tons, row?.slots, row?.heat, row?.range, row?.damage, row?.availability, row?.rulesLevel, row && priceOf(row)?.price];
    expect(lrt?.name).toBe(`Enhanced LRT ${String(n)}`);
    expect(figures(lrt)).toEqual(figures(lrm));
    expect(catalog.byId(`ammo-enhanced-lrt-${String(n)}-is`)?.shotsPerTon).toBe(120 / n);
  });
});

describe("the COIL beams and the PPC-X", () => {
  it("are offered at Fan-made, with a credit and a price", () => {
    for (const id of Object.keys(VIDEO_GAME_BV)) {
      const row = catalog.byId(id);
      expect([id, row?.rulesLevel, row?.credit === undefined, (row && priceOf(row)?.price) === undefined]).toEqual([id, "fan-made", false, false]);
    }
  });
  it("a COIL is worth more, and runs hotter, on a faster 'Mech, in both systems", () => {
    // Walking 2, 3, 5 and 7: a run of 3, 5, 8 and 11, so +1, +2, +3 and +4.
    for (const [walk, multiple] of [[2, 1], [3, 2], [5, 3], [7, 4]] as const) {
      const now = battleValue(withWeapon("coil-l-is", walk), catalog);
      const line = now?.offensive.weapons.find((w) => w.mountId === "w");
      expect([walk, line?.unmodifiedBv, line?.heat]).toEqual([walk, 105 * multiple, 9 * multiple]);
    }
    const old = (walk: number) => battleValue1(withWeapon("coil-l-is", walk), catalog);
    expect(JSON.stringify(old(7))).toContain("a COIL at a run of 11: x4");
    expect(JSON.stringify(old(2))).not.toContain("a COIL at a run");
  });
  it("the PPC-X is worth the same on any 'Mech", () => {
    for (const walk of [2, 7]) expect(battleValue(withWeapon("ppc-x-is", walk), catalog)?.offensive.weapons.find((w) => w.mountId === "w")?.unmodifiedBv).toBe(180);
  });
});

describe("Izzy193's weapons", () => {
  it.each(Object.entries(IZZY193_BV))("%s is offered at Fan-made with its printed Battle Value, a credit and a price", (id, bv) => {
    const row = catalog.byId(id);
    expect([row?.rulesLevel, row?.credit?.startsWith("Izzy193's"), (row && priceOf(row)?.price) === undefined]).toEqual(["fan-made", true, false]);
    for (const walk of [2, 7]) expect(battleValue(withWeapon(id, walk), catalog)?.offensive.weapons.find((w) => w.mountId === "w")?.unmodifiedBv).toBe(bv);
  });
});

it("Jeff's BattleTech Tools' names for them are known", () => {
  expect(["ppc-x", "coil_s", "enhanced-lrt-15", "ammo-is-enhanced-lrt-standard"].map((tag) => JBT_ITEMS.get(tag)?.name)).toEqual(["PPC-X", "COIL-S", "Enhanced LRT 15", "Enhanced LRT # Ammo"]);
});
