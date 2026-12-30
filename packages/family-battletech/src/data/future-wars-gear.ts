// Weapons of the fan magazine Future Wars, issues 3 (the Penetrator), 7 to 9 (New Technology) and 25 (the Kin). The figures are the magazine's and the wording is ours. It printed no Battle Value or
// Alpha Strike figures, and few prices: the rest is the Salvage Rights Archive Team's, by the method of docs/solaris7-weapons-figures.md.
//
// Battle Value: base x damage / base damage x long range / base long range. Gatling Laser: SRM 6. Sonic Guns, the Penetrator and the big missiles' direct damage: Clan Gauss
// rifle and Arrow IV, a fifth of it for what fires once. Medium Plasma Cannon: Clan ER Large Laser; small: Clan ER Medium Laser.
// Rapid Fire Autocannons: two of the plain autocannon. Penetrator Launcher: as the Kin's Penetrator, without the fifth. Hell Borer: Gauss rifle, at half for firing every other
// turn and at 0.46 for its +3 to hit. Long Range Flamer: Plasma Rifle at 7 damage, at 0.69 for its to-hit penalties. Vibra Swords: 1.7 for each point of damage, as the vibroblades.
// Damage that is rolled or falls off with the range stands here as its mean at short, medium and long range; the note has the roll.
// Not here: the Kin's Clippers, Saw and Glove, which weigh quarters of a ton, and their anti-missile system that covers its neighbors.
import type { Cite } from "./chassis";
import type { EquipmentGroup } from "../rules/catalog";

export const FUTURE_WARS = "Future Wars";
export const FUTURE_WARS_8_CITE: Cite = { book: "Future Wars 8: New Technology", page: 1 };
export const FUTURE_WARS_25_CITE: Cite = { book: "Future Wars 25: the Kin", page: 21 };
export const FUTURE_WARS_3_CITE: Cite = { book: "Future Wars 3: The Penetrator", page: 5 };
export const FUTURE_WARS_7_CITE: Cite = { book: "Future Wars 7: New Technology", page: 10 };
export const FUTURE_WARS_9_CITE: Cite = { book: "Future Wars 9: New Technology", page: 27 };
const ISSUE_OF: readonly (readonly [stem: string, issue: string])[] = [["penetrator-launcher", "03"], ["hell-borer", "07"], ["vibra-sword", "07"], ["gatling-laser", "08"], ["rapid-fire-ac", "09"], ["long-range-flamer", "09"]];
export const futureWarsGearPage = (id: string): string =>
  `https://www.sarna.net/files/info/media/magazines/future_wars_${ISSUE_OF.find(([stem]) => id.replace(/^ammo-/, "").startsWith(stem))?.[1] ?? "25"}.pdf`;

const OURS = "The Battle Value and the Alpha Strike figures are the Salvage Rights Archive Team's";
const GATLING_CREDIT = `K. S.'s, from issue 8 of the fan magazine Future Wars. It prints no heat: it says only that the heat is cut by over 75 percent of six medium lasers' 18, so the 4 here is ours. ${OURS}, and so is the year.`;
const KIN_CREDIT = `From issue 25 of the fan magazine Future Wars, where the Kin, a people of its own, carry it. ${OURS}, and so are the price and the year.`;
const by3 = `H. B.'s, from issue 3 of the fan magazine Future Wars. ${OURS}, and so are the launcher's price and the year.`;
const by79 = (issue: 7 | 9): string => `K. S.'s, from issue ${String(issue)} of the fan magazine Future Wars. ${OURS}, and so is the year.`;
const ONCE = "The magazine lists no ammunition for it, so it fires once here.";

