// Weapons of the fan magazine Future Wars, issues 8 (New Technology) and 25 (the Kin). The figures are the magazine's and the wording is ours. It printed no Battle Value or
// Alpha Strike figures, and a price for the Gatling Laser only: the rest is the Salvage Rights Archive Team's, by the method of docs/solaris7-weapons-figures.md.
//
// Battle Value: base x damage / base damage x long range / base long range. Gatling Laser: SRM 6. Sonic Guns, the Penetrator and the big missiles' direct damage: Clan Gauss
// rifle and Arrow IV, a fifth of it for what fires once. Medium Plasma Cannon: Clan ER Large Laser; small: Clan ER Medium Laser.
// Damage that is rolled or falls off with the range stands here as its mean at short, medium and long range; the note has the roll.
// Not here: the Kin's Clippers, Saw and Glove, which weigh quarters of a ton, and their anti-missile system that covers its neighbors.
import type { Cite } from "./chassis";
import type { EquipmentGroup } from "../rules/catalog";

export const FUTURE_WARS = "Future Wars";
export const FUTURE_WARS_8_CITE: Cite = { book: "Future Wars 8: New Technology", page: 1 };
export const FUTURE_WARS_25_CITE: Cite = { book: "Future Wars 25: the Kin", page: 21 };
export const futureWarsGearPage = (id: string): string => `https://www.sarna.net/files/info/media/magazines/future_wars_${id === "gatling-laser-is" ? "08" : "25"}.pdf`;

const OURS = "The Battle Value and the Alpha Strike figures are the Salvage Rights Archive Team's";
const GATLING_CREDIT = `K. S.'s, from issue 8 of the fan magazine Future Wars. It prints no heat: it says only that the heat is cut by over 75 percent of six medium lasers' 18, so the 4 here is ours. ${OURS}, and so is the year.`;
const KIN_CREDIT = `From issue 25 of the fan magazine Future Wars, where the Kin, a people of its own, carry it. ${OURS}, and so are the price and the year.`;
const ONCE = "The magazine lists no ammunition for it, so it fires once here.";

export const FUTURE_WARS_BV_8: Readonly<Record<string, number>> = { "gatling-laser-is": 39 };
export const FUTURE_WARS_BV_25: Readonly<Record<string, number>> = {
  "kin-sonic-gun-medium-clan": 204, "kin-sonic-gun-small-clan": 60, "kin-plasma-cannon-medium-clan": 175, "kin-plasma-cannon-small-clan": 51,
  "kin-missile-m-15-clan": 36, "kin-missile-m-40-clan": 96, "kin-penetrator-missile-clan": 24,
};
export const FUTURE_WARS_PRICES_8: Readonly<Record<string, number>> = { "gatling-laser": 50_000 };
export const FUTURE_WARS_PRICES_25: Readonly<Record<string, number>> = {
  "kin-sonic-gun-medium": 140_000, "kin-sonic-gun-small": 82_000, "kin-plasma-cannon-medium": 176_000, "kin-plasma-cannon-small": 57_000,
  "kin-missile-m-15": 68_000, "kin-missile-m-40": 180_000, "kin-penetrator-missile": 14_000,
};

const base: EquipmentGroup["defaults"] = { kind: "weapon", rulesLevel: "fan-made", checked: "text", yearsInferred: true, units: ["mech", "industrialmech", "vehicle"] };
const SONIC = "It fires in a straight line: a shot that misses goes on to the next target behind, until it hits. Woods block its line of sight, but a target in woods counts as one range farther. In water its ranges double. Infantry it hits, unless in battle armor, is stunned and out of the fight.";
const PLASMA = "It fires in a straight line, and its damage spreads from the place it hits to the next ones on the right.";
const BLAST = "It is aimed at a hex, at -2 to hit when fired directly; fired indirectly it needs a spotter, without the usual +1. Damage is in groups of 5; on a roll of 11 or 12 a unit in the target hex takes 40 points in one place first. It clears woods as the clearing rules have it.";

