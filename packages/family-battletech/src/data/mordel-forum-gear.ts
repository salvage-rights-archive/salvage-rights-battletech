// Equipment from topics on Mordel's Bar & Grill forum, read by hand on 28 December 2026. The wording here is ours and each row links its topic.
// Topic figures are kept. Where a topic prints no price or Battle Value, the credit says so and the fan-gear method of docs/solaris7-weapons-figures.md
// gives one: the nearest official weapon scaled by damage and long range, ammunition at the base's price a ton and BV / 8. Bases: Bolters use
// Autocannon/2, 5 and 10; Gau-88A uses Autocannon/5; Dragonfire uses SRM 4; Pick uses a sword's damage and price with a hatchet's weight.
// Beam Cannon and Dragonfire have the figures of their makers' later posts. The Bolters are heat sinks; the builders cannot print less than 0 heat, so their rows print 0 and the note gives the real figure.
import type { Cite } from "./chassis";
import type { EquipmentGroup } from "../rules/catalog";

export const MORDEL_FORUM = "Mordel's Bar & Grill forum";
const THREAD = "https://mordel.net/barandgrill.php?redirect=viewtopic&t=";
const READ = "read by hand on 28 December 2026";
const TEAM = "the Salvage Rights Archive Team";

interface Topic {
  readonly title: string;
  readonly thread: string;
  readonly item: string;
  readonly maker: string;
  readonly date: string;
  readonly ours: string;
  readonly plural?: true;
}
const TOPICS = {
  beamCannon: { title: "Beam Cannon (Warhammer: 3025)", thread: "6791", item: "Beam Cannon", maker: "Warhammer: 3025", date: "18 September 2005", ours: "The figures are the maker's revised ones of 19 September; the first draft did 2 damage at 6/12/18 for 6 heat. The wording is" },
  gau88a: { title: "A new weapon I was tinkering with (Stinger)", thread: "9216", item: "Gau-88A Avenger", maker: "Stinger", date: "28 October 2009", ours: "The year, the prices and the ammunition Battle Value are" },
  bolter: { title: "New Weapon: Bolter (Raven!)", thread: "14470", item: "Bolter Light, Medium and Heavy", maker: "Raven!", date: "17 September 2020", ours: "The years, the prices and the Battle Values are", plural: true },
  heavyTag: { title: "New Equipment: Heavy TAG & Improved Heavy TAG (Kylo Kruis)", thread: "12276", item: "Heavy TAG and Improved Heavy TAG", maker: "Kylo Kruis", date: "24 May 2018", ours: "The prices are the topic's; the wording of the rules is", plural: true },
  hibf: { title: "Wanallo's custom AC Ammo: High Impact (HI)", thread: "10057", item: "High Impact Blunt Force autocannon ammo", maker: "Wanallo", date: "7 October 2013", ours: "The year, the prices and the Battle Values are" },
  longRange: { title: "Long range ammunition (random idea)", thread: "9316", item: "Long Range autocannon ammo", maker: "Sleeping Dragon", date: "6 March 2010", ours: "The year, the prices and the Battle Values are" },
  pick: { title: "Pick (melee weapon)", thread: "8024", item: "Pick", maker: "Sleeping Dragon", date: "13 February 2007", ours: "The year, the price and the Battle Value are" },
  dragonfire: { title: "Weapon I have been tinkering with (Stinger)", thread: "8002", item: "Dragonfire", maker: "Stinger", date: "3 February 2007", ours: "The figures are the maker's revised ones of 6 February. The year, the price and the Battle Value are" },
  vgms: { title: "tinkering with guided missiles... (Vagabond)", thread: "2064", item: "Guided Missile System", maker: "Vagabond", date: "21 November 2002", ours: "The year and the Battle Value are" },
  trackerPod: { title: "iNARC Ammo concept (Vagabond)", thread: "8261", item: "Tracker iNARC pod", maker: "Vagabond", date: "5 May 2007", ours: "The year and the Battle Value are" },
} as const satisfies Record<string, Topic>;
type TopicKey = keyof typeof TOPICS;