/** Weapon and a ton of its rounds; under the old system a ton is the weapon's / 8.9. */
export const FUTURE_WARS_FED_BV: Readonly<Record<3 | 7 | 9, Readonly<Record<string, readonly [bv: number, ammoBv?: number]>>>> = {
  3: { "penetrator-launcher-is": [122, 15] },
  7: { "hell-borer-is": [428, 54], "vibra-sword-long-is": [43], "vibra-sword-short-is": [26] },
  9: { "rapid-fire-ac-2-is": [65, 8], "rapid-fire-ac-5-is": [117, 15], "rapid-fire-ac-10-is": [197, 25], "rapid-fire-ac-20-is": [237, 30], "long-range-flamer-is": [81, 10] },
};
export const futureWarsAmmoBv1 = (bv: number): number => Math.round(bv / 8.9);
export const FUTURE_WARS_FED_PRICES: Readonly<Record<3 | 7 | 9, Readonly<Record<string, number>>>> = {
  3: { "penetrator-launcher": 80_000 },
  7: { "hell-borer": 600_000, "vibra-sword-long": 195_000, "vibra-sword-short": 105_000, "vibra-sword-coupling": 0 },
  9: { "rapid-fire-ac-2": 175_000, "rapid-fire-ac-5": 225_000, "rapid-fire-ac-10": 300_000, "rapid-fire-ac-20": 400_000, "long-range-flamer": 65_000 },
};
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
const RAPID = "It fires twice a turn, each shot with a roll of its own. The heat is for the turn, also when it fires once. Under the magazine's malfunction rules it rolls twice and takes the worse result. (fan-made)";
const VIBRA = "The sword rides in a sheath on the leg and needs a power coupling in the arm that swings it; without the coupling it is useless. +2 to hit for each destroyed arm actuator. In melee it can parry a hit on a Piloting roll at +3, and then does not attack that turn. Any hit on it while it vibrates destroys it.";
const RAPID_AC = [[2, 2, [4, 7, 14, 21], 11, 3, 45, 1_000], [5, 2, [3, 5, 10, 15], 13, 6, 20, 4_500], [10, 6, [0, 4, 8, 12], 17, 9, 10, 6_000], [20, 14, [0, 2, 4, 6], 19, 12, 5, 10_000]] as const;
const SONIC = "It fires in a straight line: a shot that misses goes on to the next target behind, until it hits. Woods block its line of sight, but a target in woods counts as one range farther. In water its ranges double. Infantry it hits, unless in battle armor, is stunned and out of the fight.";
const PLASMA = "It fires in a straight line, and its damage spreads from the place it hits to the next ones on the right.";
const BLAST = "It is aimed at a hex, at -2 to hit when fired directly; fired indirectly it needs a spotter, without the usual +1. Damage is in groups of 5; on a roll of 11 or 12 a unit in the target hex takes 40 points in one place first. It clears woods as the clearing rules have it.";

