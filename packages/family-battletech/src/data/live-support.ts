// The Support Vehicles that the btbooks.ru workshop gives as text, and those of topics on battletech.com's fan boards that the owner read there by hand on 2026-12-29: built here with credit and a
// link, and none of their story kept.
import { BTBOOKS } from "./btbooks-mechs";
import { BATTLETECH_FORUM } from "./forum-machines";
import type { LiveMechSite } from "./live-mechs";
import type { SupportItem } from "./solaris7-support";
import type { SupportVehicleRecord } from "../rules/support-vehicle/sv";

type Build = Pick<SupportVehicleRecord, "motive" | "cruise" | "engine" | "structure" | "fuelTons" | "turret" | "armor" | "fireControl"> & Partial<Pick<SupportVehicleRecord, "techBase" | "heatSinks" | "quirks">>;
export interface LiveSupport {
  readonly id: string;
  readonly chassis: string;
  readonly model: string;
  readonly tons: number;
  readonly year: number;
  readonly site: LiveMechSite;
  readonly page: string;
  /** Its designer, as the site names them. */
  readonly by: string;
  readonly build: Build;
  readonly items: readonly SupportItem[];
  /** The Battle Value and the price its page prints; absent for a version its page only describes. */
  readonly printed?: { readonly bv: number; readonly cost: number };
  /** The Battle Value we count. */
  readonly bv: number;
  /** Where we differ from its page. */
  readonly remark?: string;
}

const thread = (id: number) => ({ site: BTBOOKS, page: `http://forums.btbooks.ru/viewtopic.php?t=${String(id)}`, by: "acefalcon" });
type Points = Record<string, number>;
/** All but one of them have a chassis and an engine of Tech Rating D: with the page's armor and items that comes nearest to its weight and price. */
const engine = (type: "ice" | "fuel-cell", rating: "C" | "D" | "E" = "D") => ({ type, rating });
const armor = (bar: number, points: Points, rating = "D") => ({ bar, rating, points });
const chassis = (...mods: string[]) => ({ rating: "D", mods });

const MG = "machine-gun-is";
const HALF_TON: SupportItem = ["ammo-machine-gun-is", "body", 1, 0.5];
const forum = (id: number, by: string) => ({ site: BATTLETECH_FORUM, page: `https://www.battletech.com/forums/index.php/topic,${String(id)}.0.html`, by });
const READ = "The topic was read there by hand on 29 December 2026.";
const DESCRIBED = "The topic only describes this version; the sheet is worked out from that.";
/** Four safe thrust and four lift hoists, each good for half the plane's own weight. */
const HOISTS: SupportItem = ["lift-hoist-is", "body", 4];
const CARGO = "cargo-standard-is";
const LIFEBOAT = "lifeboat-maritime-is";
const plane = (mods: string[], rating: "D" | "E", fuelTons: number, points: number): Build => ({ motive: "fixed-wing", cruise: 4, engine: { type: "fusion", rating }, structure: { rating: "C", mods }, fuelTons, turret: false, armor: { bar: 3, rating, points: { f: points, l: points, r: points, b: points } }, fireControl: "advanced", quirks: [{ id: "internal_bomb" }] });
const vessel = (type: "ice" | "battery" | "fuel-cell", cruise: number, fuelTons: number, bar: number, points: Points, rating = "D", mods: string[] = []): Build => ({ motive: "naval", cruise, engine: { type, rating: "C" }, structure: { rating: "C", mods }, fuelTons, turret: false, armor: { bar, rating, points }, fireControl: "none" });
/** The vessels of Okefenokee, whose topic names no year. */
const SWAMP = { year: 3070, ...forum(90371, "AlphaMirage") };
const SWAMP_READ = `${READ} It names no year, so ours is a guess.`;
const WORKBOAT = vessel("ice", 4, 2, 5, { f: 4, l: 3, r: 3, b: 2 });
const TANK = "A tank holds 91 percent of its weight in liquid:";
const HULK = { f: 29, l: 23, r: 23, b: 18 };
const HULK_ITEMS: SupportItem[] = [[LIFEBOAT, "body", 4], ["field-kitchen-is", "body", 2], ["communications-equipment-is", "body", 1, 7], ["bay-vehicle-light-is", "body", 2], [CARGO, "body", 1, 50], ["cargo-liquid-is", "body", 1, 32]];
const HULK_FREE = `${TANK} its 32 tons carry the topic's 29.`;
const GUESS = "Its page names no year, so ours is a guess.";

