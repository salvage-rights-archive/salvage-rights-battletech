// Izzy193's COIL weapons and Assault Laser, from a topic on the official BattleTech forums. The owner read the figures there by hand on 28 December 2026: nothing was
// fetched, and archive.org had no copy of the topic then. The figures and the Battle Values are Izzy193's; the wording is ours. The names carry the maker's, because the
// video game BATTLETECH has COIL beams of its own and a Skunk Werks list has an Assault Laser. What the topic leaves open is the Salvage Rights Archive Team's:
//
// Year: 3025, the era that the topic's title gives.
// Price: the Large Laser's 100,000 C-bills x damage / 8 (docs/solaris7-weapons-figures.md, section 4), a COIL at its middle damage.
// Alpha Strike (section 5): damage / 10, x 1.1 for the -1 to hit. A COIL counts its short-range damage at Short and the mean of the other two at Medium.
import type { Cite } from "./chassis";
import type { EquipmentGroup } from "../rules/catalog";

export const IZZY193 = "Izzy193";
export const IZZY193_CITE: Cite = { book: "BattleTech forums: COIL Weapons And Assault Lasers (Izzy193)", page: 1 };
export const IZZY193_THREAD = "https://battletech.com/forums/index.php/topic,88212.0.html";

const CREDIT =
  "Izzy193's, from a topic on the BattleTech forums of 29 April 2025, read there by hand on 28 December 2026. In Izzy193's setting the Decider Corporation makes it for the Silk Road mercenaries, as an experiment from between the Third and the Fourth Succession War. The price and the Alpha Strike figures are the Salvage Rights Archive Team's.";
const COIL_NOTE = "-1 to hit. It does more damage at a longer range, in the order short, medium, long. (fan-made)";

export const IZZY193_BV: Readonly<Record<string, number>> = { "coil-light-is": 68, "coil-medium-is": 121, "coil-heavy-is": 189, "silk-road-assault-laser-is": 222 };
export const IZZY193_PRICES: Readonly<Record<string, number>> = { "coil-light": 75_000, "coil-medium": 100_000, "coil-heavy": 125_000, "silk-road-assault-laser": 188_000 };

export const IZZY193_GEAR: EquipmentGroup[] = [
  {
    defaults: { kind: "weapon", techBase: "inner-sphere", rulesLevel: "fan-made", checked: "text", yearsInferred: true, units: ["mech", "industrialmech", "vehicle"], cite: IZZY193_CITE, credit: CREDIT },
    items: [
      { id: "coil-light-is", name: "COIL-L (Izzy193)", type: "DE, V", heat: 4, damage: "3/6/9", range: [0, 3, 6, 9], directFire: true, tons: 3, slots: 3, availability: [{ from: 3025 }], printedNote: COIL_NOTE },
      { id: "coil-medium-is", name: "COIL-M (Izzy193)", type: "DE, V", heat: 8, damage: "4/8/12", range: [0, 4, 8, 12], directFire: true, tons: 6, slots: 4, availability: [{ from: 3025 }], printedNote: COIL_NOTE },
      { id: "coil-heavy-is", name: "COIL-H (Izzy193)", type: "DE, V", heat: 12, damage: "5/10/15", range: [0, 5, 10, 15], directFire: true, tons: 9, slots: 5, availability: [{ from: 3025 }], printedNote: COIL_NOTE },
      { id: "silk-road-assault-laser-is", name: "Assault Laser (Izzy193)", type: "DE", heat: 15, damage: "15", range: [0, 4, 8, 12], directFire: true, tons: 8, slots: 4, availability: [{ from: 3025 }] },
    ],
  },
];
