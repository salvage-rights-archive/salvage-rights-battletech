// What data/fan-mech-facts.ts says of one 'Mech, worked out from its record: for the test that holds the two together (ui/fan-tro/fan-mech-facts.test.ts).
import { MECH_LEVELS, MECH_ROLES, MECH_TECH } from "../../data/fan-mech-facts";
import { convertClassicMech } from "../as-convert-all";
import { battleValue } from "../bv";
import type { Catalog } from "../catalog";
import { levelAtLeast, lowestLevelFor } from "../levels";
import { walkMP } from "../mech";
import type { MechRecord } from "../mech";
import { equipmentItems, jumpMP } from "../walk";

export function factsLine(record: MechRecord, catalog: Catalog): string {
  const needed = lowestLevelFor(record, catalog);
  const level = record.rulesLevel === "unlimited" && !levelAtLeast(needed, "unlimited") ? "unlimited" : needed;
  const { complete, baseBv } = battleValue(record, catalog);
  const role = MECH_ROLES.indexOf(convertClassicMech(record, catalog).unit.card.role ?? "");
  const quirks = [...new Set([...(record.quirks ?? []).map((quirk) => quirk.id), ...record.mounts.flatMap((mount) => mount.quirks ?? [])])];
  const figures = [
    Object.keys(MECH_TECH).find((key) => MECH_TECH[key] === record.techBase) ?? "",
    record.year ?? "",
    MECH_LEVELS.indexOf(level),
    walkMP(record) ?? "",
    jumpMP(equipmentItems(record, catalog).items, record),
    complete ? baseBv : "",
    role === -1 ? "" : role,
    quirks.join("+"),
  ];
  return figures.join(",").replace(/,+$/, "");
}