export const LIVE_SUPPORT: readonly LiveSupport[] = [
  {
    id: "btbooks-percheron-uac", chassis: "Percheron", model: "Ultra AC Carrier", tons: 26, year: 3060, ...thread(8360), remark: GUESS,
    build: { motive: "wheeled", cruise: 4, engine: engine("ice"), structure: chassis("off-road"), fuelTons: 1, turret: false, armor: armor(7, { f: 25, l: 10, r: 10, b: 10 }), fireControl: "basic" },
    items: [["ultra-ac-5-is", "f"], ["ammo-ultra-ac-5-is", "body", 1, 1]], printed: { bv: 245, cost: 336706 }, bv: 196,
  },
  {
    id: "btbooks-percheron-missile", chassis: "Percheron", model: "Missile Carrier", tons: 30, year: 3060, ...thread(8360), remark: GUESS,
    build: { motive: "wheeled", cruise: 4, engine: engine("ice"), structure: chassis("off-road"), fuelTons: 1, turret: false, armor: armor(7, { f: 16, l: 10, r: 10, b: 8 }), fireControl: "basic" },
    items: [["lrm-20-is", "f"], [MG, "f"], ["ammo-lrm-20-is", "body", 1, 1], HALF_TON], printed: { bv: 313, cost: 440559 }, bv: 275,
  },
  {
    id: "btbooks-guerilla", chassis: "Guerilla", model: "Support Tank", tons: 80, year: 3060, ...thread(8360), remark: GUESS,
    build: { motive: "tracked", cruise: 3, engine: engine("ice"), structure: chassis("armored"), fuelTons: 1.5, turret: true, armor: armor(10, { f: 31, l: 25, r: 25, b: 20, t: 25 }), fireControl: "advanced" },
    items: [["ac-5-is", "t", 3], ["ammo-ac-5-is", "body", 1, 3]], printed: { bv: 682, cost: 1399613 }, bv: 478,
  },
  {
    id: "btbooks-zebu-carrier", chassis: "Zebu", model: "Carrier", tons: 50, year: 3060, ...thread(8360), remark: `${GUESS} The page puts its lift hoist at the rear.`,
    build: { motive: "tracked", cruise: 4, engine: engine("ice"), structure: chassis("tractor"), fuelTons: 0.5, turret: false, armor: armor(2, { f: 10, l: 10, r: 10, b: 8 }, "B"), fireControl: "none" },
    items: [["lift-hoist-is", "b"], ["cargo-standard-is", "body", 1, 17]], printed: { bv: 81, cost: 310781 }, bv: 69,
  },
  {
    id: "btbooks-zebu-tank", chassis: "Zebu", model: "Medium Tank", tons: 50, year: 3060, ...thread(8360), remark: GUESS,
    build: { motive: "tracked", cruise: 4, engine: engine("ice"), structure: chassis("armored"), fuelTons: 1, turret: true, armor: armor(7, { f: 28, l: 20, r: 20, b: 16, t: 20 }), fireControl: "basic" },
    items: [["heavy-rifle-is", "t"], [MG, "t"], [MG, "f"], ["ammo-heavy-rifle-is", "body", 1, 2], HALF_TON], printed: { bv: 395, cost: 520688 }, bv: 272,
  },
  {
    id: "btbooks-protector-adv", chassis: "Protector", model: "Air Defense Vehicle", tons: 35, year: 3080, ...thread(8360), remark: GUESS,
    build: {
      motive: "wheeled", cruise: 4, engine: engine("fuel-cell"), structure: chassis("off-road"), fuelTons: 0.5, turret: false, armor: armor(7, { f: 18, l: 13, r: 13, b: 11 }), fireControl: "advanced",
      quirks: [{ id: "anti_air" }, { id: "poor_work" }],
    },
    items: [["arrow-iv-is", "f"], ["ammo-air-defense-arrow-is", "body", 1, 2]], printed: { bv: 471, cost: 718953 }, bv: 416,
  },
  {
    id: "btbooks-protector-tlv", chassis: "Protector", model: "Transport-Loading Vehicle", tons: 35, year: 3080, ...thread(8360), remark: GUESS,
    build: { motive: "wheeled", cruise: 4, engine: engine("fuel-cell"), structure: chassis("off-road"), fuelTons: 0.5, turret: true, armor: armor(7, { f: 17, l: 13, r: 13, b: 10, t: 13 }), fireControl: "none", quirks: [{ id: "poor_work" }] },
    items: [[MG, "t", 2], HALF_TON, ["lift-hoist-is", "l"], ["lift-hoist-is", "r"], ["cargo-standard-is", "body", 1, 10]], printed: { bv: 169, cost: 253800 }, bv: 102,
  },
  {
    id: "btbooks-slingshot", chassis: "Slingshot", model: "Littoral Fire Support Vehicle", tons: 300, year: 3080, ...thread(8360),
    remark: `Its page has a front and a rear turret. A vessel of 300 tons may have one, so here it has both guns and the armor of both. ${GUESS}`,
    build: { motive: "naval", cruise: 2, engine: engine("ice"), structure: chassis(), fuelTons: 15.5, turret: true, armor: armor(7, { f: 23, l: 17, r: 17, b: 13, t: 34 }, "E"), fireControl: "advanced" },
    items: [["cruise-missile-50-is", "f"], ["ac-5-is", "t", 2], ["ammo-cruise-missile-50-is", "body", 1, 125], ["ammo-ac-5-is", "body", 1, 4]], printed: { bv: 1301, cost: 1734062 }, bv: 1373,
  },
  {
    id: "btbooks-ml-carrier", chassis: "ML Carrier", model: "", tons: 8, year: 2290, ...thread(8353),
    build: { motive: "wheeled", cruise: 2, engine: engine("ice"), structure: { rating: "C", mods: [] }, fuelTons: 0.5, turret: false, armor: armor(7, { f: 8, l: 1, r: 1, b: 1 }), fireControl: "none", heatSinks: { count: 3 } },
    items: [["medium-laser-is", "f"]], printed: { bv: 54, cost: 69134 }, bv: 43,
  },
  {
    id: "btbooks-ll-carrier", chassis: "LL Carrier", model: "", tons: 19, year: 2306, ...thread(8353),
    build: { motive: "wheeled", cruise: 1, engine: engine("ice", "E"), structure: { rating: "C", mods: [] }, fuelTons: 0.5, turret: false, armor: armor(7, { f: 8, l: 1, r: 1, b: 1 }), fireControl: "none", heatSinks: { count: 8 } },
    items: [["large-laser-is", "f"]], printed: { bv: 95, cost: 157995 }, bv: 86,
  },
  {
    id: "btbooks-chml-carrier", chassis: "ChML Carrier", model: "", tons: 5, year: 3059, ...thread(8353),
    build: { motive: "wheeled", techBase: "clan", cruise: 3, engine: engine("ice"), structure: chassis(), fuelTons: 0.5, turret: false, armor: armor(7, { f: 8, l: 1, r: 1, b: 1 }), fireControl: "none" },
    items: [["chemical-laser-medium-clan", "f"], ["ammo-chemical-laser-medium-clan", "body", 1, 1]], printed: { bv: 66, cost: 121885 }, bv: 49,
  },
  {
    id: "forum-ruslan", chassis: "Ruslan", model: "Superheavy Transport", tons: 100, year: 2455, ...forum(89849, "Lagrange"), remark: `${READ} It takes off straight up with 200 tons on its hoists, and its cargo hold doubles as a bomb bay.`,
    build: plane(["vstol"], "D", 24, 26), items: [HOISTS, [CARGO, "body", 1, 19]], printed: { bv: 86, cost: 1576200 }, bv: 39,
  },
  {
    id: "forum-ruslan-propeller", chassis: "Ruslan", model: "Superheavy Transport (Propeller)", tons: 100, year: 2455, ...forum(89849, "Lagrange"), remark: `${READ} ${DESCRIBED} A third of the Ruslan's speed at high altitude, and a ton more cargo.`,
    build: plane(["vstol", "prop"], "D", 18, 26), items: [HOISTS, [CARGO, "body", 1, 20]], bv: 39,
  },
  {
    id: "forum-mriya", chassis: "Mriya", model: "Ultraheavy Transport", tons: 200, year: 2455, ...forum(89849, "Lagrange"), remark: `${READ} A flying boat that lifts 400 tons on its hoists.`,
    build: plane(["amphibious"], "E", 27.5, 51), items: [HOISTS, [CARGO, "body", 1, 51.5]], printed: { bv: 161, cost: 4289500 }, bv: 69,
  },
  {
    id: "forum-canal-barge", chassis: "Class C Canal Barge", model: "", tons: 250, ...SWAMP, remark: `${SWAMP_READ} Its hold takes 180 tons of cargo, or 163.5 of liquid.`,
    build: vessel("battery", 1, 10, 5, { f: 24, l: 18, r: 18, b: 15 }, "C"), items: [[CARGO, "body", 1, 180]], printed: { bv: 228, cost: 205011 }, bv: 194,
  },
  {
    id: "forum-river-tug", chassis: "Class C River Tug", model: "", tons: 25, ...SWAMP, remark: SWAMP_READ,
    build: vessel("ice", 6, 4, 7, { f: 5, l: 2, r: 2, b: 2 }, "D", ["tractor"]), items: [[LIFEBOAT, "body"]], printed: { bv: 48, cost: 92073 }, bv: 39,
  },
  {
    id: "forum-river-dredger", chassis: "Class C River Dredger", model: "", tons: 25, ...SWAMP, remark: `${SWAMP_READ} It says a ton for the dumper, which by the book weighs less with this cargo.`,
    build: WORKBOAT, items: [[LIFEBOAT, "body"], ["dumper-is", "body"], ["backhoe-is", "f"], [CARGO, "body", 1, 5]], printed: { bv: 47, cost: 108427 }, bv: 38,
  },
  {
    id: "forum-spill-response", chassis: "ISP Spill Response Vessel", model: "", tons: 25, ...SWAMP, remark: `${SWAMP_READ} ${TANK} its 9 tons carry the topic's 8.`,
    build: WORKBOAT, items: [[LIFEBOAT, "body"], ["fluid-suction-system-is", "body"], ["cargo-liquid-is", "body", 1, 9]], printed: { bv: 38, cost: 79320 }, bv: 31,
  },
  {
    id: "forum-spill-fireboat", chassis: "ISP Spill Response Vessel", model: "Emergency Response Fireboat", tons: 25, ...SWAMP, remark: `${SWAMP_READ} ${DESCRIBED} A sprayer takes the place of the pump and the lifeboat, and its tank holds foam.`,
    build: WORKBOAT, items: [["sprayer-vehicular-is", "f"], ["cargo-liquid-is", "body", 1, 9]], bv: 31,
  },
  {
    id: "forum-hulk-barge", chassis: "Hulk Class Riverine Support Barge", model: "", tons: 300, ...SWAMP, remark: `${SWAMP_READ} ${HULK_FREE} Its sheet names no use for 21 tons, and they are free here.`,
    build: vessel("fuel-cell", 1, 12, 5, HULK), items: HULK_ITEMS, printed: { bv: 275, cost: 405764 }, bv: 233,
  },
  {
    id: "forum-hulk-medical", chassis: "Hulk Class Riverine Support Barge", model: "(Medical)", tons: 300, ...SWAMP, remark: `${SWAMP_READ} ${DESCRIBED} A field hospital of two theaters takes 5 tons of its fuel. ${HULK_FREE}`,
    build: vessel("fuel-cell", 1, 7, 5, HULK), items: [...HULK_ITEMS, ["mash-core-unit-is", "body"], ["mash-added-theater-is", "body"]], bv: 233,
  },
];
