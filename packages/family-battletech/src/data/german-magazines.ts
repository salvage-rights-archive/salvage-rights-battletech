// Designs of two German fan magazines, built from the figures they print. Terra Post is MechForce Germany's own and still going; Heavy Battle (1991 to 1993) is gone, and Old BattleTech keeps
// its issues, so its designs are recovered here for others and ask their makers to tell us if they should go. Makers are named by initials. Not here: what Old BattleTech already gives as a file
// for our import (the 'Mechs of Terra Post 3 to 5, the Nightwatch, the Firestorm, the Annihilator with four AC/20s) or mordel.net has (the Tauros, the Uziel II); the Commander CMD-3H (2.5 tons
// over as printed); the Officer police 'Mechs (a water cannon no book has); the Inquisitor, which lives by weapons made for it alone; the Schnüffler (4.5 tons over); the
// Archaeopteryx and the Alacorn Mk VII, still to be checked.
import { DEFAULT_AERO_EDITION } from "./aero";
import type { LiveFighter } from "./live-aero";
import type { LiveMechRow, LiveMechSite } from "./live-mechs";
import type { LiveVehicleRow } from "./live-vehicles";

export const TERRA_POST_SITE: LiveMechSite = { id: "mechforce_germany", maker: "MechForce Germany" };
export const HEAVY_BATTLE_SITE: LiveMechSite = {
  id: "heavy-battle", maker: "Heavy Battle", gone: true,
  recovered: "It was printed in the German fan magazine Heavy Battle between 1991 and 1993. The magazine is long gone; Old BattleTech has a copy.",
};
const SHELF = "https://www.oldbattletech.de/img/downloads/zeitschriften/";

const post = (id: string, chassis: string, model: string, tons: number, issue: number, by: string | undefined, remark: string, unused?: number): LiveMechRow =>
  [`terrapost-${id}`, chassis, model, tons, TERRA_POST_SITE, `${SHELF}TerraPost${String(issue).padStart(2, "0")}.pdf`, by, `It is in Terra Post ${String(issue)}. ${remark}`.trim(), unused];
const battle = (id: string, chassis: string, model: string, tons: number, issue: number, remark: string, unused?: number): LiveMechRow =>
  [`heavybattle-${id}`, chassis, model, tons, HEAVY_BATTLE_SITE, `${SHELF}Hb-${String(issue)}.zip`, undefined, `It is in Heavy Battle ${String(issue)}. ${remark}`, unused];

/** Its ten flamers come to so little damage after heat that the book does not say how to finish its Alpha Strike card. */
export const GERMAN_MAGAZINE_WITHOUT_CARD: readonly string[] = ["terrapost-pxh-hgx"];
export const GERMAN_MAGAZINE_MECHS: readonly LiveMechRow[] = [
  post("cub-1x", "Cub", "1X", 75, 6, undefined, "Clan Coyote's test bed for the ATM launchers, on four legs. It names no year, so ours has the first its gear allows. Its sheet leaves 2 tons unused.", 2),
  post("tkn-8b", "Tschakan", "TKN-8B", 75, 9, "S.F.", "Its sheet does not say where its heat sinks are; that is our choice."),
  post("law-8m", "Lawman", "LAW-8M", 65, 13, undefined, "It names no year; 3060 is ours."),
  post("pxh-hgx", "Phoenix Hawk", "PXH-HGX (Hot Girl)", 45, 14, "A.G. and W.R.", "The magazine also gives the same idea as a configuration of the Firestarter OmniMech, which is not built here. Its flamers come to so little damage after heat that the Alpha Strike book does not say how to finish its card, so it has none."),
  post("jag-1z", "Jaguar", "JAG-1Z", 40, 14, "R.A.", ""),
  post("mag-a6", "Magua", "MAG-A6", 75, 14, "S.F.", "Its article gives the year 3060. The Light Engine is sold from 3062, so ours has that year. Its table has 34 points of armor on each arm, ten more than one can carry; with 24 the points come to its printed 224. The parts it lists leave a ton unused.", 1),
  post("eng-ds1", "Enigma", "ENG-DS1", 70, 17, "G.R.", "It was put together from salvage in 3037, with a prototype Gauss rifle; ours has the year the rifle was sold again. The article gives the weapons, movement and tons of armor. Its 13.5 tons fill nearly every place, and what is left is just two tons of Gauss ammunition. Where the lasers sit is our choice."),
  post("ah-1mus", "Ahadith", "AH-1MUS", 30, 31, undefined, ""),
  battle("giant", "Giant", "", 100, 4, "Its table has twelve double heat sinks, but room for ten. It has nine points of armor more than its 12 tons buy, and names no Gauss ammunition; two tons of it fit both its weight and its room. Ours has ten sinks, 192 points of armor and that ammunition, which leaves 2 tons unused.", 2),
  battle("kol-2a", "Kolossus", "KOL-2A", 100, 7, "It is a troop carrier on four legs, by a rule of the magazine's own: 24 tons and twelve slots in its side torsos hold six platoons of foot or jump infantry. No book lets a 'Mech do that, so those tons are unused here. Its article has it in service from the 27th century; ours has 3021, the year of the battle printed beside it.", 24),
];

