// The ships of BattleTech Shattered Dawn's Record Sheets 2800 (data/shattered-dawn-ships.ts) as AeroTech 2 records. The sheets print neither the type of armor, nor the tons of it, nor the quarters: the armor is the one whose
// tons its structure allows and the ship has room for, and the quarters are ours.
import { SHATTERED_DAWN_BY, SHATTERED_DAWN_DIGEST, SHATTERED_DAWN_PAGE, SHATTERED_DAWN_SHIPS, SHATTERED_DAWN_SITE } from "../data/shattered-dawn-ships";
import type { LiveShip } from "../data/live-ships";
import type { AeroRecord } from "./aero";
import { shipRecord } from "./live-aero";
import { liveCredit } from "./live-credit";
import type { DigestReader } from "./solaris7-sheets";

export interface ShatteredDawnDigest {
  readonly units: Readonly<Record<string, { readonly design: Omit<LiveShip, "id" | "from" | "remark" | "printedBv"> & { readonly printedBv: number; readonly use?: "civilian" }; readonly sheet: number; readonly remark?: string }>>;
}
export const isShatteredDawnShip = (id: string): boolean => SHATTERED_DAWN_SHIPS.some((row) => row[0] === id);

/** One of the fanpack's ships as an unsaved record; undefined for any other id. */
export async function shatteredDawnShipOf(id: string, read: DigestReader): Promise<AeroRecord | undefined> {
  if (!isShatteredDawnShip(id)) return undefined;
  const unit = (await read<ShatteredDawnDigest>(SHATTERED_DAWN_DIGEST)).units[id];
  if (unit === undefined) return undefined;
  const { printedBv, bv, ...design } = structuredClone(unit.design);
  const record = await shipRecord({ ...design, id }, SHATTERED_DAWN_SITE.maker);
  record.notes = {
    notes: [
      `${liveCredit(SHATTERED_DAWN_SITE.maker, SHATTERED_DAWN_BY)}, in Record Sheets 2800, the first fanpack of BattleTech Shattered Dawn (2008), page ${String(unit.sheet)}: ${SHATTERED_DAWN_PAGE}`,
      "Its figures are the fanpack's own, for its alternate history, also where an official class has the same name. The sheet does not name the type of armor or the quarters: we worked out the armor from its points and its weight, and the quarters are ours. It gives one total for each kind of ammunition, which we shared out among the arcs.",
      ...(printedBv === bv ? [] : [`Its sheet prints a Battle Value of ${printedBv.toLocaleString("en-US")}.`]),
      ...(unit.remark === undefined ? [] : [unit.remark]),
    ].join(" "),
  };
  return record;
}
