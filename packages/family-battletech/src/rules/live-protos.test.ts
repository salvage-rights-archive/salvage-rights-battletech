// The ProtoMechs of sites still online: held to the weight and the Battle Value their pages print.
import { expect, it } from "vitest";
import { LIVE_PROTOS } from "../data/magistracy-aero";
import { loadCatalog } from "./catalog";
import { liveProtoOf } from "./live-protos";
import { protoBattleValueFor } from "./protomech/battle-value";
import { tally } from "./protomech/build";
import { checkProto } from "./protomech/checks";
import { withDefaults } from "./protomech/record";

it("weigh what they should, pass the checks, name their page and come to their Battle Value", async () => {
  const catalog = await loadCatalog();
  expect(LIVE_PROTOS).toHaveLength(4);
  for (const { id, tons, bv, page, by } of LIVE_PROTOS) {
    const record = liveProtoOf(id);
    if (record === undefined) throw new Error(id);
    const weight = tally(record, catalog);
    expect([id, checkProto(record, catalog).filter((f) => f.level === "error").map((f) => f.message)]).toEqual([id, []]);
    expect([id, weight.total, weight.unknown, protoBattleValueFor(record, catalog).total]).toEqual([id, tons * 1000, [], bv]);
    expect(record.notes["notes"]).toContain(page);
    expect(record.notes["notes"]).toContain(by);
    expect(withDefaults(structuredClone(record))).toEqual(record);
  }
});