export const FUTURE_WARS_GEAR: EquipmentGroup[] = [
  {
    defaults: { ...base, techBase: "inner-sphere", cite: FUTURE_WARS_8_CITE, credit: GATLING_CREDIT, availability: [{ from: 3025 }] },
    items: [
      { id: "gatling-laser-is", name: "Gatling Laser", type: "DE", heat: 4, damage: "2/Msl", range: [0, 2, 4, 6], directFire: true, tons: 4, slots: 2, printedNote: "Six small beams: a hit rolls on the SRM 6 column for how many strike, 2 points each, and each has its own location. (fan-made)" },
    ],
  },
  {
    defaults: { ...base, techBase: "clan", cite: FUTURE_WARS_25_CITE, credit: KIN_CREDIT, availability: [{ from: 3055 }] },
    items: [
      { id: "kin-sonic-gun-medium-clan", name: "Medium Sonic Gun (Kin)", type: "DE, V", heat: 4, damage: "10/7/3", range: [0, 10, 20, 30], directFire: true, tons: 12, slots: 6, printedNote: `Damage 3D6 at short range with a critical hit for certain, 2D6 at medium with a roll for critical hits, 1D6 at long with one critical hit on an 11 or 12. ${SONIC} (fan-made)` },
      { id: "kin-sonic-gun-small-clan", name: "Small Sonic Gun (Kin)", type: "DE, V", heat: 2, damage: "7/3/2", range: [0, 5, 10, 15], directFire: true, tons: 7, slots: 3, printedNote: `Damage 2D6 at short range with a roll for critical hits, 1D6 at medium with one critical hit on an 11 or 12, half of 1D6 at long. ${SONIC} (fan-made)` },
      { id: "kin-plasma-cannon-medium-clan", name: "Medium Plasma Cannon (Kin)", type: "DE, V", heat: 8, damage: "10/10/7", range: [0, 5, 11, 20], directFire: true, tons: 5, slots: 5, printedNote: `At 1 to 4 hexes 5 points on each of two locations, at 5 to 8 hexes 4 on each of three, at 9 to 12 hexes 3 on each of three, then 2 on each of four and at last 1 on each of five; where those last two start, at 13 and 17 hexes, is ours. ${PLASMA} (fan-made)` },
      { id: "kin-plasma-cannon-small-clan", name: "Small Plasma Cannon (Kin)", type: "DE, V", heat: 4, damage: "6/6/4", range: [0, 3, 6, 10], directFire: true, tons: 3, slots: 4, printedNote: `At 1 to 3 hexes 3 points on each of two locations, at 4 to 6 hexes 2 on each of three, at 7 to 9 hexes 1 on each of four, at 10 hexes 1 on each of five. ${PLASMA} (fan-made)` },
      { id: "kin-missile-m-15-clan", name: "M-15 Missile (Kin)", type: "M, AE, OS", heat: 1, damage: "15", range: [3, 16, 30, 46], tons: 3, slots: 2, printedNote: `15 points in the target hex, 10 one hex away and 5 two hexes away. ${BLAST} A miss scatters half of 1D6 hexes at short range, 1D6 at medium and 2D6 less 2 at long. ${ONCE} (fan-made)` },
      { id: "kin-missile-m-40-clan", name: "M-40 Missile (Kin)", type: "M, AE, OS", heat: 3, damage: "40", range: [7, 16, 24, 36], tons: 6, slots: 4, printedNote: `40 points in the target hex, then 20, 10 and 5 for each hex farther. ${BLAST} It also lowers the ground by a level. A miss scatters a third of 1D6 hexes at short range, half of it at medium and 1D6 at long. ${ONCE} (fan-made)` },
      { id: "kin-penetrator-missile-clan", name: "Penetrator Missile (Kin)", type: "M, OS, V", heat: 0, damage: "4/3/2", range: [7, 16, 24, 36], tons: 0.75, slots: 1, units: ["vehicle"], printedNote: `Damage to armor and to the structure behind it: 1D8 and 3 at short range, 1D6 and 2 at medium, 1D4 and 1 at long, half of 2D4 and 1 inside its minimum range. Every hit rolls for critical hits. No heat is printed. ${ONCE} (fan-made)` },
    ],
  },
];
