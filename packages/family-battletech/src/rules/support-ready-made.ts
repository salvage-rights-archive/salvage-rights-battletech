// The official Support Vehicles of data/support-ready-made.ts as records of the current rules, marked OFFICIAL, not saved until the player saves one.
import { SUPPORT_READY_MADE, VEHICLE_ANNEX } from "../data/support-ready-made";
import type { Catalog } from "./catalog";
import { markSvOfficial } from "./support-vehicle/checks";
import { newSvRecord } from "./support-vehicle/sv";
import type { SupportVehicleRecord, SvMotiveId, SvMount } from "./support-vehicle/sv";

/** Undefined for an id that is not one of them. */
export function readyMadeSupportOf(id: string, catalog: Catalog): SupportVehicleRecord | undefined {
  const design = SUPPORT_READY_MADE.find((one) => one.id === id);
  if (design === undefined) return undefined;
  const { chassis, model, tons, year, page, build, items, note } = design;
  const record: SupportVehicleRecord = { ...newSvRecord({ id, chassis, model, motive: build.motive as SvMotiveId, tons, rulesLevel: "standard" }), year, ...structuredClone(build) };
  record.mounts = items.map(([equipmentId, location, qty, amount], i): SvMount => {
    const name = catalog.byId(equipmentId)?.name;
    if (name === undefined) throw new Error(`${id}: no item ${equipmentId}`);
    return { id: `m${String(i + 1)}`, equipmentId, name, location, ...(qty === undefined || qty === 1 ? {} : { qty }), ...(amount === undefined ? {} : { amount }) };
  });
  record.notes = { notes: [`From ${VEHICLE_ANNEX}, p. ${String(page)}.`, ...(note === undefined ? [] : [note])].join(" ") };
  markSvOfficial(record, VEHICLE_ANNEX, page);
  return record;
}
