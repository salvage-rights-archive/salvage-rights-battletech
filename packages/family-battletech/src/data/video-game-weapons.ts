// The weapon of a BattleTech video game that no rulebook prints, with tabletop figures players worked out in a public thread: the PPC-X of
// MechWarrior 5: Mercenaries (Solaris Showdown). The figures are the players'; the row credits them and links the thread. The wording is
// ours. What the thread leaves open (the years, the price, the Battle Value, the damage) is the Salvage Rights Archive Team's, and the credit says so.
//
// Battle Value: the weapon's damage times the longest range it reaches, 15 x 12 = 180. The PPC, worked the same way, gives 180 against 176 printed.
// Alpha Strike (docs/solaris7-weapons-figures.md, section 5): damage / 10, at the 0.63 of a cluster weapon.
import type { Cite } from "./chassis";
import type { EquipmentGroup } from "../rules/catalog";

export const VIDEO_GAMES = "The BattleTech video games";

export const PPC_X_CITE: Cite = { book: "r/battletech: the PPC-X on the tabletop", page: 1 };
/** The thread the figures are from. */
export const PPC_X_THREAD = "https://www.reddit.com/r/battletech/comments/1hqnzwy/";

const PPC_X_CREDIT =
  "The PPC-X is from the video game MechWarrior 5: Mercenaries. The weight, slots, heat and ranges are u/Severe_Ad_5022's, from r/battletech, where u/Omega_Chris_8352 had the idea of a PPC on the cluster table. The damage, the year, the price and the Battle Value are the Salvage Rights Archive Team's.";

export const VIDEO_GAME_BV: Readonly<Record<string, number>> = { "ppc-x-is": 180 };
export const PPC_X_PRICES: Readonly<Record<string, number>> = { "ppc-x": 236_000 };

const defaults: EquipmentGroup["defaults"] = { kind: "weapon", techBase: "inner-sphere", rulesLevel: "fan-made", checked: "text", yearsInferred: true };
export const VIDEO_GAME_GEAR: EquipmentGroup[] = [
  {
    defaults: { ...defaults, units: ["mech", "industrialmech", "vehicle"], cite: PPC_X_CITE, credit: PPC_X_CREDIT },
    items: [
      {
        id: "ppc-x-is", name: "PPC-X", aliases: ["PPC-X (Solaris Arms)", "Ion Separator PPC"], type: "DE, C", heat: 10, damage: "15-C", range: [0, 5, 9, 12], tons: 7, slots: 3, availability: [{ from: 3015 }],
        printedNote: "-1 to hit. Fires three bolts of 5 damage: roll on the 3 column of the Cluster Hits Table for how many hit, and a location for each. (fan-made)",
      },
    ],
  },
];
