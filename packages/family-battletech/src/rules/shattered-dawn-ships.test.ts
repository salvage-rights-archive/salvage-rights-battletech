// The 110 ships of Shattered Dawn's Record Sheets 2800 open as AeroTech 2 records with the figures their sheets print, keep the rules and make a card.
import { describe, expect, it } from "vitest";
import { DEFAULT_AERO_EDITION } from "../data/aero";
import { SHATTERED_DAWN_DIGEST, SHATTERED_DAWN_SHIPS } from "../data/shattered-dawn-ships";
import { capitalHeat, capitalTally, craftHeat, craftTally, kfDrive } from "./aero";
import { aeroBattleValue } from "./aero-bv";
import { checkAero } from "./aero-checks";
import { convertAero } from "./as-convert-aero";
import { loadCatalog } from "./catalog";
import { fanAeroOf, isFanAero } from "./fan-aero";
import type { ShatteredDawnDigest } from "./shattered-dawn-ships";
import { readDigest } from "./testdata/read-digest";

const catalog = await loadCatalog();
/** The ten whose sheets print another Battle Value than we count: [printed, ours]. All others agree to the point. */
const OTHER_BV: Readonly<Record<string, readonly [printed: number, ours: number]>> = {
  "shattered-dawn-bellerophon": [11603, 11382],
  "shattered-dawn-victory": [7513, 7430],
  "shattered-dawn-warlord": [15432, 15351],
  "shattered-dawn-goliath": [13018, 12806],
  "shattered-dawn-mastodon": [15353, 15108],
  "shattered-dawn-juggernaut": [21343, 21129],
  "shattered-dawn-dragon": [256350, 255292],
  "shattered-dawn-kirov": [126027, 138887],
  "shattered-dawn-mcquiston": [61410, 61404],
  "shattered-dawn-defender": [166471, 165141],
};

describe("the ships of Shattered Dawn's Record Sheets 2800", () => {
  it("weigh no more than they may, keep the rules, have the printed Battle Value and make a card", async () => {
    const { units } = await readDigest<ShatteredDawnDigest>(SHATTERED_DAWN_DIGEST);
    expect(SHATTERED_DAWN_SHIPS.map((row) => row[0])).toEqual(Object.keys(units));
    expect(SHATTERED_DAWN_SHIPS).toHaveLength(110);
    const other: Record<string, readonly [number, number]> = {};
    const wrong: unknown[] = [];
    for (const [id, chassis, role, type, tons] of SHATTERED_DAWN_SHIPS) {
      expect(isFanAero(id), id).toBe(true);
      const record = await fanAeroOf(id, readDigest);
      const unit = units[id];
      if (record === undefined || unit === undefined) throw new Error(id);
      expect([record.name.chassis, record.name.model, record.unitType, record.tons, record.editionId, record.official]).toEqual([chassis, role, type.toLowerCase(), tons, "aerotech2", undefined]);
      const left = (type === "DropShip" ? craftTally : capitalTally)(record, catalog).remaining;
      const errors = checkAero(record, catalog).filter((f) => f.level === "error").map((f) => f.message);
      const bv = aeroBattleValue(record, catalog)?.total ?? 0;
      if (bv !== unit.design.printedBv) other[id] = [unit.design.printedBv, bv];
      const pv = convertAero({ ...record, editionId: DEFAULT_AERO_EDITION }, catalog).unit.card.pv ?? 0;
      if (left < 0 || errors.length > 0 || bv !== unit.design.bv || !(pv > 0)) wrong.push([id, left, errors, bv, pv]);
      expect(record.notes.notes).toContain(`page ${String(unit.sheet)}: https://www.ourbattletech.com/`);
      expect(record.mounts.every((mount) => mount.name !== mount.equipmentId), id).toBe(true);
    }
    // Six collars on 280,000 tons: our reading of AeroTech 2 allows five, the current rules six. The sheet's six stay, and the note says so.
    expect(wrong).toEqual([["shattered-dawn-scion", 60, ["6 docking collars are over the 5 a 280000-ton JumpShip may carry."], 1623, 37]]);
    expect(other).toEqual(OTHER_BV);
  }, 60_000);

  it("have the drive and the heat sinks their sheets print", async () => {
    const figures = async (id: string) => {
      const record = await fanAeroOf(id, readDigest);
      if (record === undefined) throw new Error(id);
      return [record.thrust.safe, record.si, record.crew, (record.unitType === "dropship" ? craftHeat : capitalHeat)(record)?.total, kfDrive(record)?.integrity];
    };
    expect(await figures("shattered-dawn-tone")).toEqual([4, 80, 291, 3170, 17]);
    expect(await figures("shattered-dawn-iron-duke")).toEqual([3, 100, 308, 6415, 20]);
    expect(await figures("shattered-dawn-warlord")).toEqual([3, 20, 18, 181, undefined]);
    expect(await fanAeroOf("shattered-dawn-nothing", readDigest)).toBeUndefined();
  });
});
