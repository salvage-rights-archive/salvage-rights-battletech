// The gear from Mordel's Bar & Grill forum (data/mordel-forum-gear.ts): its Battle Values in both systems, the BV1 figures of its ammunition, and its prices.
import { describe, expect, it } from "vitest";
import { ADVANCED_BV_MODIFIERS, PHYSICAL_BV } from "../data/bv";
import { DEFENSIVE, INERT_AMMO, PHYSICAL, bv1AmmoEntry, bv1Entry } from "../data/bv1";
import { ENGINE_TYPES } from "../data/chassis";
import { ENGINE_COST } from "../data/cost";
import { PICK_FACTOR, mordelForumAmmoBv1 } from "../data/mordel-forum-gear";
import { battleValue, bvEntryOf } from "./bv";
import { loadCatalog } from "./catalog";
import { priceOf } from "./cost";
import { bipedRecord, mount } from "./fixtures";
import { engineTons, layout } from "./mech";

const catalog = await loadCatalog();

const BV2: readonly (readonly [id: string, bv: number, ammoBv?: number])[] = [
  ["beam-cannon-is", 65],
  ["gau-88a-avenger-is", 59, 7],
  ["bolter-light-is", 35, 4],
  ["bolter-medium-is", 35, 4],
  ["bolter-heavy-is", 34, 4],
  ["dragonfire-is", 39, 5],
];
const NONE_OF_THEIR_OWN = ["heavy-tag-is", "improved-heavy-tag-is", "vgms-is", "bolter-boiler-is"] as const;
const PRICES: readonly (readonly [id: string, price: number | { readonly perTon: number }])[] = [
  ["beam-cannon-is", 200_000],
  ["gau-88a-avenger-is", 100_000],
  ["bolter-light-is", 113_000],
  ["bolter-medium-is", 125_000],
  ["bolter-heavy-is", 140_000],
  ["dragonfire-is", 60_000],
  ["heavy-tag-is", 125_000],
  ["improved-heavy-tag-is", 175_000],
  ["pick-is", { perTon: 10_000 }],
  ["vgms-is", 300_000],
  ["bolter-boiler-is", 0],
];
const AMMO_PRICES: readonly (readonly [id: string, reloadCostPerTon: number])[] = [
  ["ammo-bolter-light-is", 1_000],
  ["ammo-bolter-medium-is", 4_500],
  ["ammo-bolter-heavy-is", 6_000],
  ["ammo-gau-88a-avenger-is", 4_500],
  ["ammo-dragonfire-is", 27_000],
  ["ammo-hibf-ac-2-is", 1_000],
  ["ammo-hibf-ac-5-is", 4_500],
  ["ammo-hibf-ac-10-is", 6_000],
  ["ammo-long-range-ac-2-is", 1_000],
  ["ammo-long-range-ac-5-is", 4_500],
  ["ammo-long-range-ac-10-is", 6_000],
  ["ammo-long-range-ac-20-is", 10_000],
  ["ammo-improved-narc-tracker-is", 10_000],
];