const cite = (key: TopicKey): Cite => ({ book: `Mordel's Bar & Grill forum: ${TOPICS[key].title}`, page: 1 });
const credit = (key: TopicKey): string => {
  const t: Topic = TOPICS[key];
  return `The ${t.item} ${t.plural === true ? "are" : "is"} ${t.maker}'s, from a Mordel's Bar & Grill forum topic of ${t.date}, ${READ}. ${t.ours} ${TEAM}'s.`;
};
export const BEAM_CANNON_CITE = cite("beamCannon");
export const GAU_88A_CITE = cite("gau88a");
export const BOLTER_CITE = cite("bolter");
export const HEAVY_TAG_CITE = cite("heavyTag");
export const HIBF_CITE = cite("hibf");
export const LONG_RANGE_AMMO_CITE = cite("longRange");
export const PICK_CITE = cite("pick");
export const DRAGONFIRE_CITE = cite("dragonfire");
export const VGMS_CITE = cite("vgms");
/** The tall engines (Tall, LTF and XLT) from the forum topic of 11 November 2023. */
export const TALL_ENGINE_CITE: Cite = { book: "Mordel's Bar & Grill forum: Tech Concept: Tall Fusion Engine (Vagabond)", page: 1 };

/** The pick uses a sword's damage and price and a hatchet's weight; its factor follows the sword (TM p. 317) until a book gives it its own. */
export const PICK_FACTOR = 1.725;
/** A ton of a forum weapon's rounds under the old system: the fan-gear method's weapon BV / 8.9, rounded (docs/solaris7-weapons-figures.md). */
export const mordelForumAmmoBv1 = (bv: number): number => Math.round(bv / 8.9);

interface ForumBv {
  readonly bv: number;
  readonly ammoBv?: number;
  readonly ammoBv1?: number;
  readonly ammoOnly?: true;
  readonly none?: true;
  /** Old-system points with Arrow IV and homing missiles, in place of a standard TAG's 200 (BV1 note A). */
  readonly arrowPoints?: number;
  /** Rounds that do not explode when their bin is hit. */
  readonly inert?: true;
}
const ammoOnly = (ammoBv: number, ammoBv1 = ammoBv): ForumBv => ({ bv: 0, ammoBv, ammoBv1, ammoOnly: true });
/** The rounds whose maker says a hit on the bin does no damage: the Bolters' steel bolts and the HIBF rounds (id stems, without the tech base). */
export const MORDEL_FORUM_INERT_AMMO: readonly string[] = ["ammo-bolter-light", "ammo-bolter-medium", "ammo-bolter-heavy", "ammo-hibf-ac-2", "ammo-hibf-ac-5", "ammo-hibf-ac-10"];
/** The one Battle Value source table for the forum gear: weapon BV2/BV1 and rounds' BV2, separate ammunition rows (the HIBF and Long Range
 * rounds take the standard round's BV a ton in each system), and the TAG points with Arrow IV and homing missiles. */
export const MORDEL_FORUM_BV: Readonly<Record<string, ForumBv>> = {
  "beam-cannon-is": { bv: 65 },
  "gau-88a-avenger-is": { bv: 59, ammoBv: 7 },
  "bolter-light-is": { bv: 35, ammoBv: 4, inert: true },
  "bolter-medium-is": { bv: 35, ammoBv: 4, inert: true },
  "bolter-heavy-is": { bv: 34, ammoBv: 4, inert: true },
  "dragonfire-is": { bv: 39, ammoBv: 5 },
  "heavy-tag-is": { bv: 0, none: true, arrowPoints: 225 },
  "improved-heavy-tag-is": { bv: 0, none: true, arrowPoints: 250 },
  "vgms-is": { bv: 0, none: true },
  "bolter-boiler-is": { bv: 0, none: true },
  "ammo-hibf-ac-2-is": { ...ammoOnly(5), inert: true },
  "ammo-hibf-ac-5-is": { ...ammoOnly(9), inert: true },
  "ammo-hibf-ac-10-is": { ...ammoOnly(15), inert: true },
  "ammo-long-range-ac-2-is": ammoOnly(5),
  "ammo-long-range-ac-5-is": ammoOnly(9),
  "ammo-long-range-ac-10-is": ammoOnly(15),
  "ammo-long-range-ac-20-is": ammoOnly(22, 20),
};

