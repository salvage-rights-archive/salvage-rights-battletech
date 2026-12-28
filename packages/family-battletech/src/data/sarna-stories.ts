// Units written up inside the stories of Sarna's Downloads: a story, then the record sheet of the unit in it. Built here with credit and a link to the story's zip, and none
// of the story kept. Which story holds which unit is STORY_UNITS, for the Fan fiction list; the unit files are in the Dig Digests, with the others of sites still online.
import type { LiveFighter } from "./live-aero";
import type { LiveMechRow, LiveMechSite } from "./live-mechs";
import type { LiveShip } from "./live-ships";
import type { LiveSuit } from "./live-suits";
import type { LiveVehicleRow } from "./live-vehicles";

export const SARNA_DOWNLOADS: LiveMechSite = { id: "sarna_downloads_designs", maker: "Sarna Downloads" };
const GREY = "Grey's Shadow";
const zip = (file: string): string => `https://www.sarna.net/files/docs/stories/${file}.zip`;

const URBANMECH = zip("greys_shadow_3028_where_are_those_lrms_coming_from");
const JOHNNY = zip("barrel_of_monkeys_greys_shadow_and_heeeeeres_johnny");
const SCORPION = zip("greys_shadow_3025_death_before_dispossession");
const WEEVIL = zip("greys_shadow_grinders_switch_what_in_tarnation");
const WARBOW = zip("greys_shadow_vrdf_warbow_omnimech");
const BLITZKRIEG = zip("endersdouble_blitzkreig");
const CHURCHILL = zip("greys_shadow_vrdf_churchill_assualt_omnitank");
const OUTRIDER = zip("greys_shadow_vrdf_outrider_hover_scout");
const PUGILIST = zip("greys_shadow_vrdf_pugilist_interceptor");
const SWALLOW = zip("greys_shadow_vrdf_swallow_light_fighter");
const EYRIE = zip("greys_shadow_vrdf_eyrie_class_light_carrier");
const RING = zip("greys_shadow_vrdf_freedoms_ring");
const DDX = zip("greys_shadow_vrdf_the_moment_of_realization");
const VALIANT = zip("greys_shadow_vrdf_valiant_class_destroyer_carrier");
const MURMILLO = zip("greys_shadow_how_many_marians");
const BARBARY = zip("greys_shadow_vrdf_barbary_marine_armor");
const KANNON = zip("greys_shadow_vrdf_kannon_medical_armor");

const mech = (id: string, chassis: string, model: string, tons: number, page: string, by: string, remark?: string, omni?: string): LiveMechRow => [id, chassis, model, tons, SARNA_DOWNLOADS, page, by, remark, undefined, omni];
const warbow = (code: string, remark?: string): LiveMechRow => mech(`sarna-warbow-${code.toLowerCase()}`, "Warbow", code, 85, WARBOW, GREY, remark, "sarna-warbow");
export const SARNA_STORY_MECHS: readonly LiveMechRow[] = [
  mech("sarna-um-wtf", "UrbanMech", "UM-WTF", 30, URBANMECH, GREY),
  mech("sarna-um-wtf-production", "UrbanMech", "UM-WTF (production)", 30, URBANMECH, GREY, "Reconstructed: the story gives this version in a sentence, with one heat sink less, a medium laser for the small one and half a ton more armor. Where the 8 points of armor go is our choice: 4 to the side torsos and 4 to the legs."),
  mech("sarna-johnny", "Johnny", "", 35, JOHNNY, GREY, "A Firestarter FS-9S rebuilt for one pilot, and called by its own name."),
  mech("sarna-scp-1q", "Scorpion", "SCP-1Q", 55, SCORPION, GREY, "Mordel has another design with this code, by someone else."),
  mech("sarna-wvl-2e", "Weevil", "WVL-2E", 35, WEEVIL, GREY),
  warbow("Prime"),
  warbow("A"),
  warbow("B"),
  warbow("C", "It has the ammunition its write-up calls usual, four tons of cluster rounds and two of slugs. Its sheet prints a Battle Value of 1,451, and we count 1,441."),
  mech("sarna-blitzkrieg-2", "Blitzkrieg", "2", 50, BLITZKRIEG, "Endersdouble"),
];

