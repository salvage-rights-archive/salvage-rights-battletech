// The WarShips that the btbooks.ru workshop gives as text, under AeroTech 2, the rules it builds them by: with credit and a link, and none of their story kept. Those of tro42.com (data/tro42-aero.ts) are built the same way.
import { DEFAULT_AERO_EDITION } from "./aero";
import type { AeroPlace, AeroReadyMadeSpec } from "./aero-ready-made";
import { BTBOOKS } from "./btbooks-mechs";
import { DRAGONS_TEETH_SHIPS } from "./dragons-teeth-ships";
import { FROGGIE, FROGGIE_ID } from "./froggie-gear";
import { OPEN_TRO } from "./live-mechs";
import type { LiveMechSite } from "./live-mechs";
import { MAGISTRACY_SHIPS } from "./magistracy-ships";
import { SARNA_STORY_SHIPS } from "./sarna-stories";
import { TRO42_SHIPS } from "./tro42-aero";

type Figures = Required<Pick<AeroReadyMadeSpec, "chassis" | "model" | "year" | "tons" | "safe" | "si" | "fuelTons" | "armor" | "heatSinks" | "crew" | "bays" | "systems" | "quarters">>;
export interface LiveShip extends Figures {
  readonly id: string;
  /** Its weapons and ammunition by arc; a line for two arcs gives what each of the two has. An arc with a star is a wing that fires aft. */
  readonly arms: readonly (readonly [arcs: string, ...items: readonly (readonly [id: string, count: number, tons?: number])[]])[];
  readonly techBase?: "clan" | "mixed";
  /** Its page puts the weapons of an arc in bays by their class. */
  readonly weaponBays?: true;
  /** The rules its page uses, where they are not AeroTech 2. */
  readonly edition?: typeof DEFAULT_AERO_EDITION;
  /** Where it is not a WarShip. */
  readonly unitType?: "dropship" | "jumpship" | "space-station";
  readonly shape?: "aerodyne" | "spheroid";
  /** Its site, page and designer, where it is not of the btbooks.ru workshop. */
  readonly from?: { readonly site: LiveMechSite; readonly page: string; readonly by?: string };
  /** The Battle Value its page prints, if it prints one, and the one we count. */
  readonly printedBv?: number;
  readonly bv: number;
  readonly remark?: string;
}
export const LIVE_SHIPS_SITE = BTBOOKS;
export const LIVE_SHIPS_PAGE = "http://forums.btbooks.ru/viewtopic.php?t=7105";
export const LIVE_SHIPS_BY = "Маленький Скорпион (Little Scorpion)";
export const LIVE_SHIPS_EDITION = "aerotech2";

/** The arms as the record's mounts, one for each weapon and one for each bin. */
export const shipMounts = (arms: LiveShip["arms"]): AeroPlace[] =>
  arms.flatMap(([arcs, ...items]) => arcs.split(" ").flatMap((arc) => items.flatMap(([id, count, tons]) => Array.from({ length: count }, (): AeroPlace => (tons === undefined ? [arc, id] : [arc, id, tons])))));

const GUNS = [["ac-10-is", 4], ["ammo-ac-10-is", 1, 8], ["ams-is", 4], ["ammo-ams-is", 1, 8]] as const;
const LASERS = [["large-laser-is", 4], ["lrm-15-is", 4], ["ammo-lrm-15-is", 1, 15]] as const;
const DEFENSE = [["ams-is", 2], ["ammo-ams-is", 1, 6]] as const;
const screens = (shots: number) => [["screen-launcher-is", 1], ["ammo-screen-launcher-is", 1, shots * 10]] as const;
const guns = (count: number, tons: number) => [["nac-10-is", count], ["ammo-nac-10-is", 1, tons]] as const;
const barracudas = (count: number) => [["barracuda-is", count], ["ammo-barracuda-is", 1, count * 300]] as const;
const NL35 = "nl-35-is";