export const FUTURE_WARS_GEAR: EquipmentGroup[] = [
  {
    defaults: { ...base, techBase: "inner-sphere", cite: FUTURE_WARS_3_CITE, credit: by3, availability: [{ from: 3025 }] },
    items: [
      { id: "penetrator-launcher-is", name: "Penetrator Launcher", aliases: ["Penitrator"], type: "M, V", heat: 0, damage: "4/3/2", range: [8, 12, 24, 36], tons: 3, slots: 2, printedNote: "Damage to armor and to the structure behind it: 1D8 and 3 at short range, 1D6 and 2 at medium, 1D4 and 1 at long, half of 1D4 and 1 inside its minimum range. Every hit rolls for critical hits. No heat is printed. (fan-made)" },
    ],
  },
  {
    defaults: { ...base, kind: "ammunition", techBase: "inner-sphere", cite: FUTURE_WARS_3_CITE, credit: by3, availability: [{ from: 3025 }], tons: 1, slots: 1 },
    items: [{ id: "ammo-penetrator-launcher-is", name: "Penetrator Launcher Ammo", shotsPerTon: 2, reloadCostPerTon: 250_000, printedNote: "Its price is the magazine's own. (fan-made)" }],
  },
  {
    defaults: { ...base, techBase: "inner-sphere", cite: FUTURE_WARS_7_CITE, credit: by79(7), availability: [{ from: 3025 }] },
    items: [
      { id: "hell-borer-is", name: "Hell Borer", type: "DB", heat: 20, damage: "40", range: [10, 16, 32, 48], directFire: true, tons: 20, slots: 12, printedNote: "20 points where it hits, 1 on every other location, and the rest in groups of 5. +3 to hit. It fires every other turn and not at all at 5 hexes or less. The target makes two Piloting rolls, and a 'Mech that fires it makes one. A roll of 2 or 3 to hit breaks it. (fan-made)" },
      { id: "vibra-sword-long-is", name: "Vibra Sword (long)", type: "ME, V", heat: 3, damage: "25", tons: 5, slots: 2, locations: ["LL", "RL"], units: ["mech"], printedNote: `${VIBRA} The sheath takes the first 10 points of damage to its leg. (fan-made)` },
      { id: "vibra-sword-short-is", name: "Vibra Sword (short)", type: "ME, V", heat: 1, damage: "15", tons: 3, slots: 2, locations: ["LL", "RL"], units: ["mech"], printedNote: `${VIBRA} The sheath takes the first 7 points of damage to its leg. (fan-made)` },
    ],
  },
  {
    defaults: { ...base, kind: "other", techBase: "inner-sphere", cite: FUTURE_WARS_7_CITE, credit: by79(7), availability: [{ from: 3025 }], units: ["mech"] },
    items: [{ id: "vibra-sword-coupling-is", name: "Vibra Sword Power Coupling", tons: 2, slots: 1, locations: ["LA", "RA"], printedNote: "Powers a Vibra Sword held in this arm. Its price is in the sword's. (fan-made)" }],
  },
  {
    defaults: { ...base, kind: "ammunition", techBase: "inner-sphere", cite: FUTURE_WARS_7_CITE, credit: by79(7), availability: [{ from: 3025 }], tons: 1, slots: 1 },
    items: [{ id: "ammo-hell-borer-is", name: "Hell Borer Ammo", shotsPerTon: 2, reloadCostPerTon: 10_000, printedNote: "The magazine prints no price for its rounds; an Autocannon/20's is used. (fan-made)" }],
  },
  {
    defaults: { ...base, techBase: "inner-sphere", cite: FUTURE_WARS_9_CITE, credit: by79(9), availability: [{ from: 3025 }] },
    items: [
      ...RAPID_AC.map(([size, heat, range, tons, slots]) => ({ id: `rapid-fire-ac-${String(size)}-is`, name: `Rapid Fire Autocannon/${String(size)}`, aliases: [`Pom Pom Gun/${String(size)}`], type: "DB", heat, damage: String(size), range: [...range] as [number, number, number, number], directFire: true as const, tons, slots, printedNote: RAPID })),
      { id: "long-range-flamer-is", name: "Long Range Flamer", type: "DE, H", heat: 8, damage: "5", range: [0, 4, 8, 12], directFire: true, tons: 5, slots: 2, printedNote: "The target burns for three turns: 5 damage and 5 heat, then 2 and 5, then 5 heat. Hits add up, with 1 heat more for each further one, to 10 heat at most. +2 to hit at medium range and +3 at long, in place of the usual. A miss sets a hex by the target on fire: 1 to 3 in front, 4 left, 5 right, 6 behind. (fan-made)" },
    ],
  },
  {
    defaults: { ...base, kind: "ammunition", techBase: "inner-sphere", cite: FUTURE_WARS_9_CITE, credit: by79(9), availability: [{ from: 3025 }], tons: 1, slots: 1 },
    items: [
      ...RAPID_AC.map(([size, , , , , shots, price]) => ({ id: `ammo-rapid-fire-ac-${String(size)}-is`, name: `Rapid Fire Autocannon/${String(size)} Ammo`, shotsPerTon: shots, reloadCostPerTon: price, printedNote: "The plain autocannon's rounds, at their price. (fan-made)" })),
      { id: "ammo-long-range-flamer-is", name: "Long Range Flamer Ammo", shotsPerTon: 15, reloadCostPerTon: 1_000, printedNote: "A hit on it does 2 damage and 3 heat for each round left. The magazine prints no price for it; a vehicle flamer's is used. (fan-made)" },
    ],
  },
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