const defaults: EquipmentGroup["defaults"] = {
  rulesLevel: "fan-made", checked: "text", yearsInferred: true, units: ["mech", "industrialmech", "vehicle"], availability: [{ from: 3025 }],
};

const TRACKER_NOTE = "An iNARC pod that broadcasts on the marked unit's frequency, so friendly units can target it as if it had no Stealth armor or Null-Signature System. ECM does not block the pod. (fan-made)";
const HIBF_NOTE = (armor: number, internal: number): string =>
  `High Impact Blunt Force rounds. They do ${String(armor)} damage to armor and ${String(internal)} to internal structure on a clean hit. Each hit forces a piloting skill roll at +1, and hits in one turn add up. A clean internal hit makes two critical hit rolls. The rounds are inert: a critical hit on the bin does no damage but makes two critical hit rolls in its location. There is no AC/20 round. (fan-made)`;
const LONG_RANGE_NOTE = (bore: string, range: string, damage: string): string =>
  `Long Range rounds for the standard ${bore}: range ${range}, damage ${String(damage)} a round. They use the standard shots a ton. (fan-made)`;
const BOILER_NOTE = "The steam charger of a Bolter: one for each gun, with it or, for an arm gun, in the next torso. A critical hit makes it explode for twice its gun's damage: 6 points for a Light Bolter, 10 for a Medium and 14 for a Heavy. No price is printed, so it counts as free. (fan-made)";
const BOLTER_NOTE = (heat: number): string =>
  `Firing it takes ${String(heat)} heat away instead of adding it (the builder prints 0). It shoots steel bolts with steam, so it needs heat to fire: it counts as the last heat sink used, and a unit whose other sinks clear all its heat cannot fire it. Each needs a Bolter Boiler and 1 ton of Liquid Cargo for water, both beside it: with the gun, or for an arm gun in the next torso. A hit on the boiler explodes; a hit on the water stops the gun. Out of bolts, it can still spray steam as a flamer, against unarmored units only. (fan-made)`;
const BOLTER_AMMO_NOTE = "Steel bolts. A critical hit on the bin disables it but does not explode. (fan-made)";

