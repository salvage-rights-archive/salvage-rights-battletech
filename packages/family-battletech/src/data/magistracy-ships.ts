// The WarShips and the space station of Magistracy Monthly, under the current rules (data/magistracy-mechs.ts has its 'Mechs). Its tables give the weapons of each arc, the ammunition of the whole ship and the crew,
// not the quarters: ours are those that fill the weight. Its counts of heat sinks are the whole ship's, the free ones included.
import { DEFAULT_AERO_EDITION } from "./aero";
import type { LiveShip } from "./live-ships";
import { MAGISTRACY, magistracyMaker, magistracyPage } from "./magistracy-mechs";

type Item = LiveShip["arms"][number][1];
const from = (issue: number) => ({ from: { site: MAGISTRACY, page: magistracyPage(issue), by: magistracyMaker(issue) }, edition: DEFAULT_AERO_EDITION, weaponBays: true }) as const;
const armor = (type: string, tons: number, nose: number, fore: number, rear: number, aft: number) => ({ type, tons, points: { NO: nose, FL: fore, FR: fore, AL: rear, AR: rear, AF: aft } });
const FERRO = "improved-ferro-aluminum";
const LAMELLOR = "lamellor-ferro-carbide";
/** So many bays of one kind, each with a door. */
const bays = (count: number, kind: string, capacity: number) => Array.from({ length: count }, () => ({ kind, capacity, doors: 1 }));
const LASER = "nl-35-is";
const ER_LARGE: Item = ["er-large-laser-is", 6];
const LRMS: readonly Item[] = [["lrm-20-is", 10], ["ammo-lrm-20-is", 1, 50]];
const LIGHT: readonly Item[] = [["er-ppc-is", 12], ["medium-pulse-laser-is", 10]];
const barracudas = (count: number): Item[] => [["barracuda-is", count], ["ammo-barracuda-is", 1, count * 750]];
/** The same weapons in each of its eight arcs. */
const BLESSED: readonly Item[] = [
  ["heavy-n-gauss-is", 2], ["nac-40-is", 1], ["nac-20-is", 1], ["heavy-n-ppc-is", 2], ["nl-55-is", 3], ["nl-45-is", 3], [LASER, 3], ["killer-whale-is", 6], ["barracuda-is", 6], ["white-shark-is", 6],
  ["cruise-missile-120-is", 3], ["arrow-iv-is", 4], ["ams-is", 5], ["mml-9-is", 6], ["er-large-laser-is", 20], ["er-ppc-is", 10],
  ["ammo-heavy-n-gauss-is", 1, 20], ["ammo-nac-40-is", 1, 72], ["ammo-nac-20-is", 1, 24], ["ammo-killer-whale-is", 1, 6000], ["ammo-barracuda-is", 1, 3600], ["ammo-white-shark-is", 1, 4800],
  ["ammo-cruise-missile-120-is", 1, 3600], ["ammo-arrow-iv-is", 1, 24], ["ammo-ams-is", 1, 15], ["ammo-mml-9-srm-is", 1, 6], ["ammo-mml-9-lrm-is", 1, 6],
];
/** And in each of the station's six. */
const BABYLON: readonly Item[] = [
  ["heavy-n-gauss-is", 2], ["light-n-gauss-is", 4], ["heavy-n-ppc-is", 4], ["nl-55-is", 12], ["nl-45-is", 12], [LASER, 12], ["large-pulse-laser-is", 20], ["heavy-ppc-is", 20], ["laser-anti-missile-system-is", 20],
  ["ammo-heavy-n-gauss-is", 1, 100], ["ammo-light-n-gauss-is", 1, 80],
];
const TO_THE_TON = "The quarters are ours: with them its parts weigh what they should to the ton.";

