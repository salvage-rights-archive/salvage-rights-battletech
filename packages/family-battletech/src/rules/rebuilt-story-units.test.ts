// Three units whose pages left something out, which we filled in: the Ultimech, the Intrepid and the Vengence cruiser. What each one's note promises is held here.
import { beforeAll, describe, expect, it } from "vitest";
import { copyAeroToEdition } from "./aero-copy";
import { DEFAULT_AERO_EDITION } from "../data/aero";
import { convertAero } from "./as-convert-aero";
import { convertClassicMech } from "./as-convert-all";
import { loadCatalog } from "./catalog";
import type { Catalog } from "./catalog";
import { fanMechOf } from "./fan-mechs";
import { freeHeatSinks, walkMP } from "./mech";
import type { MechRecord } from "./mech";
import { boosterMP, equipmentItems } from "./walk";
import { readDigest } from "./testdata/read-digest";
import { capitalTally } from "./aero";
import type { AeroRecord } from "./aero";

let catalog: Catalog;
const mech = async (id: string) => (await fanMechOf(id, catalog, readDigest)) as MechRecord;
beforeAll(async () => {
  catalog = await loadCatalog();
});

describe("the units we rebuilt from incomplete pages", () => {
  it("gives the Ultimech 220 tons, the speed of its story and the heat sinks of two engines", async () => {
    const ultimech = await mech("btbooks-ultimech");
    expect([ultimech.tons, walkMP(ultimech), freeHeatSinks(ultimech)]).toEqual([220, 3, 20]);
    expect(ultimech.rulesLevel).toBe("unlimited");
    const { unit } = convertClassicMech(ultimech, catalog);
    expect([unit.card.structure, unit.card.move]).toEqual([9, [{ inches: 6, mode: "" }]]);
  });

  it("counts the Intrepid's mechanical jump boosters as its jump, on a fan-made design only", async () => {
    const intrepid = await mech("solaris7-article-intrepid-ipd-45");
    expect([walkMP(intrepid), boosterMP(equipmentItems(intrepid, catalog).items)]).toEqual([4, 4]);
    expect(convertClassicMech(intrepid, catalog).unit.card.move).toEqual([{ inches: 8, mode: "j" }]);
    const official = convertClassicMech({ ...intrepid, rulesLevel: "experimental" }, catalog);
    expect(official.findings.map((finding) => finding.code)).toContain("jump-equipment");
  });

  it("gives the Vengence the drive and sail its page has no line for, out of the tons it leaves", async () => {
    const id = "solaris7-bay-article-vengence-cruiser-i";
    const { fighters } = await readDigest<{ fighters: Record<string, unknown[]> }>(`sheet/${id}`);
    const ship = fighters[id]?.[6] as AeroRecord;
    const tally = capitalTally(ship, catalog);
    const tons = (label: string) => tally.lines.find((line) => line.label === label)?.tons ?? 0;
    expect(tons("K-F drive") + tons("Jump sail")).toBe(208_368);
    expect(ship.tons).toBe(760_000);
    expect(convertAero(copyAeroToEdition(ship, DEFAULT_AERO_EDITION, catalog).record, catalog).unit?.card.type).toBe("WS");
  });
});