const naga = (model: string, own: Pick<LiveShip, "id" | "printedBv" | "bv" | "remark"> & { readonly sinks: number; readonly cargo: number; readonly missiles: LiveShip["arms"][number]; readonly ppc: readonly [id: string, count: number] }): LiveShip => {
  const { id, printedBv, bv, remark, sinks, cargo, missiles, ppc } = own;
  return {
    id, chassis: "Naga", model, year: 3057, tons: 540000, safe: 2, si: 68, fuelTons: 10000, armor: { type: "standard", tons: 354, points: { NO: 28, FL: 32, FR: 32, AL: 32, AR: 32, AF: 28 } },
    heatSinks: { type: "single", count: sinks }, crew: 225, systems: { "grav-deck-small": 1 }, quarters: { "first-class": 48, "second-class": 227, steerage: 56 },
    bays: [{ kind: "fighter", capacity: 108, doors: 7 }, { kind: "small-craft", capacity: 6, doors: 1 }, { kind: "cargo", capacity: cargo, doors: 2 }],
    arms: [
      ["NO", ...guns(3, 9), ...LASERS, ...DEFENSE, ...screens(20)],
      ["FL FR", ...guns(2, 8), ...LASERS],
      missiles,
      ["LB RB", [NL35, 3], ppc, ...guns(2, 8), ...LASERS, ...DEFENSE, ...screens(10)],
      ["AL AR", [NL35, 3], ppc, ...LASERS],
      ["AF", ...barracudas(1), ...LASERS, ...DEFENSE, ...screens(20)],
    ],
    printedBv, bv, ...(remark === undefined ? {} : { remark }),
  };
};
const LRM = [["lrm-20-is", 1], ["artemis-iv-is", 1], ["ammo-lrm-20-is", 1, 5]] as const;
const lbx = (count: number, tons: number) => [["lb-10-x-ac-is", count], ["ammo-lb-10-x-is", 1, tons]] as const;
const ER_PPC = ["er-ppc-is", 1] as const;
/** Four in each arc, its point defense. */
const POINT = ["small-laser-is", 4] as const;
const PULSE = "medium-pulse-laser-is";
const HEAVY_PULSE = "large-pulse-laser-is";
const DOORS = "Its page gives its fighters and small craft one bay with eight doors; here the small craft have one of the eight.";

