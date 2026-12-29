// Every Support Vehicle the app holds, the official ones and the fan ones, whichever site they are from: the pages that open one ask here (rules/fan-vehicles.ts is the Combat Vehicles).
import type { Catalog } from "./catalog";
import { liveSupportOf } from "./live-support";
import { readyMadeSupportOf } from "./support-ready-made";
import { solaris7SupportOf } from "./solaris7-support";
import type { SupportVehicleRecord } from "./support-vehicle/sv";

/** Undefined for an id that is not one of them. */
export const fanSupportOf = (id: string, catalog: Catalog): SupportVehicleRecord | undefined => readyMadeSupportOf(id, catalog) ?? liveSupportOf(id, catalog) ?? solaris7SupportOf(id, catalog);