const CHURCHILL_NOTE = "It is an OmniVehicle with 36 tons for pods. Each of its configurations is built here as a vehicle of its own; all have the same turret.";
const churchill = (code: string): LiveVehicleRow => [`sarna-churchill-${code.toLowerCase()}`, "Churchill Assault OmniTank", code, 85, CHURCHILL_NOTE, CHURCHILL, GREY, SARNA_DOWNLOADS];
export const SARNA_STORY_VEHICLES: readonly LiveVehicleRow[] = [
  churchill("Prime"),
  churchill("A"),
  churchill("B"),
  churchill("C"),
  ["sarna-outrider", "Outrider Hover Scout", "", 25, undefined, OUTRIDER, GREY, SARNA_DOWNLOADS],
];

const ER_MEDIUM = "er-medium-laser-is";
const ER_PPC = "er-ppc-is";
const fighter = { site: SARNA_DOWNLOADS, by: GREY, edition: "aerotech2", year: 3067, engine: "xl" } as const;
export const SARNA_STORY_FIGHTERS: readonly LiveFighter[] = [
  {
    ...fighter, id: "sarna-pugilist", chassis: "Pugilist", model: "Interceptor", page: PUGILIST, tons: 45, safe: 8, fuelTons: 6,
    armor: { type: "ferro-aluminum", tons: 11.5, points: { NO: 71, LW: 51, RW: 51, AF: 33 } }, heatSinks: { type: "double", count: 5 },
    mounts: [["NO", ER_PPC], ["NO", ER_MEDIUM], ["LW", ER_MEDIUM], ["RW", ER_MEDIUM], ["AF", ER_MEDIUM], ["AF", ER_MEDIUM]], bv: 1432,
  },
  {
    ...fighter, id: "sarna-pugilist-haymaker", chassis: "Pugilist", model: "Haymaker", page: PUGILIST, tons: 45, safe: 8, fuelTons: 5,
    armor: { type: "ferro-aluminum", tons: 10.5, points: { NO: 65, LW: 46, RW: 46, AF: 31 } }, heatSinks: { type: "double", count: 5 },
    mounts: [["NO", ER_PPC], ["NO", ER_PPC]], bv: 1422,
    remark: "Reconstructed: the write-up gives this version in a sentence, without the lasers, a ton of fuel and a ton of armor, and with a second ER PPC in the nose. Where the armor came off is our choice.",
  },
  {
    ...fighter, id: "sarna-swallow", chassis: "Swallow", model: "Light Fighter", page: SWALLOW, tons: 25, safe: 11, fuelTons: 5,
    armor: { type: "ferro-aluminum", tons: 8, points: { NO: 51, LW: 34, RW: 34, AF: 24 } }, heatSinks: { type: "double", count: 0 },
    mounts: [["NO", ER_MEDIUM], ["NO", ER_MEDIUM], ["NO", ER_MEDIUM], ["NO", ER_MEDIUM]], bv: 1073,
  },
];