export const MORDEL_FORUM_GEAR: EquipmentGroup[] = [
  {
    defaults: { ...defaults, kind: "weapon", techBase: "inner-sphere", cite: BEAM_CANNON_CITE, credit: credit("beamCannon") },
    items: [
      {
        id: "beam-cannon-is", name: "Beam Cannon", aliases: ["Beam Cannon (Warhammer: 3025)"], type: "DE", heat: 7, damage: "3", range: [0, 7, 14, 21],
        directFire: true, tons: 3, slots: 3, availability: [{ from: 3060 }], printedNote: "A low-weight, long-range energy weapon with high heat and bulk. (fan-made)",
      },
    ],
  },
  {
    defaults: { ...defaults, kind: "weapon", techBase: "inner-sphere", cite: GAU_88A_CITE, credit: credit("gau88a") },
    items: [
      {
        id: "gau-88a-avenger-is", name: "Gau-88A Avenger", aliases: ["Gau-88A", "New Avenger"], type: "DB", heat: 6, damage: "4", range: [0, 6, 12, 18],
        directFire: true, tons: 1.5, slots: 3, printedNote: "Works with a targeting computer. Its 30 mm rounds come 10 to a ton. (fan-made)",
      },
    ],
  },
  {
    defaults: { ...defaults, kind: "weapon", techBase: "inner-sphere", cite: BOLTER_CITE, credit: credit("bolter") },
    items: [
      {
        id: "bolter-light-is", name: "Bolter Light", type: "DB", heat: 0, damage: "3", range: [0, 5, 10, 15], directFire: true, tons: 3, slots: 1,
        printedNote: BOLTER_NOTE(1),
      },
      {
        id: "bolter-medium-is", name: "Bolter Medium", type: "DB", heat: 0, damage: "5", range: [0, 3, 6, 9], directFire: true, tons: 5, slots: 2,
        printedNote: BOLTER_NOTE(2),
      },
      {
        id: "bolter-heavy-is", name: "Bolter Heavy", type: "DB", heat: 0, damage: "7", range: [0, 2, 4, 6], directFire: true, tons: 7, slots: 3,
        printedNote: BOLTER_NOTE(5),
      },
    ],
  },
  {
    defaults: { ...defaults, kind: "weapon", techBase: "inner-sphere", cite: DRAGONFIRE_CITE, credit: credit("dragonfire") },
    items: [
      {
        id: "dragonfire-is", name: "Dragonfire", aliases: ["Dragonfire Flamer Cannon"], type: "DB", heat: 8, damage: "2/Msl", range: [2, 4, 8, 12], directFire: true, tons: 6, slots: 2,
        printedNote: "Fires four shells a shot and resolves hits on the SRM 4 Missile Hits table. Each hit does 2 damage and adds 3 heat to the target, to a maximum of 8 damage and 12 heat. +1 on critical hit rolls. Heat from hits in the same location does not add up. The maker says the gel burns for two turns, but not whether the heat repeats. (fan-made)",
      },
    ],
  },
  {
    defaults: { ...defaults, kind: "weapon", techBase: "inner-sphere", cite: PICK_CITE, credit: credit("pick") },
    items: [
      {
        id: "pick-is", name: "Pick", aliases: ["Pick (melee weapon)"], tons: "ceil-tons-15", slots: "ceil-tons-15", heat: 0, damage: "Special", locations: ["LA", "RA"], units: ["mech"],
        printedNote: "Uses a hatchet's weight and critical slots and a sword's damage (punch +1), and attacks by the club rules. A hit rolls once on the Determining Critical Hits Table, with a modifier by damage: 4 or less -4; 5 to 9 -3; 10 to 19 -2; 20 or more -1. (fan-made)",
      },
    ],
  },
  {
    defaults: { ...defaults, kind: "ammunition", techBase: "inner-sphere", tons: 1, slots: 1, cite: BOLTER_CITE, credit: credit("bolter") },
    items: [
      { id: "ammo-bolter-light-is", name: "Bolter Light Ammo", shotsPerTon: 8, reloadCostPerTon: 1_000, printedNote: BOLTER_AMMO_NOTE },
      { id: "ammo-bolter-medium-is", name: "Bolter Medium Ammo", shotsPerTon: 6, reloadCostPerTon: 4_500, printedNote: BOLTER_AMMO_NOTE },
      { id: "ammo-bolter-heavy-is", name: "Bolter Heavy Ammo", shotsPerTon: 4, reloadCostPerTon: 6_000, printedNote: BOLTER_AMMO_NOTE },
    ],
  },
  {
    defaults: { ...defaults, kind: "ammunition", techBase: "inner-sphere", tons: 1, slots: 1, cite: GAU_88A_CITE, credit: credit("gau88a") },
    items: [
      { id: "ammo-gau-88a-avenger-is", name: "Gau-88A Avenger Ammo", shotsPerTon: 10, reloadCostPerTon: 4_500, printedNote: "30 mm depleted-uranium rounds. (fan-made)" },
    ],
  },
  {
    defaults: { ...defaults, kind: "ammunition", techBase: "inner-sphere", tons: 1, slots: 1, cite: DRAGONFIRE_CITE, credit: credit("dragonfire") },
    items: [
      { id: "ammo-dragonfire-is", name: "Dragonfire Ammo", shotsPerTon: 20, reloadCostPerTon: 27_000, printedNote: "Flammable gel shells. A critical hit explodes as usual for ammunition. (fan-made)" },
    ],
  },
  {
    defaults: { ...defaults, kind: "ammunition", techBase: "inner-sphere", tons: 1, slots: 1, cite: HIBF_CITE, credit: credit("hibf") },
    items: [
      { id: "ammo-hibf-ac-2-is", name: "HIBF Autocannon/2 Ammo", aliases: ["HIBF AC/2 Ammo", "High Impact Blunt Force AC/2 Ammo"], shotsPerTon: 25, reloadCostPerTon: 1_000, printedNote: HIBF_NOTE(1, 2) },
      { id: "ammo-hibf-ac-5-is", name: "HIBF Autocannon/5 Ammo", aliases: ["HIBF AC/5 Ammo", "High Impact Blunt Force AC/5 Ammo"], shotsPerTon: 10, reloadCostPerTon: 4_500, printedNote: HIBF_NOTE(3, 5) },
      { id: "ammo-hibf-ac-10-is", name: "HIBF Autocannon/10 Ammo", aliases: ["HIBF AC/10 Ammo", "High Impact Blunt Force AC/10 Ammo"], shotsPerTon: 5, reloadCostPerTon: 6_000, printedNote: HIBF_NOTE(6, 10) },
    ],
  },
  {
    defaults: { ...defaults, kind: "ammunition", techBase: "inner-sphere", tons: 1, slots: 1, cite: LONG_RANGE_AMMO_CITE, credit: credit("longRange") },
    items: [
      { id: "ammo-long-range-ac-2-is", name: "Long Range Autocannon/2 Ammo", aliases: ["Long Range AC/2 Ammo", "LR AC/2 Ammo"], shotsPerTon: 45, reloadCostPerTon: 1_000, printedNote: LONG_RANGE_NOTE("AC/2", "4/9/17/25", "1") },
      { id: "ammo-long-range-ac-5-is", name: "Long Range Autocannon/5 Ammo", aliases: ["Long Range AC/5 Ammo", "LR AC/5 Ammo"], shotsPerTon: 20, reloadCostPerTon: 4_500, printedNote: LONG_RANGE_NOTE("AC/5", "3/6/13/20", "4") },
      { id: "ammo-long-range-ac-10-is", name: "Long Range Autocannon/10 Ammo", aliases: ["Long Range AC/10 Ammo", "LR AC/10 Ammo"], shotsPerTon: 10, reloadCostPerTon: 6_000, printedNote: LONG_RANGE_NOTE("AC/10", "6/12/18", "8") },
      { id: "ammo-long-range-ac-20-is", name: "Long Range Autocannon/20 Ammo", aliases: ["Long Range AC/20 Ammo", "LR AC/20 Ammo"], shotsPerTon: 5, reloadCostPerTon: 10_000, printedNote: LONG_RANGE_NOTE("AC/20", "4/8/12", "18") },
    ],
  },
  {
    defaults: { ...defaults, kind: "ammunition", techBase: "inner-sphere", tons: 1, slots: 1, cite: cite("trackerPod"), credit: credit("trackerPod") },
    items: [
      { id: "ammo-improved-narc-tracker-is", name: "Improved Narc Launcher (Tracker) Ammo", aliases: ["Tracker Pod", "Tracker iNARC Pod"], shotsPerTon: 4, availability: [{ from: 3065 }], reloadCostPerTon: 10_000, printedNote: TRACKER_NOTE },
    ],
  },
  {
    defaults: {
      ...defaults, yearsInferred: false, kind: "other", techBase: "inner-sphere", availability: [{ from: 3067 }],
      units: ["mech", "industrialmech", "vehicle", "aero", "smallcraft", "dropship"], cite: HEAVY_TAG_CITE, credit: credit("heavyTag"),
    },
    items: [
      {
        id: "heavy-tag-is", name: "Heavy TAG", aliases: ["Heavy Target Acquisition Gear"], type: "E", heat: 0, range: [0, 8, 16, 24], tons: 3, slots: 3,
        printedNote: "Works as standard TAG with longer range (8/16/24 hexes, and extreme range 25 to 32). Advanced from 3069. The topic sets its Battle Value at +225 in place of standard TAG's +200. (fan-made)",
      },
      {
        id: "improved-heavy-tag-is", name: "Improved Heavy TAG", aliases: ["Improved Heavy Target Acquisition Gear"], type: "E", heat: 0, range: [0, 8, 15, 22],
        tons: 3.5, slots: 4, availability: [{ from: 3073 }],
        printedNote: "Works as standard TAG with longer range (8/15/22 hexes, and extreme range 23 to 29). Advanced from 3079. It can mark up to five targets a turn, at +0, +2, +3, +5 and +7 to hit for the first to the fifth; with a Multi-Trac II, or inside the front arc with a Multi-Trac, +0, +0, +1, +3 and +5. Linked to a Beagle or Bloodhound probe in the same location it can spot without line of sight: the probe's range, all of it short range, at +1 to hit, and one target only. The probe must be switched on in the End Phase before. The topic sets its Battle Value at +250 in place of standard TAG's +200. (fan-made)",
      },
    ],
  },
  {
    defaults: { ...defaults, kind: "other", techBase: "inner-sphere", cite: BOLTER_CITE, credit: credit("bolter") },
    items: [
      { id: "bolter-boiler-is", name: "Bolter Boiler", aliases: ["Boiler", "Steam Charger"], tons: 1, slots: 1, printedNote: BOILER_NOTE },
    ],
  },
  {
    defaults: { ...defaults, kind: "other", techBase: "inner-sphere", cite: VGMS_CITE, credit: credit("vgms") },
    items: [
      {
        id: "vgms-is", name: "Vagabond's Guided Missile System", aliases: ["VGMS"], tons: 1, slots: 1, needs: "launcher", by: { vehicle: { slots: 0 } },
        printedNote: "Mounts as Artemis IV. Roll to hit as usual; that only locks on. Then decide, before any other weapon is rolled, whether to launch: only a launch makes heat and uses ammunition. Roll 2D6: on 5 or more every missile hits, in the usual damage groups (the maker also offers a roll for each group, and thought of 4 or more). It does not work if you or the target are under enemy ECM, or the target carries ECM. Missiles may fire unguided. Its ammunition costs 2.5 times standard and its price is 3 times Artemis IV. (fan-made)",
      },
    ],
  },
];

const THREAD_OF: readonly (readonly [string, TopicKey])[] = [
  ["beam-cannon-is", "beamCannon"], ["gau-88a", "gau88a"], ["bolter", "bolter"], ["ammo-bolter", "bolter"],
  ["heavy-tag-is", "heavyTag"], ["improved-heavy-tag-is", "heavyTag"], ["ammo-hibf-", "hibf"],
  ["ammo-long-range-", "longRange"], ["pick-is", "pick"], ["dragonfire", "dragonfire"],
  ["ammo-dragonfire", "dragonfire"], ["vgms-is", "vgms"], ["ammo-improved-narc-tracker-", "trackerPod"],
];
/** The topic each row's figures are from. */
export const mordelForumThread = (id: string): string => `${THREAD}${TOPICS[THREAD_OF.find(([prefix]) => id.startsWith(prefix))?.[1] ?? "trackerPod"].thread}`;
