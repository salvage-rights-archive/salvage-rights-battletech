// The ProtoMechs of sites still online (data/magistracy-aero.ts) as records of the current rules, and the one place that opens any fan ProtoMech.
import { LIVE_PROTOS } from "../data/magistracy-aero";
import { siteCredit } from "./live-credit";
import { newProtoRecord } from "./protomech/record";
import type { ProtoRecord } from "./protomech/record";
import { solaris7ProtoOf } from "./solaris7-protos";
import type { DigestReader } from "./solaris7-sheets";

export function liveProtoOf(id: string): ProtoRecord | undefined {
  const design = LIVE_PROTOS.find((one) => one.id === id);
  if (design === undefined) return undefined;
  const { site, by, page, chassis, model, tons, build, gear, remark } = design;
  return {
    ...newProtoRecord({ id, chassis, model, tons, editionId: site.edition, rulesLevel: "fan-made" }),
    ...build,
    techBase: build.cockpit === "interface" ? "mixed" : "clan",
    mainGun: gear.some(([, , location]) => location === "mg"),
    mounts: gear.map(([equipmentId, name, location, more], i) => ({ id: `m${String(i + 1)}`, equipmentId, name, location, ...more })),
    notes: { notes: [siteCredit(site, by, page), ...(remark === undefined ? [] : [remark])].join(" ") },
  };
}

/** Any fan ProtoMech as an unsaved record; undefined for an id that is not one. */
export const fanProtoOf = async (id: string, read: DigestReader): Promise<ProtoRecord | undefined> => liveProtoOf(id) ?? (await solaris7ProtoOf(id, read));