const ALL_ARCS = "NO FL FR LB RB AL AR AF";
const SCREENS = [["screen-launcher-is", 1], ["ammo-screen-launcher-is", 1, 100]] as const;
const pods = (count: number) => ["NO", ["escape-pod-aerospace-is", count]] as const;
const ship = (page: string) => ({ from: { site: SARNA_DOWNLOADS, page, by: GREY }, year: 3067 });
export const SARNA_STORY_SHIPS: readonly LiveShip[] = [
  {
    id: "sarna-eyrie", ...ship(EYRIE), chassis: "Eyrie", model: "Light Carrier", tons: 300000, safe: 3, si: 150, fuelTons: 7904,
    armor: { type: "lamellor-ferro-carbide", tons: 900, points: { NO: 165, FL: 165, FR: 165, AL: 165, AR: 165, AF: 165 } }, heatSinks: { type: "double", count: 1239 }, crew: 204,
    systems: { "docking-hardpoint": 2, "grav-deck-small": 1, "lithium-fusion-battery": 1, hpg: 1 }, quarters: { "first-class": 40, "second-class": 216, steerage: 16 },
    bays: [{ kind: "fighter", capacity: 60, doors: 6 }, { kind: "small-craft", capacity: 6, doors: 2 }, { kind: "cargo", capacity: 19639, doors: 4 }],
    arms: [[ALL_ARCS, ["medium-n-ppc-is", 1], ...SCREENS, ["laser-anti-missile-system-is", 4], [ER_PPC, 14]], pods(71)],
    printedBv: 64500, bv: 64780, remark: "Its 3,000 tons of spare parts are in the cargo bay.",
  },
  {
    id: "sarna-freedoms-ring", ...ship(RING), chassis: "Potemkin", model: "VRS Freedom's Ring", tons: 1510000, safe: 2, si: 90, fuelTons: 11856,
    armor: { type: "lamellor-ferro-carbide", tons: 2718, points: { NO: 502, FL: 462, FR: 462, AL: 462, AR: 462, AF: 422 } }, heatSinks: { type: "double", count: 3906 }, crew: 442,
    systems: { "docking-hardpoint": 25, "grav-deck-medium": 2, "lithium-fusion-battery": 1, hpg: 1 }, quarters: { "first-class": 87, "second-class": 419, steerage: 123 },
    bays: [{ kind: "fighter", capacity: 20, doors: 2 }, { kind: "small-craft", capacity: 20, doors: 2 }, { kind: "cargo", capacity: 325657, doors: 10 }],
    arms: [[ALL_ARCS, ["heavy-n-ppc-is", 4], ...SCREENS, [ER_PPC, 12], ["laser-anti-missile-system-is", 4]], pods(129)],
    printedBv: 140775, bv: 141011, remark: "One ship, a Potemkin troop cruiser of the Star League refitted by its crew's descendants. Its page leaves out the extra fire control that the book asks for with more than 20 weapons in an arc, 9,704 tons here. Its cargo bay pays for that: it holds 325,657 tons, 15,100 of them spare parts.",
  },
  {
    id: "sarna-ddx-1", ...ship(DDX), chassis: "DDX-1", model: "Destroyer", tons: 600000, safe: 3, si: 150, fuelTons: 7904,
    armor: { type: "lamellor-ferro-carbide", tons: 1800, points: { NO: 315, FL: 315, FR: 315, AL: 315, AR: 315, AF: 315 } }, heatSinks: { type: "double", count: 995 }, crew: 223,
    systems: { "grav-deck-small": 1, "lithium-fusion-battery": 1, hpg: 1 }, quarters: { "first-class": 40, "second-class": 195, steerage: 84 },
    bays: [{ kind: "fighter", capacity: 54, doors: 7 }, { kind: "small-craft", capacity: 6, doors: 1 }, { kind: "cargo", capacity: 55787, doors: 4 }],
    arms: [
      ["NO LB RB AF", ["medium-n-ppc-is", 2], ...SCREENS, [ER_PPC, 16]],
      ["FL FR AL AR", ["nac-30-is", 2], ["ammo-nac-30-is", 1, 48], ["small-pulse-laser-is", 16]],
      pods(77),
    ],
    printedBv: 126396, bv: 126518, remark: "In the story it is a plan for a ship not yet built. Its 6,000 tons of spare parts are in the cargo bay.",
  },
  {
    id: "sarna-valiant", ...ship(VALIANT), chassis: "Valiant", model: "Destroyer", tons: 600000, safe: 3, si: 150, fuelTons: 7904,
    armor: { type: "lamellor-ferro-carbide", tons: 1800, points: { NO: 315, FL: 315, FR: 315, AL: 315, AR: 315, AF: 315 } }, heatSinks: { type: "double", count: 1291 }, crew: 229,
    systems: { "grav-deck-small": 2, "lithium-fusion-battery": 1, hpg: 1 }, quarters: { "first-class": 45, "second-class": 236, steerage: 16 },
    bays: [{ kind: "fighter", capacity: 60, doors: 6 }, { kind: "small-craft", capacity: 6, doors: 2 }, { kind: "cargo", capacity: 39689, doors: 4 }],
    arms: [[ALL_ARCS, ["nac-30-is", 2], ["ammo-nac-30-is", 1, 80], ...SCREENS, ["laser-anti-missile-system-is", 5], [ER_PPC, 12]], pods(75)],
    printedBv: 175012, bv: 175230, remark: "Its 6,000 tons of spare parts are in the cargo bay.",
  },
];