export const LIVE_SHIPS: readonly LiveShip[] = [
  {
    id: "btbooks-gato", chassis: "Gato", model: "Corvette", year: 3062, tons: 330000, safe: 3, si: 40, fuelTons: 10000, armor: { type: "standard", tons: 264, points: { NO: 23, FL: 22, FR: 22, AL: 21, AR: 21, AF: 21 } },
    heatSinks: { type: "single", count: 1211 }, crew: 154, systems: { "docking-hardpoint": 1, "grav-deck-small": 1 }, quarters: { "first-class": 27, "second-class": 127, steerage: 56 },
    bays: [{ kind: "fighter", capacity: 18, doors: 6 }, { kind: "small-craft", capacity: 3, doors: 1 }, { kind: "cargo", capacity: 68716.5, doors: 2 }],
    arms: [
      ["NO", ["nl-55-is", 5], ["ams-is", 4], ["ammo-ams-is", 1, 8]],
      ["FL FR", ["light-n-ppc-is", 1], ...barracudas(2), ...GUNS],
      ["LB RB", [NL35, 4], ["large-laser-is", 4], ...GUNS],
      ["AL AR", ...GUNS],
      ["AF", ...barracudas(2), ["nl-45-is", 4], ...GUNS],
    ],
    printedBv: 38407, bv: 38407,
  },
  naga("Dystopia", { id: "btbooks-naga-dystopia", sinks: 215, cargo: 116252, missiles: ["FL FR", ["white-shark-is", 1], ["ammo-white-shark-is", 1, 400]], ppc: ["light-n-ppc-is", 2], printedBv: 30605, bv: 31352, remark: DOORS }),
  naga("Dystopia 2.0", { id: "btbooks-naga-dystopia-2", sinks: 2195, cargo: 89732, missiles: ["FL FR", ...barracudas(1)], ppc: ["heavy-n-ppc-is", 3], printedBv: 55303, bv: 56182, remark: DOORS }),
  ...TRO42_SHIPS,
  ...DRAGONS_TEETH_SHIPS,
  ...SARNA_STORY_SHIPS,
  ...MAGISTRACY_SHIPS,
  {
    id: "forum-fury-boarding-craft", edition: DEFAULT_AERO_EDITION, from: { site: { id: "battletech_forum", maker: "BattleTech forum" }, page: "https://www.battletech.com/forums/index.php/topic,87650.0.html", by: "AlphaMirage" },
    chassis: "Fury", model: "Fast Boarding Craft", unitType: "dropship", shape: "aerodyne", year: 3086, tons: 1900, safe: 5, si: 12, fuelTons: 140, armor: { type: "ferro-aluminum", tons: 54, points: { NO: 302, LW: 254, RW: 254, AF: 205 } },
    // 76 double heat sinks, 30 of them free with the engine.
    heatSinks: { type: "double", count: 46 }, crew: 10, systems: {}, quarters: { officers: 2, crew: 8, steerage: 60 },
    bays: [{ kind: "cargo", capacity: 238.5, doors: 4 }],
    arms: [
      ["NO", ["medium-laser-is", 4], ["er-ppc-is", 3], ["ams-is", 5], ["ammo-ams-is", 1, 10]],
      ["LW RW", ["lrm-20-is", 3], ["artemis-iv-is", 3], ["ammo-lrm-20-is", 1, 7], ["medium-laser-is", 3], ["ams-is", 3], ["ammo-ams-is", 1, 4]],
      ["LW* RW*", ["ams-is", 3], ["ammo-ams-is", 1, 4]],
      ["AF", ["medium-laser-is", 4], ["ac-10-is", 1], ["ammo-ac-10-is", 1, 2], ["ams-is", 5], ["ammo-ams-is", 1, 10], ["er-ppc-is", 2]],
      ["NO", ["lifeboat-aerospace-is", 10]],
    ],
    printedBv: 6932, bv: 7081,
    remark: "The topic was read there by hand on 29 December 2026. A Fury made over to board ships and stations: beside its crew of 10 it carries 40 marines and 20 more in battle armor. They have quarters in steerage here, a choice of ours, and that leaves 36 tons free. It has 10 life boats and no escape pods.",
  },
  {
    id: "forum-overlord-c-artillery", edition: DEFAULT_AERO_EDITION, from: { site: { id: "battletech_forum", maker: "BattleTech forum" }, page: "https://www.battletech.com/forums/index.php/topic,91089.0.html", by: "AlphaMirage" },
    chassis: "Overlord C", model: "Airborne Artillery", unitType: "dropship", shape: "spheroid", year: 3073, tons: 11600, safe: 4, si: 22, fuelTons: 400, armor: { type: "heavy-ferro-aluminum", tons: 79, points: { NO: 492, LS: 414, RS: 414, AF: 335 } },
    heatSinks: { type: "double", count: 207 }, crew: 52, systems: {}, quarters: { officers: 8, crew: 44 },
    bays: [{ kind: "cargo", capacity: 901.5, doors: 1 }],
    arms: [
      ["NO FL FR", ["stingray-is", 1], ["ammo-stingray-is", 1, 180], ["er-ppc-is", 4], ["gauss-rifle-is", 3], ["ammo-gauss-rifle-is", 1, 12], ["ams-is", 4], ["ammo-ams-is", 1, 25]],
      ["AL AR AF", ["heavy-scc-is", 2], ["ammo-heavy-scc-is", 1, 120], ["er-ppc-is", 4], ["ams-is", 4], ["ammo-ams-is", 1, 25]],
      ["NO", ["escape-pod-aerospace-is", 3], ["lifeboat-aerospace-is", 3]],
    ],
    printedBv: 30938, bv: 21765,
    remark: "Ours is counted by TechManual. The topic was read there by hand on 29 December 2026; it names no year, so ours is the first in which all its weapons were in production.",
  },
  {
    id: "froggie-intruder-ba", from: { site: { id: FROGGIE_ID, maker: FROGGIE }, page: "http://www.ajfroggie.com/battletech/at2/dropships/intruder-ba.htm", by: "Froggie" },
    chassis: "Intruder-BA", model: "Assault Ship", unitType: "dropship", shape: "spheroid", year: 3059, tons: 3200, safe: 4, si: 25, fuelTons: 500, armor: { type: "standard", tons: 90, points: { NO: 460, LS: 380, RS: 380, AF: 320 } },
    heatSinks: { type: "double", count: 50 }, crew: 30, systems: {}, quarters: { crew: 25, officers: 5 },
    bays: [{ kind: "fighter", capacity: 2, doors: 2 }, { kind: "battle-armor", capacity: 16, doors: 2 }, { kind: "infantry-foot", capacity: 1, doors: 1 }, { kind: "cargo", capacity: 401, doors: 1 }],
    arms: [
      ["NO", ...LRM, ...lbx(1, 3), ER_PPC, [HEAVY_PULSE, 1], [PULSE, 2], POINT, ["escape-pod-aerospace-is", 10], ["lifeboat-aerospace-is", 10]],
      ["FL FR", ...LRM, ["gauss-rifle-is", 1], ["ammo-gauss-rifle-is", 1, 4], ER_PPC, [PULSE, 2], POINT],
      ["AL AR", ER_PPC, ...lbx(2, 6), ["streak-srm-6-is", 1], ["ammo-streak-srm-6-is", 1, 2], [PULSE, 4], POINT],
      ["AF", ...LRM, ...lbx(1, 3), [HEAVY_PULSE, 2], [PULSE, 4], POINT],
    ],
    printedBv: 9079, bv: 8954,
    remark: "Its cargo bay holds 128 tons of spare parts, 121 of food and 151 of other cargo, and one ton more: its page gives a platoon of marines 6 tons, where the book's bay for a foot platoon is 5. The crew of 30 is the ship's own; its page adds 4 for the fighters, 96 for the battle armor and 28 marines.",
  },
  {
    id: "froggie-courier", from: { site: { id: FROGGIE_ID, maker: FROGGIE }, page: "http://www.ajfroggie.com/battletech/at2/jumpships/courier.htm", by: "Froggie, from an idea by Mike Miller of rec.games.mecha" },
    chassis: "Courier", model: "JumpShip", unitType: "jumpship", year: 3050, tons: 50000, safe: 0, si: 1, fuelTons: 200, armor: { type: "improved-ferro-aluminum", tons: 27.5, points: { NO: 4, FL: 5, FR: 5, AL: 5, AR: 5, AF: 4 } },
    heatSinks: { type: "double", count: 1 }, crew: 14, systems: {}, quarters: { crew: 16, officers: 6 },
    bays: [{ kind: "small-craft", capacity: 1, doors: 1 }, { kind: "cargo", capacity: 700, doors: 11 }],
    arms: [
      ["NO FL FR AL AR AF", [HEAVY_PULSE, 1], [PULSE, 2], ["small-laser-is", 2]],
      ["NO", ["escape-pod-aerospace-is", 2], ["lifeboat-aerospace-is", 2]],
    ],
    printedBv: 1545, bv: 1234,
    remark: "Its cargo bay holds the 50 tons of improved communications, a rule of the same site, and 650 tons of spare parts, food and cargo. That is 4 tons less than its page has, for its two escape pods weigh 5 tons each by the site's own rule and 7 by the book. Its 28 tons of armor are a little over the most the book allows; 27.5 tons give the same points. Its page gives no year: 3050 is our choice, as its story has it planned shortly before the Clan Invasion.",
  },
  {
    id: "opentro-odysseus-14", from: { site: OPEN_TRO, page: "http://games.aanhet.net/bt/un_03.html" },
    chassis: "Odysseus", model: "Mk XIV", year: 2678, tons: 100000, safe: 5, si: 80, fuelTons: 2500, armor: { type: "improved-ferro-aluminum", tons: 160, points: { NO: 35, FL: 31, FR: 31, AL: 31, AR: 31, AF: 45 } },
    heatSinks: { type: "double", count: 61 }, crew: 111, systems: { "docking-hardpoint": 1, "grav-deck-small": 1, "lithium-fusion-battery": 1 }, quarters: { "first-class": 18, "second-class": 128, steerage: 38 },
    bays: [{ kind: "fighter", capacity: 6, doors: 3 }, { kind: "small-craft", capacity: 2, doors: 1 }, { kind: "cargo", capacity: 3404, doors: 1 }],
    arms: [
      ["NO FL FR LB RB AL AR AF", [HEAVY_PULSE, 4], ["er-large-laser-is", 4], ["medium-laser-is", 4], ["ams-is", 4], ["ammo-ams-is", 1, 20]],
      ["NO", ["nac-30-is", 1], ["ammo-nac-30-is", 1, 40], ["escape-pod-aerospace-is", 8], ["lifeboat-aerospace-is", 8]],
      ["AL AR", ...barracudas(1)],
      ["AF", ["killer-whale-is", 1], ["ammo-killer-whale-is", 1, 500]],
    ],
    bv: 29338,
    remark: "The lines of its page add up to 40 tons more than the ship, so its cargo is 40 tons less here. It has the 350 heat sinks of its page, of which the book gives 289 free where the page counts 264; the 25 tons saved are in the cargo bay, with the spare parts, the food and the workshop. Its page names no armor type: its 204 points on 160 tons fit improved ferro-aluminum, with 4 points to spare. It names no doors either, so those are our choice. The year is that of the first Odysseus.",
  },
];

