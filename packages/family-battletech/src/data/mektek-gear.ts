// Weapons of the fan magazine MekTek, issue 1 (1988), its New Weapons Table: those that the 'Mechs of issue 2 carry (data/small-magazines.ts). The figures are the magazine's and the
// wording is ours. It printed no Battle Value, price or Alpha Strike figures: those are the Salvage Rights Archive Team's, by the method of docs/solaris7-weapons-figures.md.
//
// Battle Value: base x damage / base damage x long range / base long range. Gauss Gun: AC/5. Disruptor: Medium Laser. Large AFS: AC/20. Grenade Launcher: Machine Gun.
// Not here yet: the table's Fusion Cannon, Small AFS, Medium Range Missiles and Heavy Missiles.
import type { Cite } from "./chassis";
import type { EquipmentGroup } from "../rules/catalog";

export const MEKTEK = "Ashley of Paint it Pink";
export const MEKTEK_CITE: Cite = { book: "MekTek 1: New Weapons Table", page: 17 };
export const MEKTEK_GEAR_PAGE = "https://www.sarna.net/files/info/media/magazines/mektek_issue_1.pdf";
const CREDIT = "Ashley of Paint it Pink's, from issue 1 of their fan magazine MekTek (1988). The Battle Value, the price, the Alpha Strike figures and the year are the Salvage Rights Archive Team's.";

/** [Battle Value, that of a ton of its ammunition] */
export const MEKTEK_BV: Readonly<Record<string, readonly [bv: number, ammo?: number]>> = {
  "mektek-gauss-gun-is": [70, 9], "mektek-disruptor-is": [74], "mektek-large-afs-is": [53, 7], "mektek-grenade-launcher-is": [5, 1],
};
export const MEKTEK_PRICES: Readonly<Record<string, number>> = { "mektek-gauss-gun": 150_000, "mektek-disruptor": 48_000, "mektek-large-afs": 135_000, "mektek-grenade-launcher": 5_000 };

const base: EquipmentGroup["defaults"] = {
  rulesLevel: "fan-made", checked: "page", yearsInferred: true, units: ["mech", "industrialmech", "vehicle"], techBase: "inner-sphere", cite: MEKTEK_CITE, credit: CREDIT, availability: [{ from: 3050 }],
};
const HALF = "The magazine lets a 'Mech carry its ammunition by the half ton. (fan-made)";

export const MEKTEK_GEAR: EquipmentGroup[] = [
  {
    defaults: { ...base, kind: "weapon" },
    items: [
      { id: "mektek-gauss-gun-is", name: "Gauss Gun (MekTek)", type: "DB", heat: 3, damage: "6", range: [0, 5, 11, 15], directFire: true, tons: 4, slots: 2, printedNote: "A light magnetic gun of the magazine's own, older than the official Gauss rifle and much smaller. (fan-made)" },
      { id: "mektek-disruptor-is", name: "Disruptor (MekTek)", type: "DE", heat: 5, damage: "6", range: [0, 4, 8, 12], directFire: true, tons: 2.5, slots: 2, printedNote: "A laser that does most of its harm by the sound waves it carries. (fan-made)" },
      { id: "mektek-large-afs-is", name: "Large Auto-Flechette Shotgun (MekTek)", type: "DB, AI", heat: 0, damage: "9", range: [0, 2, 4, 6], directFire: true, tons: 2, slots: 1, printedNote: "An automatic shotgun made to fight infantry, but it hurts a 'Mech at close range too. The magazine gives no other damage against infantry. (fan-made)" },
      { id: "mektek-grenade-launcher-is", name: "Grenade Launcher (MekTek)", type: "DB, S", heat: 0, damage: "2", range: [0, 1, 2, 3], directFire: true, tons: 0.5, slots: 1, printedNote: "In place of the damage it can fire smoke, which covers one hex for 3 turns, or inferno rounds, which can go off in a 'Mech that runs too hot. (fan-made)" },
    ],
  },
  {
    defaults: { ...base, kind: "ammunition", tons: 1, slots: 1 },
    items: [
      { id: "ammo-mektek-gauss-gun-is", name: "Gauss Gun (MekTek) Ammo", shotsPerTon: 50, reloadCostPerTon: 4_500, printedNote: "Solid steel shells. (fan-made)" },
      { id: "ammo-mektek-large-afs-is", name: "Large Auto-Flechette Shotgun (MekTek) Ammo", shotsPerTon: 26, reloadCostPerTon: 10_000, printedNote: HALF },
      { id: "ammo-mektek-large-afs-half-is", name: "Large Auto-Flechette Shotgun (MekTek) Ammo (Half Ton)", shots: 13, tons: 0.5, reloadCostPerTon: 10_000, printedNote: HALF },
      { id: "ammo-mektek-grenade-launcher-is", name: "Grenade Launcher (MekTek) Ammo", shotsPerTon: 40, reloadCostPerTon: 1_000, printedNote: HALF },
      { id: "ammo-mektek-grenade-launcher-half-is", name: "Grenade Launcher (MekTek) Ammo (Half Ton)", shots: 20, tons: 0.5, reloadCostPerTon: 1_000, printedNote: HALF },
    ],
  },
];
