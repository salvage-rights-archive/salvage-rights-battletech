// The vehicles of sites still online (data/live-vehicles.ts) as Classic records, under the rules their pages were made for: Total Warfare, or Master Rules, Revised where the site names no other.
import { liveCredit, siteCredit } from "./live-credit";
import { LIVE_VEHICLES, LIVE_VEHICLES_DIGEST, LIVE_VEHICLES_PAGE, liveOmniRow, liveVehicleSite } from "../data/live-vehicles";
import type { Solaris7VehicleBuild } from "../data/solaris7-vehicle-files";
import { loadCatalog } from "./catalog";
import type { Catalog } from "./catalog";
import type { Solaris7Omni } from "./solaris7-omnis";
import type { DigestReader } from "./solaris7-sheets";
import { vehicleFromBuild } from "./solaris7-vehicles";
import { vehicleOmni } from "./vehicle/omni";
import type { VehicleChassis } from "./vehicle/omni";
import type { VehicleRecord } from "./vehicle/vehicle";

const BY_ID = new Map(LIVE_VEHICLES.map((row) => [row[0], row]));
export const isLiveVehicle = (id: string): boolean => BY_ID.has(id);

export interface LiveVehiclesDigest {
  readonly vehicles: Readonly<Record<string, Solaris7VehicleBuild>>;
}

/** One of them built by itself, also where it is a configuration of an Omni. */
async function builtOf(id: string, catalog: Catalog, read: DigestReader): Promise<VehicleRecord | undefined> {
  const row = BY_ID.get(id);
  const build = row === undefined ? undefined : (await read<LiveVehiclesDigest>(LIVE_VEHICLES_DIGEST)).vehicles[id];
  if (row === undefined || build === undefined) return undefined;
  const [, chassis, model, tons, remark, page = LIVE_VEHICLES_PAGE, by] = row;
  const site = liveVehicleSite(row);
  const record = vehicleFromBuild({ id, chassis, model, tons }, build, catalog, site.edition ?? "master-rules-revised");
  record.notes = {
    ...record.notes,
    notes: [
      site.recovered === undefined ? `${liveCredit(site.maker, by)}, and its page for this vehicle is there: ${page}` : siteCredit(site, by, page),
      `Built here under ${site.edition === undefined ? "Master Rules, Revised" : "Total Warfare"}.`,
      ...(remark === undefined ? [] : [remark]),
    ].join(" "),
  };
  return record;
}

/** The Omni with this id, or the one this configuration belongs to, put together from its configurations' builds: they share the base (owner's ruling, 2026-12-19). */
export async function liveOmniVehicleOf(id: string, read: DigestReader): Promise<Solaris7Omni<VehicleChassis> | undefined> {
  const row = liveOmniRow(id);
  if (row === undefined) return undefined;
  const [omni, configurations, fixed] = row;
  const catalog = await loadCatalog();
  const parts: VehicleChassis[] = [];
  for (const one of configurations) {
    const record = await builtOf(one, catalog, read);
    if (record === undefined) return undefined;
    // An item's id begins with its place in the build (vehicleFromBuild), counted from 1.
    const base = record.mounts.filter((mount) => Number(/^m(\d+)-/.exec(mount.id)?.[1]) <= fixed).map((mount) => mount.id);
    const part = vehicleOmni.split(record, base, () => one, catalog);
    const [code = "", ...name] = record.name.model.split(" ");
    parts.push({ ...part, configurations: part.configurations.map((each) => ({ ...each, code, name: name.join(" "), notes: record.notes })) });
  }
  const [first] = parts;
  if (first === undefined) return undefined;
  const chassis: VehicleChassis = { ...first, id: omni, configurations: parts.flatMap((part) => part.configurations) };
  return { chassis, configurationId: id === omni ? undefined : id };
}

/** One of them as an unsaved record, a configuration of an Omni out of its chassis; undefined for any other id. */
export async function liveVehicleOf(id: string, catalog: Catalog, read: DigestReader): Promise<VehicleRecord | undefined> {
  const omni = await liveOmniVehicleOf(id, read);
  return omni === undefined ? builtOf(id, catalog, read) : vehicleOmni.resolve(omni.chassis, id);
}
