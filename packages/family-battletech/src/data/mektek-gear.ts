// Weapons of the fan magazine MekTek, issue 1 (1988), its New Weapons Table, all of it. The 'Mechs of issue 2 carry four of them (data/small-magazines.ts). The figures are the magazine's and the
// wording is ours. It printed no Battle Value, price or Alpha Strike figures: those are the Salvage Rights Archive Team's, by the method of docs/solaris7-weapons-figures.md.
//
// Battle Value: base x damage / base damage x long range / base long range. Gauss Gun: AC/5. Disruptor: Medium Laser. Large AFS: AC/20. Grenade Launcher: Machine Gun. Fusion Cannon: PPC. Small AFS: AC/20.
// Medium Range Missiles: LRM 5, by the missiles that hit on average (the 8 is two rolls on the 4 column, as printed). Heavy Missiles: Thunderbolt 5, times the missiles of the rack.
//
// Two readings are ours. "3/6" and "3/9" under Short are a minimum range of 3 and a short range of 6 or 9. A heavy missile's heat and damage are for one missile, since
// the article fires each by itself; the heat here is that of the whole rack, which comes to 4 for all three, and a ton then holds two loads of each.
import type { Cite } from "./chassis";
import type { EquipmentGroup } from "../rules/catalog";

export const MEKTEK = "Ashley of Paint it Pink";
export const MEKTEK_CITE: Cite = { book: "MekTek 1: New Weapons Table", page: 17 };
/** What Ashley writes on their own blog about each issue, 1 to 4. We link these and not the copies of the magazine at Sarna, which went up without Ashley's knowledge or permission. */
export const MEKTEK_POSTS = ["02/mektek-battletech-fanzine-1", "02/mektek-issue-2", "03/mektek-3-letters-of-comment-explode", "04/mektek-4-final-issue"].map((post) => `https://panther6actual.blogspot.com/2026/${post}.html`);
export const MEKTEK_GEAR_PAGE = MEKTEK_POSTS[0] ?? "";
const CREDIT = "Ashley of Paint it Pink's, from issue 1 of their fan magazine MekTek (1988). The Battle Value, the price, the Alpha Strike figures and the year are the Salvage Rights Archive Team's.";

/** [Battle Value, that of a ton of its ammunition] */
export const MEKTEK_BV: Readonly<Record<string, readonly [bv: number, ammo?: number]>> = {
  "mektek-gauss-gun-is": [70, 9], "mektek-disruptor-is": [74], "mektek-large-afs-is": [53, 7], "mektek-grenade-launcher-is": [5, 1],
  "mektek-fusion-cannon-is": [176], "mektek-small-afs-is": [18, 2], "mektek-mrm-4-is": [27, 3], "mektek-mrm-6-is": [41, 5], "mektek-mrm-8-is": [54, 7],
  "mektek-heavy-missile-4-is": [179, 22], "mektek-heavy-missile-2-is": [179, 22], "mektek-heavy-missile-1-is": [134, 17],
};
export const MEKTEK_PRICES: Readonly<Record<string, number>> = {
  "mektek-gauss-gun": 150_000, "mektek-disruptor": 48_000, "mektek-large-afs": 135_000, "mektek-grenade-launcher": 5_000,
  "mektek-fusion-cannon": 200_000, "mektek-small-afs": 90_000, "mektek-mrm-4": 20_000, "mektek-mrm-6": 30_000, "mektek-mrm-8": 40_000,
  "mektek-heavy-missile-4": 120_000, "mektek-heavy-missile-2": 120_000, "mektek-heavy-missile-1": 90_000,
};

const base: EquipmentGroup["defaults"] = {
  rulesLevel: "fan-made", checked: "page", yearsInferred: true, units: ["mech", "industrialmech", "vehicle"], techBase: "inner-sphere", cite: MEKTEK_CITE, credit: CREDIT, availability: [{ from: 3050 }],
};
const HALF = "The magazine lets a 'Mech carry its ammunition by the half ton. (fan-made)";
const SMOKE = "In place of the damage it can carry smoke, which covers one hex for 3 turns, or inferno rounds.";
const UNLOADED = "The magazine also lets a launcher go without ammunition: it is then loaded and fires once. (fan-made)";

