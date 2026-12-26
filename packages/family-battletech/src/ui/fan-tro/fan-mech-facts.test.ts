// The figures the Fan units page narrows its BattleMechs by, held to the designs' own records.
import { beforeAll, describe, expect, it } from "vitest";
import { FAN_MECH_FACTS, MECH_LEVELS } from "../../data/fan-mech-facts";
import { loadCatalog } from "../../rules/catalog";
import type { Catalog } from "../../rules/catalog";
import { fanMechOf } from "../../rules/fan-mechs";
import { LEVEL_ORDER } from "../../rules/levels";
import type { MechRecord } from "../../rules/mech";
import { pleiadesDesignOf } from "../../rules/pleiades-designs";
import { sampsonDesignOf } from "../../rules/sampson-designs";
import { teamSampleRecordOf } from "../../rules/team-samples";
import { factsLine } from "../../rules/testdata/mech-facts";
import { readDigest } from "../../rules/testdata/read-digest";
import { UNIT_ROWS } from "./fan-lists";
import { factsOf } from "./mech-facts";

const EDITION = "total-warfare";
let catalog: Catalog;
const read = new Map<string, Promise<unknown>>();
const digest = <T,>(id: string): Promise<T> => {
  const held = read.get(id) ?? readDigest<T>(id);
  read.set(id, held);
  return held as Promise<T>;
};
const recordOf = async (id: string): Promise<MechRecord | undefined> => {
  if (id.startsWith("team-")) return teamSampleRecordOf(id, EDITION, catalog) as MechRecord | undefined;
  if (id.startsWith("pleiades-")) return pleiadesDesignOf(id, EDITION, catalog) as MechRecord | undefined;
  if (id.startsWith("sampson-")) return sampsonDesignOf(id, EDITION, catalog) as MechRecord | undefined;
  return fanMechOf(id, catalog, digest);
};
const UNITS = UNIT_ROWS.filter((row) => row.kind === "BattleMechs").flatMap((row) => row.group.models.filter((unit) => unit.base !== true));
const LINES = FAN_MECH_FACTS.split("\n");

beforeAll(async () => {
  catalog = await loadCatalog();
});

describe("the figures of the fan BattleMechs", () => {
  it("are what each design built here works out to", async () => {
    const here = UNITS.filter((unit) => unit.mordel === undefined);
    const lines = new Set(LINES);
    const wrong: string[] = [];
    for (const { id } of here) {
      const record = await recordOf(id);
      const line = record === undefined ? "no record" : `${id},${factsLine(record, catalog)}`;
      if (!lines.has(line) || factsOf(id).length !== 1) wrong.push(line);
    }
    expect(here.length).toBeGreaterThan(1000);
    expect(wrong).toEqual([]);
  }, 60_000);

  it("are of designs on the list, and only designs of mordel.net are without", () => {
    const ids = new Set(UNITS.map((unit) => unit.id));
    expect(LINES.filter((line) => !ids.has(line.split(",")[0] ?? ""))).toEqual([]);
    const without = UNITS.filter((unit) => factsOf(unit.id).length === 0);
    expect(without.filter((unit) => unit.mordel === undefined)).toEqual([]);
    expect(without.length).toBeLessThanOrEqual(25);
  });

  it("name the rules levels in their order", () => {
    expect(MECH_LEVELS).toEqual(LEVEL_ORDER);
  });
});
