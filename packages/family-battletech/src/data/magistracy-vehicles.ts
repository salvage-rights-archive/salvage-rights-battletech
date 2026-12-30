// The vehicles of Magistracy Monthly and of its Technical Readout 3160 (data/magistracy-mechs.ts has their 'Mechs).
import { MAGISTRACY, magistracyMaker, magistracyPage } from "./magistracy-mechs";
import type { LiveVehicleRow } from "./live-vehicles";

interface Options {
  /** The designer, where it is not the magazine's own. */
  readonly by?: string;
  readonly unused?: number;
  /** The Battle Value we count, where it is not the printed one. */
  readonly counts?: number;
  readonly note?: string;
}
/** By id: the Battle Value each has here. For the tests. */
export const MAGISTRACY_VEHICLE_VALUES: Record<string, number> = {};

function row(issue: number, chassis: string, model: string, tons: number, value: number, { by, unused, counts, note }: Options = {}): LiveVehicleRow {
  const id = `magistracy-${String(issue)}-${`${chassis} ${model}`.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  MAGISTRACY_VEHICLE_VALUES[id] = counts ?? value;
  const said = [
    issue === 3160 ? "It is in the magazine's Technical Readout 3160." : `It is in issue ${String(issue)}.`,
    ...(note === undefined ? [] : [note]),
    ...(unused === undefined ? [] : [`The parts its table lists leave ${unused === 0.5 ? "half a ton" : `${String(unused)} tons`} unused.`]),
    ...(counts === undefined ? [] : [`Its page prints a Battle Value of ${value.toLocaleString("en-US")}, and we count ${counts.toLocaleString("en-US")}.`]),
  ];
  return [id, chassis, model, tons, said.join(" "), magistracyPage(issue), by ?? magistracyMaker(issue), MAGISTRACY];
}

export const MAGISTRACY_VEHICLES: readonly LiveVehicleRow[] = [
  row(19, "Nighthawk Stealth Helicopter", "", 30, 679, { note: "The magazine loads its Light AC/5 with a ton of armor-piercing and one of precision rounds; ours are standard rounds." }),
  row(19, "Flanker", "FKR-0", 45, 782, { by: "Denby Cluff" }),
  row(19, "Universal Medium Tank", "Duette", 50, 646, { by: "The Most Merciful One" }),
  row(22, "Aesir Anti-Aircraft Vehicle", "RAC", 55, 1072, { unused: 0.5, counts: 998, note: "The magazine counts its armored motive system in its Battle Value." }),
  row(23, "Kato Tank", "", 60, 1023),
  row(23, "Kato Tank", "K2", 60, 785),
  row(23, "Kato Tank", "XL", 60, 1190),
  row(23, "Kato Tank", "LBX", 60, 1008),
  row(23, "Kato Tank", "Artemis", 60, 1181),
  row(23, "Kato Tank", "MML", 60, 1163),
  row(23, "Kato Tank", "RD", 60, 1537),
  row(24, "Beagle", "Jump Hover Scout", 15, 387, { counts: 365, note: "TechManual counts a vehicle's flanking speed alone, not its jump jets." }),
  row(24, "Interdictor VTOL", "", 20, 543),
  row(24, "Interdictor VTOL", "MML", 20, 647),
  row(26, "Clearview", "Fast Attack Craft", 30, 467),
  row(26, "Clearview", "Fast Attack Craft XL", 30, 749),
  row(26, "Clearview", "Stealth Attack Craft", 30, 711),
  row(27, "Eventide", "Urban Assault Vehicle", 80, 1658),
  row(27, "Eventide", "Field Assault Vehicle", 80, 2008),
  row(28, "Morning Glory Heavy Tank", "", 80, 993),
  row(28, "Morning Glory Heavy Tank", "UAC", 80, 964),
  row(28, "Morning Glory Heavy Tank", "Mk II", 80, 1330),
  row(28, "Morning Glory Heavy Tank", "Mk III", 80, 1181),
  row(28, "Morning Glory Heavy Tank", "Mk IV", 80, 1339),
  row(29, "Groove Weapons Carrier", "", 80, 1517),
  row(29, "Groove Weapons Carrier", "Thunderbolt", 80, 1256),
  row(29, "Groove Weapons Carrier", "ATM", 80, 2722),
  row(29, "Groove Weapons Carrier", "HAG", 80, 1858),
  row(29, "Groove Weapons Carrier", "SLRM", 80, 1913),
  row(31, "Canyon Truck", "Cargo", 40, 167),
  row(31, "Canyon Truck", "Combat", 40, 464),
  row(31, "Canyon Truck", "Combat LRM", 40, 580),
  row(31, "Canyon Truck", "Combat AC", 40, 431, { note: "Its table prints its engine where its year goes; the year is its article's." }),
  row(31, "Canyon Truck", "Combat ML", 40, 487),
  row(31, "Canyon Truck", "Combat Mk II", 40, 714),
  row(31, "Canyon Truck", "Combat MK III", 40, 843),
  row(33, "Stonefish Hovertank", "", 25, 449),
  row(33, "Stonefish Hovertank", "HMGA", 25, 363),
  row(33, "Stonefish Hovertank", "Magshot", 25, 537, { counts: 523, note: "The magazine counts its MagShot ammunition, for which the newest Battle Value tables give nothing." }),
  row(33, "Stonefish Hovertank", "Supercharged", 25, 942),
  row(34, "Jamis Fuel Carrier", "", 40, 233),
  row(34, "Jamis War Rig", "", 60, 532),
  row(35, "Lu Lei Attack Helicopter", "", 25, 705),
  row(35, "Lu Lei Attack Helicopter", "V2", 25, 692, { note: "Its table leaves out the armor of its rear; ours is what its total leaves for it." }),
  row(35, "Lu Lei Attack Helicopter", "V3", 25, 665),
  row(36, "Buzzard Combat Car", "", 20, 270),
  row(37, "Clinton Patrol Boat", "", 35, 387),
  row(38, "Sturgeon Assault Craft", "", 100, 1257),
  row(38, "Sturgeon Assault Craft", "Sub Hunter", 100, 1273, { counts: 1015, note: "Its table prints 250 points of armor and places 241, so the places of nine are our choice. No book prints a Battle Value for torpedoes, so our count leaves them out." }),
  row(39, "Delenn Medium Tank", "", 65, 1175, { note: "Its table says ferro-fibrous armor; its weight and points are those of the heavy kind its other version has, so ours has that." }),
  row(39, "Delenn Medium Tank", "Thunderbolt", 65, 1116),
  row(40, "Figaro Combat Buggy", "", 15, 272),
  row(55, "Vex Assault Tank", "", 80, 1462),
  row(56, "Sigil APC", "", 30, 696),
  row(3160, "Nematocyst Technical", "", 5, 72),
  row(3160, "Orestes Attack Helicopter", "", 20, 410),
  row(3160, "Orestes Attack Helicopter", "Type II", 20, 452),
  row(3160, "Harpy Attack Helicopter", "", 30, 593),
  row(3160, "Saoirse Hovertank", "", 35, 650),
  row(3160, "Kossandra Gunship", "", 60, 1000),
  row(3160, "SLDF Medium Drone", "", 60, 493, { note: "The readout gives no year for it: it was found in 3025." }),
  row(3160, "SLDF Heavy Drone", "", 60, 544, { note: "The readout gives no year for it: it was found in 3025." }),
  row(3160, "SLDF Medium Drone", "CgvR", 60, 560, { note: "The readout gives no year for it." }),
  row(3160, "SLDF Heavy Drone", "CgvR", 60, 743, { note: "The readout gives no year for it." }),
  row(3160, "Freya Main Battle Tank", "", 75, 902),
  row(3160, "Ojasan Assault Tank", "", 100, 1624, { counts: 1615 }),
  row(3160, "Trask Helicopter", "Attack", 30, 941),
  row(3160, "Trask Helicopter", "Transport", 30, 548),
  row(3160, "Katydid Wheeled Combat Vehicle", "", 80, 1250),
];