export const MEKTEK_GEAR: EquipmentGroup[] = [
  {
    defaults: { ...base, kind: "weapon" },
    items: [
      { id: "mektek-gauss-gun-is", name: "Gauss Gun (MekTek)", type: "DB", heat: 3, damage: "6", range: [0, 5, 11, 15], directFire: true, tons: 4, slots: 2, printedNote: "A light magnetic gun of the magazine's own, older than the official Gauss rifle and much smaller. (fan-made)" },
      { id: "mektek-disruptor-is", name: "Disruptor (MekTek)", type: "DE", heat: 5, damage: "6", range: [0, 4, 8, 12], directFire: true, tons: 2.5, slots: 2, printedNote: "A laser that does most of its harm by the sound waves it carries. (fan-made)" },
      { id: "mektek-large-afs-is", name: "Large Auto-Flechette Shotgun (MekTek)", type: "DB, AI", heat: 0, damage: "9", range: [0, 2, 4, 6], directFire: true, tons: 2, slots: 1, printedNote: "An automatic shotgun made to fight infantry, but it hurts a 'Mech at close range too. The magazine gives no other damage against infantry. (fan-made)" },
      { id: "mektek-grenade-launcher-is", name: "Grenade Launcher (MekTek)", type: "DB, S", heat: 0, damage: "2", range: [0, 1, 2, 3], directFire: true, tons: 0.5, slots: 1, printedNote: "In place of the damage it can fire smoke, which covers one hex for 3 turns, or inferno rounds, which can go off in a 'Mech that runs too hot. (fan-made)" },
      { id: "mektek-fusion-cannon-is", name: "Fusion Cannon (MekTek)", type: "DE", heat: 5, damage: "10", range: [3, 6, 12, 18], directFire: true, tons: 9, slots: 4, printedNote: "A plasma gun fed by the 'Mech's reactor. Firing it carries off some of the heat, so it runs cooler than a PPC. (fan-made)" },
      { id: "mektek-small-afs-is", name: "Small Auto-Flechette Shotgun (MekTek)", type: "DB, AI", heat: 0, damage: "6", range: [0, 1, 2, 3], directFire: true, tons: 1, slots: 1, printedNote: "The smaller of the magazine's two automatic shotguns, made to fight infantry. The magazine gives no other damage against infantry. (fan-made)" },
      { id: "mektek-mrm-4-is", name: "Medium Range Missile 4 (MekTek)", type: "M, C", heat: 3, damage: "1/Msl", range: [0, 5, 10, 15], tons: 1.5, slots: 1, printedNote: `A rack between the SRM and the LRM, older than the official MRMs. ${UNLOADED}` },
      { id: "mektek-mrm-6-is", name: "Medium Range Missile 6 (MekTek)", type: "M, C", heat: 3, damage: "1/Msl", range: [0, 5, 10, 15], tons: 2.5, slots: 2, printedNote: `A rack between the SRM and the LRM, older than the official MRMs. ${UNLOADED}` },
      { id: "mektek-mrm-8-is", name: "Medium Range Missile 8 (MekTek)", type: "M, C", heat: 3, damage: "1/Msl", range: [0, 5, 10, 15], tons: 3.5, slots: 2, printedNote: `A rack between the SRM and the LRM, older than the official MRMs. Roll on the 4 column and double the result. ${UNLOADED}` },
      { id: "mektek-heavy-missile-4-is", name: "Heavy Missile 4 (MekTek)", type: "M, S", heat: 4, damage: "3/Msl", range: [3, 9, 15, 21], tons: 1, slots: 1, printedNote: `Each missile is fired as a weapon of its own with its own roll to hit, so there is no roll for how many hit. Each missile makes 1 heat, so all four make 4. ${SMOKE} ${UNLOADED}` },
      { id: "mektek-heavy-missile-2-is", name: "Heavy Missile 2 (MekTek)", type: "M, S", heat: 4, damage: "6/Msl", range: [3, 9, 15, 21], tons: 1, slots: 2, printedNote: `Each missile is fired as a weapon of its own with its own roll to hit, so there is no roll for how many hit. Each missile makes 2 heat, so both make 4. ${SMOKE} ${UNLOADED}` },
      { id: "mektek-heavy-missile-1-is", name: "Heavy Missile 1 (MekTek)", type: "M, S", heat: 4, damage: "9", range: [3, 9, 15, 21], tons: 2, slots: 2, printedNote: `It hits as one weapon, with no roll for how many hit. ${SMOKE} ${UNLOADED}` },
    ],
  },
  {
    defaults: { ...base, kind: "ammunition", tons: 1, slots: 1 },
    items: [
      { id: "ammo-mektek-gauss-gun-is", name: "Gauss Gun (MekTek) Ammo", shotsPerTon: 50, reloadCostPerTon: 4_500, printedNote: "Solid steel shells. (fan-made)" },
      { id: "ammo-mektek-gauss-gun-half-is", name: "Gauss Gun (MekTek) Ammo (Half Ton)", shots: 25, tons: 0.5, reloadCostPerTon: 4_500, printedNote: HALF },
      { id: "ammo-mektek-large-afs-is", name: "Large Auto-Flechette Shotgun (MekTek) Ammo", shotsPerTon: 26, reloadCostPerTon: 10_000, printedNote: HALF },
      { id: "ammo-mektek-large-afs-half-is", name: "Large Auto-Flechette Shotgun (MekTek) Ammo (Half Ton)", shots: 13, tons: 0.5, reloadCostPerTon: 10_000, printedNote: HALF },
      { id: "ammo-mektek-grenade-launcher-is", name: "Grenade Launcher (MekTek) Ammo", shotsPerTon: 40, reloadCostPerTon: 1_000, printedNote: HALF },
      { id: "ammo-mektek-grenade-launcher-half-is", name: "Grenade Launcher (MekTek) Ammo (Half Ton)", shots: 20, tons: 0.5, reloadCostPerTon: 1_000, printedNote: HALF },
      { id: "ammo-mektek-small-afs-is", name: "Small Auto-Flechette Shotgun (MekTek) Ammo", shotsPerTon: 50, reloadCostPerTon: 10_000, printedNote: HALF },
      { id: "ammo-mektek-small-afs-half-is", name: "Small Auto-Flechette Shotgun (MekTek) Ammo (Half Ton)", shots: 25, tons: 0.5, reloadCostPerTon: 10_000, printedNote: HALF },
      { id: "ammo-mektek-mrm-4-is", name: "Medium Range Missile 4 (MekTek) Ammo", shotsPerTon: 30, reloadCostPerTon: 5_000, printedNote: HALF },
      { id: "ammo-mektek-mrm-4-half-is", name: "Medium Range Missile 4 (MekTek) Ammo (Half Ton)", shots: 15, tons: 0.5, reloadCostPerTon: 5_000, printedNote: HALF },
      { id: "ammo-mektek-mrm-6-is", name: "Medium Range Missile 6 (MekTek) Ammo", shotsPerTon: 20, reloadCostPerTon: 5_000, printedNote: HALF },
      { id: "ammo-mektek-mrm-6-half-is", name: "Medium Range Missile 6 (MekTek) Ammo (Half Ton)", shots: 10, tons: 0.5, reloadCostPerTon: 5_000, printedNote: HALF },
      { id: "ammo-mektek-mrm-8-is", name: "Medium Range Missile 8 (MekTek) Ammo", shotsPerTon: 15, reloadCostPerTon: 5_000, printedNote: HALF },
      { id: "ammo-mektek-mrm-8-half-is", name: "Medium Range Missile 8 (MekTek) Ammo (Half Ton)", shots: 7, tons: 0.5, reloadCostPerTon: 5_000, printedNote: HALF },
      { id: "ammo-mektek-heavy-missile-4-is", name: "Heavy Missile 4 (MekTek) Ammo", shotsPerTon: 8, reloadCostPerTon: 50_000, printedNote: HALF },
      { id: "ammo-mektek-heavy-missile-4-half-is", name: "Heavy Missile 4 (MekTek) Ammo (Half Ton)", shots: 4, tons: 0.5, reloadCostPerTon: 50_000, printedNote: HALF },
      { id: "ammo-mektek-heavy-missile-2-is", name: "Heavy Missile 2 (MekTek) Ammo", shotsPerTon: 4, reloadCostPerTon: 50_000, printedNote: HALF },
      { id: "ammo-mektek-heavy-missile-2-half-is", name: "Heavy Missile 2 (MekTek) Ammo (Half Ton)", shots: 2, tons: 0.5, reloadCostPerTon: 50_000, printedNote: HALF },
      { id: "ammo-mektek-heavy-missile-1-is", name: "Heavy Missile 1 (MekTek) Ammo", shotsPerTon: 2, reloadCostPerTon: 50_000, printedNote: HALF },
      { id: "ammo-mektek-heavy-missile-1-half-is", name: "Heavy Missile 1 (MekTek) Ammo (Half Ton)", shots: 1, tons: 0.5, reloadCostPerTon: 50_000, printedNote: HALF },
    ],
  },
];