describe("Mordel forum gear", () => {
  it("keeps the BV2 weapon and equipment figures, with the Pick's sword factor", () => {
    for (const [id, bv, ammoBv] of BV2) expect([id, bvEntryOf(id)?.bv, bvEntryOf(id)?.ammoBv]).toEqual([id, bv, ammoBv]);
    for (const id of NONE_OF_THEIR_OWN) expect([id, bvEntryOf(id)?.bv, bvEntryOf(id)?.options.none]).toEqual([id, 0, true]);
    expect(PHYSICAL_BV.rows["pick-is"]).toMatchObject({ factor: PICK_FACTOR, damage: "sword" });
  });

  it("keeps the BV1 weapon and equipment figures", () => {
    for (const [id, bv] of [["beam-cannon-is", 65], ["gau-88a-avenger-is", 59], ["bolter-light-is", 35], ["bolter-medium-is", 35], ["bolter-heavy-is", 34], ["dragonfire-is", 39], ["heavy-tag-is", 0], ["improved-heavy-tag-is", 0], ["vgms-is", 0]] as const) {
      expect([id, bv1Entry(id)?.bv]).toEqual([id, bv]);
    }
    expect(PHYSICAL.rows["pick"]).toMatchObject({ factor: PICK_FACTOR, tonsPerPoint: 10, bonus: 1 });
  });

  it("gives the Bolter, Gau-88A and Dragonfire bins the weapon's BV / 8.9, rounded", () => {
    const bins = [
      ["bolter-light-is", "ammo-bolter-light-is", 35, 4],
      ["bolter-medium-is", "ammo-bolter-medium-is", 35, 4],
      ["bolter-heavy-is", "ammo-bolter-heavy-is", 34, 4],
      ["gau-88a-avenger-is", "ammo-gau-88a-avenger-is", 59, 7],
      ["dragonfire-is", "ammo-dragonfire-is", 39, 4],
    ] as const;
    for (const [weapon, ammo, bv, expected] of bins) {
      expect(mordelForumAmmoBv1(bv)).toBe(expected);
      expect(bv1Entry(weapon)).toMatchObject({ bv, ammoBv: expected });
      expect(bv1AmmoEntry(ammo)?.ammoBv).toBe(expected);
    }
  });

  it("gives the HIBF and Long Range bins their BV2 and BV1 figures a ton", () => {
    const bins = [
      ["ammo-hibf-ac-2-is", 5, 5],
      ["ammo-hibf-ac-5-is", 9, 9],
      ["ammo-hibf-ac-10-is", 15, 15],
      ["ammo-long-range-ac-2-is", 5, 5],
      ["ammo-long-range-ac-5-is", 9, 9],
      ["ammo-long-range-ac-10-is", 15, 15],
      ["ammo-long-range-ac-20-is", 22, 20],
    ] as const;
    for (const [id, bv2, bv1] of bins) {
      expect([id, bvEntryOf(id)?.ammoBv, bvEntryOf(id)?.options.ammo]).toEqual([id, bv2, [id]]);
      expect([id, bv1AmmoEntry(id)?.ammoBv]).toEqual([id, bv1]);
    }
  });

  it("does not count the Bolters' bolts and the HIBF rounds as explosive, but does the others", () => {
    const inert = (id: string) => INERT_AMMO.stems.includes(id.replace(/-is$/, ""));
    for (const id of ["ammo-bolter-light-is", "ammo-bolter-medium-is", "ammo-bolter-heavy-is", "ammo-hibf-ac-2-is", "ammo-hibf-ac-5-is", "ammo-hibf-ac-10-is"]) {
      const with1 = (equipmentId: string) => bipedRecord({ mounts: [mount("a", equipmentId, "LT", 0)] });
      expect([id, inert(id)]).toEqual([id, true]);
      expect(battleValue(with1(id), catalog).unvalued).toEqual([]);
      expect([id, battleValue(with1(id), catalog).defensive.explosiveAmmo, battleValue(with1("ammo-long-range-ac-2-is"), catalog).defensive.explosiveAmmo > 0]).toEqual([id, 0, true]);
    }
    for (const id of ["ammo-gau-88a-avenger-is", "ammo-dragonfire-is", "ammo-long-range-ac-20-is"]) expect([id, inert(id)]).toEqual([id, false]);
  });

  it("keeps each weapon and equipment price, cited to the forum topic or our figure", () => {
    for (const [id, price] of PRICES) {
      const row = catalog.byId(id);
      if (row === undefined) throw new Error(`no catalog row ${id}`);
      expect([id, priceOf(row)?.price]).toEqual([id, price]);
      expect([id, priceOf(row)?.cite.book.startsWith("Mordel's Bar & Grill forum:")]).toEqual([id, true]);
    }
  });

  it("keeps each ammunition bin's price a ton", () => {
    for (const [id, price] of AMMO_PRICES) expect([id, catalog.byId(id)?.reloadCostPerTon]).toEqual([id, price]);
  });

  it("keeps all three tall engine variants' weight, slots, cost and Battle Value", () => {
    const engines = [
      ["tall", "Tall Fusion", "Tall Engine", 1.32, 6, 0, 5_000, 1.0, 11.5],
      ["ltf", "LTF Fusion", "LTF Engine", 0.99, 8, 1, 15_000, 0.75, 8.5],
      ["xlt", "XLT Fusion", "XLT Engine", 0.66, 8, 2, 20_000, 0.75, 6.0],
    ] as const;
    const book = "Mordel's Bar & Grill forum: Tech Concept: Tall Fusion Engine (Vagabond)";
    for (const [type, name, label, factor, ct, side, perRating, modifier, tons] of engines) {
      const row = ENGINE_TYPES.types[type];
      expect(row).toMatchObject({ name, label, weightFactor: factor, ct, side, techBase: "inner-sphere", rulesLevel: "fan-made" });
      expect([type, row?.cite?.book, ENGINE_COST.rows[type]?.perRating, ENGINE_COST.rows[type]?.cite?.book]).toEqual([type, book, perRating, book]);
      expect(ADVANCED_BV_MODIFIERS.engine[type]?.value).toBe(modifier);
      expect(DEFENSIVE.structureFactor[type]).toBe(1.5 * modifier);
      expect(engineTons(type, 200)).toBe(tons);
      // The 8 center torso slots need a compact gyro to leave room for the cockpit.
      const base = bipedRecord();
      const record = bipedRecord({ chassis: { ...base.chassis, engine: { type, rating: 200 }, gyro: type === "tall" ? "standard" : "compact" } });
      const slots = layout(record, catalog.factsOf).slots;
      const count = (loc: "CT" | "LT" | "RT") => slots[loc]?.filter((cell) => cell.label === label).length;
      expect([count("CT"), count("LT"), count("RT")]).toEqual([ct, side, side]);
      expect(battleValue(record, catalog).unvalued.filter((u) => u.name.includes("engine"))).toEqual([]);
    }
  });
});