const NO_SLOTS = { ra: 0, la: 0, body: 0 };
const LASER = "ba-small-laser-is";
const AP_MOUNT = "ba-ap-mount-is";
const LAMP = "ba-searchlight-is";
const TORCH = "ba-cutting-torch-is";
/** The write-up gives its modular mount three weapons to choose from; the sheet has the laser. */
const barbary = (id: string, model: string, weapon: string, value: Pick<LiveSuit, "bv" | "printedBv">): LiveSuit => ({
  id: `sarna-barbary${id}`, chassis: "Barbary", model: `Marine Armor${model}`, site: SARNA_DOWNLOADS, page: BARBARY, by: GREY, year: 3060, weightClass: "light", ground: 1, jump: 3,
  armor: { type: "standard", points: 6, slots: NO_SLOTS }, manipulators: ["battle-claw-vibro", "armored-glove"], ra: [weapon], la: [AP_MOUNT, TORCH], body: [LAMP],
  own: { name: "Modular Weapon Mount", location: "ra", kg: 10, slots: 1 }, ...value,
  remark: "Its right arm has a modular weapon mount of 10 kg, which takes a small laser, a machine gun or a heavy grenade launcher. Each choice is a unit here.",
});
export const SARNA_STORY_SUITS: readonly LiveSuit[] = [
  {
    id: "sarna-murmillo", chassis: "Murmillo", model: "Battle Armor", site: SARNA_DOWNLOADS, page: MURMILLO, by: GREY, year: 3067, weightClass: "heavy", ground: 2, jump: 0,
    armor: { type: "standard", points: 11, slots: NO_SLOTS }, manipulators: "basic", ra: [LASER, AP_MOUNT], la: [LASER, AP_MOUNT], body: ["ba-rocket-launcher-5-is", LAMP], missionKg: 30, printedBv: 160, bv: 244,
  },
  barbary("", "", LASER, { printedBv: 124, bv: 184 }),
  barbary("-mg", " (machine gun)", "ba-machine-gun-is", { bv: 152 }),
  barbary("-hgl", " (grenade launcher)", "ba-heavy-grenade-launcher-is", { bv: 128 }),
  {
    id: "sarna-kannon", chassis: "Kannon", model: "Medical Armor", site: SARNA_DOWNLOADS, page: KANNON, by: GREY, year: 3062, weightClass: "light", ground: 3, jump: 0,
    armor: { type: "standard", points: 6, slots: NO_SLOTS }, manipulators: "armored-glove", laAdaptor: true, ra: ["ba-improved-sensors-is", TORCH], la: [], body: [LAMP, "ba-magnetic-clamps-is"], missionKg: 175, printedBv: 64, bv: 110,
    remark: "Its medicomp is the designer's own item: one slot and 65 kg, based on Improved Sensors, which stand for it here. It finds broken bones, shrapnel and bleeding, and reads pulse and temperature. It is no weapon and has no other rule.",
  },
];

