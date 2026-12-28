// The battle armor of sites still online (data/live-suits.ts) as squads of the current rules, not saved until the player saves one.
import { DEFAULT_EDITION } from "../data/editions";
import { LIVE_SUITS } from "../data/live-suits";
import { newBaRecord } from "./battlearmor/record";
import type { BaMount, BaRecord } from "./battlearmor/record";
import { loadCatalog } from "./catalog";

/** Undefined for an id that is not one of them. */
export async function liveSuitOf(id: string): Promise<BaRecord | undefined> {
  const design = LIVE_SUITS.find((one) => one.id === id);
  if (design === undefined) return undefined;
  const { chassis, model, year, weightClass, ground, jump, armor, manipulators, laAdaptor, missionKg, own, printedBv, bv, site, page, by, remark } = design;
  const catalog = await loadCatalog();
  const nameOf = (equipmentId: string): string => catalog.rowFor(equipmentId, DEFAULT_EDITION)?.name ?? equipmentId;
  const mounts = (["ra", "la", "body"] as const).flatMap((location) =>
    design[location].map((equipmentId, index): BaMount => ({ id: `${location}-${String(index + 1)}`, equipmentId, name: nameOf(equipmentId), location })),
  );
  if (missionKg !== undefined) mounts.push({ id: "body-mission", equipmentId: "ba-mission-equipment-is", name: nameOf("ba-mission-equipment-is"), location: "body", size: missionKg });
  if (own !== undefined) mounts.push({ id: `${own.location}-own`, equipmentId: null, name: own.name, location: own.location, asDesigned: { kg: own.kg, slots: own.slots } });
  const [la, ra] = typeof manipulators === "string" ? [manipulators, manipulators] : manipulators;
  return {
    ...newBaRecord({ id, chassis, model, year, weightClass, troopers: 4, rulesLevel: "fan-made" }, DEFAULT_EDITION),
    ground,
    ...(jump === 0 ? {} : { motive: { kind: "jump", mp: jump } }),
    manipulators: { la, ra, ...(laAdaptor === undefined ? {} : { laAdaptor }) },
    armor: structuredClone(armor),
    mounts,
    notes: { notes: [`Designed by ${by}, from the site ${site.maker}. It is still online, and its story is there: ${page}`, ...(printedBv === undefined || printedBv === bv ? [] : [`Its page prints a Battle Value of ${printedBv.toLocaleString("en-US")} for the four troopers.`]), ...(remark === undefined ? [] : [remark])].join(" ") },
  };
}