const ASHIGARU = "It is in Heavy Battle 7. It carries two platoons of infantry.";
const transport = (id: string, model: string, remark: string): LiveVehicleRow => [`heavybattle-${id}`, "Ashigaru", model, 30, `${ASHIGARU} ${remark}`, `${SHELF}Hb-7.zip`, "B.A.", HEAVY_BATTLE_SITE];
export const GERMAN_MAGAZINE_VEHICLES: readonly LiveVehicleRow[] = [
  transport("asg-2a", "ASG-2A", "Its year is that of the war it was first used in."),
  transport("asg-2b", "ASG-2B", "It has one point of armor more than its tons buy, so the rear has one less here. The magazine gives this version no year; 3045 is ours."),
];

const slasher = (model: string, mounts: LiveFighter["mounts"], bv: number): LiveFighter => ({
  id: `heavybattle-slasher-${model.toLowerCase()}`, chassis: "Slasher", model, site: HEAVY_BATTLE_SITE, page: `${SHELF}Hb-6.zip`, by: "B.A.", edition: DEFAULT_AERO_EDITION, year: 3050, tons: 100, safe: 5, fuelTons: 7,
  armor: { type: "standard", tons: 17.5, points: { NO: 82, LW: 51, RW: 51, AF: 96 } }, heatSinks: { type: "single", count: 0 }, mounts, bv,
  remark: "It is in Heavy Battle 6, by the first AeroTech rules, which armor the cockpit, fuselage and engine apart. Ours has the cockpit's points in the nose, and the other two in the aft. The magazine gives no year; 3050 is ours.",
});
const SMALL = "small-laser-is";
const SMALL_LASERS: LiveFighter["mounts"] = [["NO", SMALL], ["NO", SMALL], ["NO", SMALL], ["LW", SMALL], ["LW", SMALL], ["RW", SMALL], ["RW", SMALL]];
export const GERMAN_MAGAZINE_FIGHTERS: readonly LiveFighter[] = [
  slasher("SL-29B1", [["NO", "ac-20-is"], ["LW", "ac-20-is"], ["RW", "ac-20-is"], ["NO", "ammo-ac-20-is", 8], ...SMALL_LASERS], 1862),
  slasher("SL-29B2", [["NO", "lb-10-x-ac-is"], ["NO", "lb-10-x-ac-is"], ["LW", "lb-10-x-ac-is"], ["RW", "lb-10-x-ac-is"], ["NO", "ammo-lb-10-x-cluster-is", 4], ["NO", "ammo-lb-10-x-is", 2], ...SMALL_LASERS], 1882),
];