export interface StoryUnit {
  /** The story's address, as the Fan fiction list has it. */
  readonly story: string;
  readonly name: string;
  /** Its unit here (the first of its versions), or its number on Mordel, which had it before us. */
  readonly unit?: string;
  readonly mordel?: number;
  /** Where the story was before Sarna's Downloads, or beside it, as far as we know. */
  readonly first: string;
}
const PRI = "Pryde Rock Industries, a site that is gone,";
const FORUM = `Its sheet still has the "Code:" label of a web forum, so it was probably on a forum before that; which one is not known.`;
/** From the "Uploaded" dates of Pryde Rock Industries' own list, in the Internet Archive's copies of October 2003 and February 2004. */
const onPri = (day: string, before = FORUM): string => `As far as we can tell, it was not first on Sarna. ${PRI} had it from ${day}; the Internet Archive's first copy of Sarna's stories folder is from January 2007.${before === "" ? "" : ` ${before}`}`;
/** Its Design Submissions board, as the Internet Archive kept it on December 28, 2003, has a thread by Grey's Shadow for each of these two. */
const HEAVY_METAL = "Before that, Grey's Shadow had a thread for it on the HeavyMetalPro forum, by December 28, 2003.";
const mysteryMech = (part: number, name: string, mordel: number, first: string): StoryUnit => ({ story: zip(`cray_mystery_mechs_from_beyond_the_periphery_part_${String(part)}`), name, mordel, first });
/** The stories that hold a unit's record sheet. The three of Cray are on Mordel, where someone else entered them, so they are not built here. */
export const STORY_UNITS: readonly StoryUnit[] = [
  { story: URBANMECH, name: "UrbanMech UM-WTF", unit: "sarna-um-wtf", first: onPri("September 27, 2003") },
  { story: JOHNNY, name: "Johnny", unit: "sarna-johnny", first: onPri("September 25, 2003") },
  { story: SCORPION, name: "Scorpion SCP-1Q", unit: "sarna-scp-1q", first: onPri("September 16, 2003") },
  { story: WEEVIL, name: "Weevil WVL-2E", unit: "sarna-wvl-2e", first: onPri("December 3, 2003") },
  { story: WARBOW, name: "Warbow", unit: "sarna-warbow-prime", first: onPri("December 3, 2003") },
  { story: BLITZKRIEG, name: "Blitzkrieg 2", unit: "sarna-blitzkrieg-2", first: onPri("October 13, 2003", "") },
  { story: CHURCHILL, name: "Churchill Assault OmniTank", unit: "sarna-churchill-prime", first: onPri("February 4, 2004") },
  { story: OUTRIDER, name: "Outrider Hover Scout", unit: "sarna-outrider", first: onPri("February 4, 2004") },
  { story: PUGILIST, name: "Pugilist Interceptor", unit: "sarna-pugilist", first: onPri("February 4, 2004") },
  { story: SWALLOW, name: "Swallow Light Fighter", unit: "sarna-swallow", first: onPri("February 4, 2004") },
  { story: EYRIE, name: "Eyrie Light Carrier", unit: "sarna-eyrie", first: onPri("February 4, 2004", HEAVY_METAL) },
  { story: RING, name: "Potemkin VRS Freedom's Ring", unit: "sarna-freedoms-ring", first: onPri("February 4, 2004") },
  { story: DDX, name: "DDX-1 Destroyer", unit: "sarna-ddx-1", first: onPri("September 25, 2003") },
  { story: VALIANT, name: "Valiant Destroyer", unit: "sarna-valiant", first: onPri("February 4, 2004", HEAVY_METAL) },
  { story: MURMILLO, name: "Murmillo Battle Armor", unit: "sarna-murmillo", first: onPri("October 23, 2003") },
  { story: BARBARY, name: "Barbary Marine Armor", unit: "sarna-barbary", first: onPri("February 4, 2004") },
  { story: KANNON, name: "Kannon Medical Armor", unit: "sarna-kannon", first: onPri("October 23, 2003") },
  mysteryMech(1, "Mystery Mech", 11621, "Cray posted it on Sarna's own forums, in BattleTech: Designs, on December 9, 2003. Pryde Rock Industries, a site that is gone, had it from February 3, 2004, and Sarna's Downloads later."),
  mysteryMech(2, "Archer Variant", 11623, onPri("February 3, 2004")),
  mysteryMech(3, "Mystery Mech 3", 11624, onPri("February 3, 2004")),
];
/** The story of the old Solaris7 that holds units; they were taken from it with the others of that site. */
export const SOLARIS7_STORY_UNITS: readonly StoryUnit[] = [
  { story: "https://web.archive.org/web/20090103111104/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=667", name: "Besshi BSI-1, with the Hercules and the J-27A beside it", unit: "solaris7-article-besshi-bsi-1", first: "First posted, as far as we know, on Solaris7, on May 2, 2006." },
];
