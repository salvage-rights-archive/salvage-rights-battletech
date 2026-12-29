// The official Support Vehicles the app holds: each weighs what its book prints, is marked OFFICIAL (the Ranger's armor is half a ton lighter by TechManual), and breaks no rule but the one its note names.
import { expect, it } from "vitest";
import { SUPPORT_READY_MADE, VEHICLE_ANNEX } from "../data/support-ready-made";
import { loadCatalog } from "./catalog";
import { fanSupportOf } from "./fan-support";
import { checkSv, svOfficialState } from "./support-vehicle/checks";
import { svTally } from "./support-vehicle/sv";

it("weigh their tonnage part by part, as printed", async () => {
  const catalog = await loadCatalog();
  expect(SUPPORT_READY_MADE).toHaveLength(4);
  for (const { id, tons, page } of SUPPORT_READY_MADE) {
    const record = fanSupportOf(id, catalog);
    if (record === undefined) throw new Error(id);
    const { total, unknown } = svTally(record, catalog);
    expect([id, total, unknown, svOfficialState(record)]).toEqual([id, id === "annex-cellco-ranger" ? tons - 0.5 : tons, [], { official: true, book: VEHICLE_ANNEX, page }]);
    expect([id, checkSv(record, catalog).filter((f) => f.level === "error").map((f) => f.message)]).toEqual([id, id === "annex-crimson-streak" ? ["An ultra-light chassis may not carry armor better than BAR 5."] : []]);
  }
});