export const MAGISTRACY_SHIPS: readonly LiveShip[] = [
  {
    id: "magistracy-21-vincent-emma-centrella", chassis: "Vincent", model: "Emma Centrella", ...from(21), techBase: "mixed", year: 3147, tons: 420000, safe: 4, si: 40, fuelTons: 2000,
    armor: armor(LAMELLOR, 335, 63, 52, 46, 30), heatSinks: { type: "double", count: 7 }, crew: 179,
    systems: { "lithium-fusion-battery": 1, "grav-deck-small": 1 }, quarters: { "first-class": 28, "second-class": 104, steerage: 47 },
    bays: [{ kind: "fighter", capacity: 10, doors: 2 }, { kind: "mech", capacity: 12, doors: 2 }, { kind: "cargo", capacity: 91978, doors: 1 }],
    arms: [
      ["NO", ["white-shark-clan", 2], ["medium-n-ppc-clan", 1], ["ammo-white-shark-clan", 1, 800], ["escape-pod-aerospace-is", 8]],
      ["FL FR", ["nl-55-clan", 1]],
      ["LB RB", ["nl-55-clan", 1], ["piranha-clan", 1], ["ammo-piranha-clan", 1, 100]],
      ["AL AR", ["piranha-clan", 1], ["ammo-piranha-clan", 1, 100]],
    ],
    printedBv: 15762, bv: 15969, remark: TO_THE_TON,
  },
  {
    id: "magistracy-30-blessed-word", chassis: "Blessed Word", model: "Dreadnought", ...from(30), year: 3071, tons: 2500000, safe: 3, si: 90, fuelTons: 5000,
    armor: armor(LAMELLOR, 4500, 999, 819, 729, 459), heatSinks: { type: "double", count: 7 }, crew: 943,
    systems: { "lithium-fusion-battery": 1, "grav-deck-medium": 1, "docking-hardpoint": 35 }, quarters: { "first-class": 150, "second-class": 920 },
    bays: [...bays(9, "fighter", 4), ...bays(1, "cargo", 31781)],
    arms: [["NO FL FR LB RB AL AR AF", ...BLESSED], ["NO", ["mobile-hpg-is", 1], ["lifeboat-aerospace-is", 195]]],
    printedBv: 408650, bv: 408650, remark: "The quarters are ours; 910 tons are left over.",
  },
  {
    id: "magistracy-32-chengsao", chassis: "Chengsao", model: "Destroyer", ...from(32), year: 3100, tons: 350000, safe: 4, si: 60, fuelTons: 500,
    armor: armor(FERRO, 420, 61, 52, 46, 31), heatSinks: { type: "double", count: 296 }, crew: 182, systems: {}, quarters: { "first-class": 31, "second-class": 177 },
    bays: [...bays(2, "fighter", 4), ...bays(1, "small-craft", 2), ...bays(1, "cargo", 16009.5)],
    arms: [
      ["NO", ["heavy-n-gauss-is", 2], ["ammo-heavy-n-gauss-is", 1, 50], ["lifeboat-aerospace-is", 35]],
      ["NO FL FR AL AR AF", ...barracudas(1), [LASER, 1]],
      ["LB RB", ...barracudas(2), ["nac-30-is", 2], ["ammo-nac-30-is", 1, 40], ["nac-30-is", 2], ["ammo-nac-30-is", 1, 40], [LASER, 3]],
      ["NO FL FR LB RB AL AR AF", ...LIGHT],
      ["AL AR AF", ["er-small-laser-is", 10]],
    ],
    printedBv: 116197, bv: 102699, remark: TO_THE_TON,
  },
  {
    id: "magistracy-39-brutus", chassis: "Brutus", model: "Raider", ...from(39), year: 3121, tons: 100000, safe: 4, si: 100, fuelTons: 1000,
    armor: armor(FERRO, 200, 54, 46, 42, 30), heatSinks: { type: "double", count: 0 }, crew: 96, systems: {}, quarters: { "first-class": 16, "second-class": 80 },
    bays: [...bays(2, "fighter", 1), ...bays(1, "cargo", 218)],
    arms: [
      ["NO", ["cruise-missile-50-is", 1], ["ammo-cruise-missile-50-is", 1, 500], ["nl-45-is", 2]],
      ["FL FR", ["nac-10-is", 1], ["ammo-nac-10-is", 1, 6], ER_LARGE, ...LRMS],
      ["LB RB", ["light-n-ppc-is", 3], ER_LARGE, ...LRMS],
      ["AL AR", [LASER, 1], ER_LARGE, ...LRMS],
      ["AF", [LASER, 1], ["heavy-ppc-is", 6]],
    ],
    printedBv: 34510, bv: 29783, remark: TO_THE_TON,
  },
  {
    id: "magistracy-41-babylon", chassis: "Babylon", model: "Space Station", ...from(41), unitType: "space-station", year: 3160, tons: 2500000, safe: 0, si: 1, fuelTons: 50000,
    armor: armor("ferro-carbide", 8392.5, 1477, 1209, 1074, 671), heatSinks: { type: "double", count: 12711 }, crew: 916,
    systems: { "docking-hardpoint": 50, "grav-deck-small": 4 }, quarters: { "first-class": 150, "second-class": 100766, steerage: 330 },
    bays: [
      ...bays(8, "mech", 8), ...bays(2, "vehicle-heavy", 8), ...bays(2, "vehicle-light", 16), ...bays(2, "battle-armor-is", 10), ...bays(5, "fighter", 12), ...bays(6, "small-craft", 4),
      { kind: "cargo", capacity: 762074, doors: 4 },
    ],
    arms: [["NO FL FR AL AR AF", ...BABYLON], ["NO", ["escape-pod-aerospace-is", 17000]]],
    printedBv: 282055, bv: 282055,
    remark: "Its table repeats the weapons for two broadsides, which a space station does not have: its ammunition and its Battle Value count six arcs. Its article says 3060 and its table 3160; ours is the table's, since the Fronc Reaches, which helped to build it, are younger than 3060. Its liquid, refrigerated and insulated cargo is in the one cargo bay here, the size of its grav decks is our guess, and the quarters are ours; 11,840.5 tons are left over.",
  },
];