/** Where a ship is from. */
export const shipSource = ({ from }: LiveShip): NonNullable<LiveShip["from"]> => from ?? { site: LIVE_SHIPS_SITE, page: LIVE_SHIPS_PAGE, by: LIVE_SHIPS_BY };

/** The small craft of sites still online, under the same rules. */
export interface LiveCraft extends Omit<LiveShip, "systems" | "quarters" | "techBase" | "unitType" | "from"> {
  readonly site: { readonly id: string; readonly maker: string };
  readonly page: string;
  readonly by: string;
  readonly shape: "aerodyne" | "spheroid";
}
export const LIVE_CRAFT: readonly LiveCraft[] = [
  {
    id: "froggie-kc-25", site: { id: FROGGIE_ID, maker: FROGGIE }, page: "http://www.ajfroggie.com/battletech/at2/small-craft/kc-25.htm", by: "Froggie",
    chassis: "KC-25", model: "Refueling Shuttle", year: 3052, tons: 150, shape: "aerodyne", safe: 3, si: 5, fuelTons: 89, armor: { type: "standard", tons: 11, points: { NO: 60, LW: 50, RW: 50, AF: 36 } },
    heatSinks: { type: "double", count: 4 }, crew: 5, bays: [{ kind: "cargo", capacity: 5.75, doors: 1 }],
    arms: [["LW RW", ["medium-laser-is", 1]], ["AF", ["small-laser-is", 1]]],
    printedBv: 681, bv: 566,
    remark: "Its refueling gear, 5 tons by a rule of the same site, is in the cargo bay here, beside 0.75 tons of cargo. Its page gives it a crew of two, where the book asks for five, and counts one of its four heat sinks as free with the engine, where the book gives a small craft of this size none: here the fourth sink has its ton. This is the model of the 3050s with double heat sinks.",
  },
];
