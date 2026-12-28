// Equipment of "Technical Readout 3062 Addendum: Orion Aerospace LTD" by Johannes Mohr, a fan book the BattleTech Fanon Wiki links. It is still
// online, so the wording here is ours and each item links the file; the book's own text is not kept. Weight, heat, damage, range and price are
// the book's. What it leaves open (the Laser Cannon's slots, every Battle Value) is the Salvage Rights Archive Team's, and the credit says so.
//
// Battle Value. The Laser Cannon: damage times the longest range, as our other unprinted weapons (data/video-game-weapons.ts): 15 x 25 = 375.
// An ER PPC worked the same way gives 230 against 229 printed. The Black Knight: a Guardian's 61 for 6 hexes, so 61 x 9 / 6 = 92 for 9.
// The Hawkeye: +3 on the Cluster Hits Table is the Artemis V's, so it raises its launcher by the same 30 percent.
//
// The book's missiles and sights are not builder items: they are gear for the table (data/site-gear.ts).
import type { Cite } from "./chassis";
import type { EquipmentGroup } from "../rules/catalog";

export const ORION = "Orion Aerospace";
/** The lead of the wiki that links the book. */
export const ORION_SITE_ID = "fanonwiki";
export const ORION_ADDENDUM = "https://drive.google.com/file/d/1n8EUzrL5NFlGy4wsVWoxRdy5ankNjmbz/view";

const cite = (item: string): Cite => ({ book: `Orion Aerospace TRO 3062 Addendum: ${item}`, page: 1 });
export const LASER_CANNON_CITE = cite("Laser Cannon");
export const HAWKEYE_CITE = cite("Hawkeye FCS");
export const BLACK_KNIGHT_CITE = cite("Black Knight EWS");
const credit = (item: string, ours: string): string => `The ${item} is Johannes Mohr's, from Technical Readout 3062 Addendum: Orion Aerospace LTD. ${ours} the Salvage Rights Archive Team's.`;

export const ORION_BV: Readonly<Record<string, number>> = { "laser-cannon-is": 375, "black-knight-ews-is": 92 };
export const HAWKEYE_ID = "hawkeye-fcs-is";
export const HAWKEYE_FACTOR = 1.3;

const defaults: EquipmentGroup["defaults"] = { techBase: "inner-sphere", rulesLevel: "fan-made", checked: "text", units: ["mech", "industrialmech", "vehicle"], availability: [{ from: 3063 }] };

export const ORION_GEAR: EquipmentGroup[] = [
  {
    defaults: { ...defaults, kind: "weapon", cite: LASER_CANNON_CITE, credit: credit("Laser Cannon", "The slots and the Battle Value are") },
    items: [
      {
        id: "laser-cannon-is", name: "Laser Cannon", aliases: ["Orion Laser Cannon"], type: "DE", heat: 16, damage: "15", range: [5, 8, 17, 25], directFire: true, tons: 7.5, slots: 4,
        printedNote: "Two large laser tubes that fire one short burst. The book means it for DropShips and JumpShips. (fan-made)",
      },
    ],
  },
  {
    defaults: { ...defaults, kind: "other", cite: HAWKEYE_CITE, credit: credit("Hawkeye FCS", "The Battle Value is") },
    items: [
      {
        id: HAWKEYE_ID, name: "Hawkeye FCS", aliases: ["Hawkeye Fire Control System"], tons: 0.5, slots: 1, needs: "launcher", by: { vehicle: { slots: 0 } },
        printedNote: "Follows the Artemis IV rules and uses its ammunition, with +3 in place of +2 on the Cluster Hits Table. At the table one Hawkeye may serve two launchers of the same type; the builder counts one. (fan-made)",
      },
    ],
  },
  {
    defaults: { ...defaults, kind: "other", cite: BLACK_KNIGHT_CITE, credit: credit("Black Knight EWS", "The Battle Value is") },
    items: [
      {
        id: "black-knight-ews-is", name: "Black Knight EWS", aliases: ["Black Knight Electronic Warfare Suite"], tons: 0.5, slots: 1, by: { vehicle: { slots: 1 } },
        printedNote: "Works as a Guardian ECM Suite, out to 9 hexes instead of 6. It also jams radar and radio. (fan-made)",
      },
    ],
  },
];
