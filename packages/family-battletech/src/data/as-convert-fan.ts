// Alpha Strike rows for fan-made weapons: OURS, not the Companion's. The Companion's tables (pp. 104-110) list only canon weapons and it says an
// item they do not list is ignored (p. 101), which would leave these weapons with no damage at all. So the team writes each one a row the way the
// book's own rows are built (read off the canon rows; the method and each figure are in docs/archaeology-sampson-figures.md):
//
// - Damage: the weapon's damage / 10 at Short, and at each further bracket its long range reaches: Medium at 4 hexes or more, Long at 16 or more,
//   Extreme at 24 or more (Medium Laser 3/6/9 has S and M; PPC 6/12/18 has L; ER PPC 7/14/23 has no E; AC/2 8/16/24 has E).
// - A minimum range cuts Short by (1 - minimum / 12), as the canon rows do (AC/5 minimum 3: x0.75; Gauss minimum 2: x0.83; AC/2 minimum 4: x0.66).
// - Ammunition: the converter applies the book's rule (fewer than 10 shots x0.75) from the ammunition rows, as for any canon weapon. A grenade
//   is its own round (a ton holds 5, 3 or 1 throws): the factor is in its figures (x0.75; the one-throw Demolition Charge as a one-shot, x0.1, p. 103).
// - Heat: the firing heat, as the canon rows print it. Heat to the target goes on the Heat-Generating Weaponry Table (p. 124) as canon flamers do.
// - What Alpha Strike has no rule for is left out and said so: splash around the target (the Block Clearer, the Ultra PPC), the EMP cannon's +3
//   to-hit, and the Mech Buster's struts.
// - The Ultra PPC fires once in four turns: its damage and heat are a quarter, as its Battle Value is.
// - Pleiades Mechworks (docs/pleiades-alpha-strike.md): a rotary autocannon does the damage of 4 shots and makes the heat of 6, as the canon
//   rotary rows do (RAC/5: 4 x 5 is 2, heat 6). An improved weapon fires as the standard one, so it uses the book's own row.
import type { AsWeaponRow } from "./as-convert";
import { SAMPSON_FIGURES_BOOK } from "./archaeology-sampson-figures";
import { ONE_SHOT } from "./equipment/one-shot";
import { EXTENDABLE_TURRET_BOOK, EXTENDABLE_TURRET_IDS } from "./extendable-turret";
import { OPTICAL_PROBE_CITE, VEHICLE_SEALING_CITE } from "./solaris7-vehicle-gear";
import {
  PLEIADES_AC12, PLEIADES_ALCYONE, PLEIADES_AMMO_FEED, PLEIADES_AUTOCANNONS, PLEIADES_BLUE_SAVIOUR, PLEIADES_BOOSTED_AMMO, PLEIADES_GRAB_BAG, PLEIADES_PERSONAL_ECM,
  PLEIADES_SMOKE_LAUNCHER, PLEIADES_SR1,
} from "./pleiades-books";
import { ASSAULT_GAUSS_ID, CLAN_2830_CITE, GAA_22_ID, HAAC_ID } from "./clan-2830";
import { HEDGEHOG_CITE, HEDGEHOG_ID } from "./dragons-hobbies";
import { CAPTAIN_RAILGUN_CITE, CLAN_ROTARY_CITE, IS_HEAVY_LASER_CITE, ONE_SHOT_THUNDERBOLT_CITE, RAIL_GUN_CITE, RECON_POD_CITE } from "./solaris7-mech-gear";
import { FUTURE_WARS_25_CITE, FUTURE_WARS_3_CITE, FUTURE_WARS_7_CITE, FUTURE_WARS_8_CITE, FUTURE_WARS_9_CITE } from "./future-wars-gear";
import { MEKTEK_CITE } from "./mektek-gear";
import { IZZY193_CITE } from "./izzy193-weapons";
import { BEAM_CANNON_CITE, BOLTER_CITE, DRAGONFIRE_CITE, GAU_88A_CITE, HEAVY_TAG_CITE } from "./mordel-forum-gear";
import { COIL_CITE, PPC_X_CITE } from "./video-game-weapons";
import { LASER_CANNON_CITE } from "./orion-gear";
import { DAMAGE_INC_CITE, GAUSS_BEAR_CITE } from "./old-site-gear";
import { CB_PPC_CITE, COMPACT_LRM_CITE, COMPACT_LRM_SIZES, DEAD_EYE_CITE } from "./froggie-gear";
import { HEAVY_METAL_AS_ROWS, HEAVY_METAL_AS_ROW_OF, HEAVY_METAL_CITE } from "./heavy-metal-gear";
import { SOLARIS7_AS_ROWS, SOLARIS7_AS_ROW_OF, SOLARIS7_WEAPONS_BOOK } from "./solaris7-weapon-figures";

const SAMPSON = { book: SAMPSON_FIGURES_BOOK, page: 1, checked: "text" as const };
const post = (book: string) => ({ book, page: 1, checked: "text" as const });

const fan = (
  section: AsWeaponRow["section"],
  name: string,
  heat: number,
  [short, medium, long, extreme]: readonly [number, number | null, number | null, number | null],
  tc: boolean,
  notes: string[],
  builtInRounds = false,
  cite: AsWeaponRow["cite"] = SAMPSON,
): AsWeaponRow => ({ tech: "is", section, name, heat, short, medium, long, extreme, tc, notes, cite, checked: "text", ...(builtInRounds ? { builtInRounds: true } : {}) });

/** Our rows, keyed like the book's by `tech/name`; the names keep clear of the book's (the Sampson Heavy Flamer is not the canon Heavy Flamer). */
export const FAN_AS_WEAPON_TABLE: AsWeaponRow[] = [
  // Grenades: damage in the hex where they land / 10; range 0/2/4/6 reaches Medium, the Demolition Charge's 0/1/2/3 only Short.
  fan("ballistic", "Mini-Grenade", 0, [0.75, 0.75, null, null], false, [], true),
  fan("ballistic", "Mech Grenade", 0, [1.5, 1.5, null, null], false, [], true),
  fan("ballistic", "Demolition Charge", 0, [0.4, null, null, null], false, [], true),
  // EMP cannons: no damage; their heat to the target is on the heat table below.
  fan("energy", "Small EMP Cannon", 4, [0, 0, null, null], true, ["Heat"]),
  fan("energy", "Medium EMP Cannon", 6, [0, 0, null, null], true, ["Heat"]),
  fan("energy", "Large EMP Cannon", 8, [0, 0, 0, null], true, ["Heat"]),
  // Flamers: 6, 10 and 20 damage, ranges 2/4/6, 4/8/12 and 3/6/9; no targeting computer, as the canon flamers.
  fan("energy", "Medium Flamer", 7, [0.6, 0.6, null, null], false, ["Heat"]),
  fan("energy", "Sampson Heavy Flamer", 16, [1, 1, null, null], false, ["Heat"]),
  fan("energy", "Block Clearer Ultra-Heavy Flamer", 24, [2, 2, null, null], false, ["Heat"]),
  // Ultra PPC: 50 damage at 10/30/75, so every bracket, a quarter of it (5 x 0.25); 25 heat a shot, a quarter of it.
  fan("energy", "Ultra PPC", 6.25, [1.25, 1.25, 1.25, 1.25], true, []),
  // Beam Cannon: 3 damage at 7/14/21, heat 7.
  fan("energy", "Beam Cannon", 7, [0.3, 0.3, 0.3, null], true, [], false, post(BEAM_CANNON_CITE.book)),
  // Mech Busters: 15 damage, minimum 1, 2/6/18 (Short x 11/12); 30 damage, minimum 2, 3/8/22 (Short x 0.83, as the Gauss Rifle).
  fan("ballistic", "Light Mech Buster Assault Cannon", 8, [1.375, 1.5, 1.5, null], true, []),
  fan("ballistic", "Heavy Mech Buster Assault Cannon", 15, [2.49, 3, 3, null], true, []),
  // Pleiades autocannons: 12 damage at 4/8/12; light 10 at 4/8/12 and 20 at 2/4/6; rotary 4 x 10 and 4 x 20 at the same ranges, heat 6 x 3 and 6 x 7.
  fan("ballistic", "Autocannon/12", 4, [1.2, 1.2, null, null], true, ["AC"], false, post(PLEIADES_AC12)),
  fan("ballistic", "Light Autocannon/10", 3, [1, 1, null, null], true, ["AC"], false, post(PLEIADES_AUTOCANNONS)),
  fan("ballistic", "Light Autocannon/20", 7, [2, 2, null, null], true, ["AC"], false, post(PLEIADES_AUTOCANNONS)),
  fan("ballistic", "Rotary Autocannon/10", 18, [4, 4, null, null], true, [], false, post(PLEIADES_AUTOCANNONS)),
  fan("ballistic", "Rotary Autocannon/20", 42, [8, 8, null, null], true, [], false, post(PLEIADES_AUTOCANNONS)),
  // The vehicle recoilless rifle: 3 damage at 2/4/6, as the canon Light Rifle's 0.3. Its 2D6 against infantry has no Alpha Strike rule.
  fan("ballistic", "Vehicle-Mounted Recoilless Rifle", 0, [0.3, 0.3, null, null], true, [], false, post(PLEIADES_GRAB_BAG)),
  // The Clan rotaries of the old Solaris7 site: 4 x 10 at 6/12/18 and 4 x 20 at 4/8/12, heat 6 x 3 and 6 x 7. A one-shot launcher counts a tenth, as a rocket launcher does.
  { ...fan("ballistic", "Rotary Autocannon/10", 18, [4, 4, 4, null], true, [], false, post(CLAN_ROTARY_CITE.book)), tech: "clan" },
  { ...fan("ballistic", "Rotary Autocannon/20", 42, [8, 8, null, null], true, [], false, post(CLAN_ROTARY_CITE.book)), tech: "clan" },
  fan("missile", "Disposable Thunderbolt", 0, [0.029, 0.05, 0.05, null], false, ["Indirect Fire"], true, post(ONE_SHOT_THUNDERBOLT_CITE.book)),
  // A one-shot SRM 2: a tenth of the book's SRM 2 (0.2 at Short and Medium), and no heat.
  fan("missile", "SRM 2 (one-shot)", 0, [0.02, 0.02, null, null], false, [], true, { ...ONE_SHOT.standard.cite, checked: "text" as const }),
  // The same tenth for the improved one-shot Clan SRM 4 (0.6 at Short and Medium).
  { ...fan("missile", "SRM 4 (one-shot)", 0, [0.06, 0.06, null, null], false, [], true, { ...ONE_SHOT.improved.cite, checked: "text" as const }), tech: "clan" },
  // And for the improved one-shot Clan Streak LRM 5 (0.5 at Short, Medium and Long).
  { ...fan("missile", "Streak LRM 5 (one-shot)", 0, [0.05, 0.05, 0.05, null], false, [], true, { ...ONE_SHOT.improved.cite, checked: "text" as const }), tech: "clan" },
  // The two of Technical Readout 2830: 25 damage at 2/4/7 with a minimum of 1, and 50 at 2/4/8.
  { ...fan("ballistic", "Assault Gauss Rifle", 2, [2.292, 2.5, null, null], true, [], false, post(CLAN_2830_CITE.book)), tech: "clan" },
  { ...fan("ballistic", "Heavy Assault Autocannon/50", 30, [5, 5, null, null], true, [], false, post(CLAN_2830_CITE.book)), tech: "clan" },
  // The Hedgehog of Dragon's Hobbies: 10 damage at 2/4/6, no heat, both tech bases alike.
  fan("ballistic", "Hedgehog", 0, [1, 1, null, null], false, [], false, post(HEDGEHOG_CITE.book)),
  { ...fan("ballistic", "Hedgehog", 0, [1, 1, null, null], false, [], false, post(HEDGEHOG_CITE.book)), tech: "clan" },
  // Captain's two weapons: 16 damage at 5/10/15, and 50 at 11/22/33 with a minimum of 10.
  fan("energy", "Inner Sphere Heavy Laser", 16, [1.6, 1.6, null, null], true, [], false, post(IS_HEAVY_LASER_CITE.book)),
  fan("ballistic", "Railgun", 5, [0.833, 5, 5, 5], true, [], false, post(CAPTAIN_RAILGUN_CITE.book)),
  // The Rail Gun of Nuts & Bolts: 14 damage at 5/8/12.
  fan("ballistic", "Rail Gun", 1, [1.4, 1.4, null, null], true, [], false, post(RAIL_GUN_CITE.book)),
  // Damage Inc.: an Ultra at 1.5 times its damage and twice its heat, a Streak at all of its missiles, a pulse weapon at 1.1.
  fan("ballistic", "Ultra Gauss Cannon", 2, [1.875, 2.25, 2.25, null], true, [], false, post(DAMAGE_INC_CITE.book)),
  fan("ballistic", "Ultra Caseless AC/2", 2, [0.225, 0.3, 0.3, 0.3], true, [], false, post(DAMAGE_INC_CITE.book)),
  fan("ballistic", "Ultra Caseless AC/5", 2, [0.5625, 0.75, 0.75, null], true, [], false, post(DAMAGE_INC_CITE.book)),
  fan("ballistic", "Ultra Caseless AC/10", 6, [1.5, 1.5, null, null], true, [], false, post(DAMAGE_INC_CITE.book)),
  fan("ballistic", "Ultra Caseless AC/20", 14, [3, 3, null, null], true, [], false, post(DAMAGE_INC_CITE.book)),
  // Mordel forum: Gau-88A (4 damage at 6/12/18), and the Bolters (3, 5 and 7 damage, no heat as a heat sink).
  fan("ballistic", "Gau-88A Avenger", 6, [0.4, 0.4, 0.4, null], true, [], false, post(GAU_88A_CITE.book)),
  fan("ballistic", "Bolter Light", 0, [0.3, 0.3, null, null], false, [], false, post(BOLTER_CITE.book)),
  fan("ballistic", "Bolter Medium", 0, [0.5, 0.5, null, null], false, [], false, post(BOLTER_CITE.book)),
  fan("ballistic", "Bolter Heavy", 0, [0.7, 0.7, null, null], false, [], false, post(BOLTER_CITE.book)),
  // Dragonfire: 8 damage at most (SRM 4's 0.6), range 4/8/12, heat 8, and it adds heat to the target.
  fan("missile", "Dragonfire", 8, [0.6, 0.6, null, null], false, ["Heat"], false, post(DRAGONFIRE_CITE.book)),
  ...([[10, 4], [20, 6], [30, 10], [40, 12]] as const).map(([n, heat]): AsWeaponRow => fan("missile", `Streak MRM ${String(n)}`, heat, [n / 10, n / 10, null, null], false, [], false, post(DAMAGE_INC_CITE.book))),
  fan("energy", "Pulse PPC", 8, [0.99, 1.32, null, null], true, [], false, post(DAMAGE_INC_CITE.book)),
  fan("energy", "ER Pulse PPC", 13, [1.32, 1.32, 1.32, null], true, [], false, post(DAMAGE_INC_CITE.book)),
  // The Gauss Bear: the CWLL at the 6.3 points its cluster roll averages, and the 1.1 of a pulse laser.
  { ...fan("energy", "Continuous Wave Large Laser", 12, [0.693, 0.693, 0.693, null], false, [], false, post(GAUSS_BEAR_CITE.book)), tech: "clan" },
  { ...fan("energy", "Light PPC (Star Adder)", 10, [1, 1, 1, null], true, [], false, post(GAUSS_BEAR_CITE.book)), tech: "clan" },
  // Froggie's BattleTech Page: the CB-PPC and the Dead Eye by their standard mode, a Compact LRM at the 0.6 of an LRM, all with a minimum of 3 but the lasers.
  fan("energy", "Continuous Beam PPC", 15, [0.75, 1, 1, null], true, [], false, post(CB_PPC_CITE.book)),
  fan("energy", "Dead Eye Large Laser", 8, [0.8, 0.8, null, null], true, [], false, post(DEAD_EYE_CITE.book)),
  { ...fan("energy", "Dead Eye Large Laser", 8, [0.8, 0.8, 0.8, null], true, [], false, post(DEAD_EYE_CITE.book)), tech: "clan" },
  ...COMPACT_LRM_SIZES.map((n): AsWeaponRow => fan("missile", `Compact LRM ${String(n)}`, 2 + (2 * n) / 5, [(n * 9) / 200, (n * 6) / 100, (n * 6) / 100, null], false, [], false, post(COMPACT_LRM_CITE.book))),
  // Orion Aerospace: the Laser Cannon's 15 at 8/17/25, with a minimum of 5 (Short x 0.58).
  fan("energy", "Laser Cannon", 16, [0.87, 1.5, 1.5, null], true, [], false, post(LASER_CANNON_CITE.book)),
  // The video games' weapons: a COIL at its standing damage, the PPC-X's 15 at the 0.63 of a cluster weapon.
  fan("energy", "COIL-S", 2, [0.3, null, null, null], true, [], false, post(COIL_CITE.book)),
  fan("energy", "COIL-M", 4, [0.5, 0.5, null, null], true, [], false, post(COIL_CITE.book)),
  fan("energy", "COIL-L", 9, [0.7, 0.7, null, null], true, [], false, post(COIL_CITE.book)),
  fan("energy", "PPC-X", 10, [0.945, 0.945, null, null], false, [], false, post(PPC_X_CITE.book)),
  // MekTek (data/mektek-gear.ts).
  fan("ballistic", "Gauss Gun (MekTek)", 3, [0.6, 0.6, null, null], true, [], false, post(MEKTEK_CITE.book)),
  fan("energy", "Disruptor (MekTek)", 5, [0.6, 0.6, null, null], true, [], false, post(MEKTEK_CITE.book)),
  fan("ballistic", "Large Auto-Flechette Shotgun (MekTek)", 0, [0.9, 0.9, null, null], true, [], false, post(MEKTEK_CITE.book)),
  fan("ballistic", "Grenade Launcher (MekTek)", 0, [0.2, null, null, null], true, [], false, post(MEKTEK_CITE.book)),
  fan("energy", "Fusion Cannon (MekTek)", 5, [0.75, 1, 1, null], true, [], false, post(MEKTEK_CITE.book)),
  fan("ballistic", "Small Auto-Flechette Shotgun (MekTek)", 0, [0.6, null, null, null], true, [], false, post(MEKTEK_CITE.book)),
  fan("missile", "Medium Range Missile 4 (MekTek)", 3, [0.3, 0.3, null, null], false, [], false, post(MEKTEK_CITE.book)),
  fan("missile", "Medium Range Missile 6 (MekTek)", 3, [0.4, 0.4, null, null], false, [], false, post(MEKTEK_CITE.book)),
  fan("missile", "Medium Range Missile 8 (MekTek)", 3, [0.6, 0.6, null, null], false, [], false, post(MEKTEK_CITE.book)),
  fan("missile", "Heavy Missile 4 (MekTek)", 4, [0.9, 1.2, 1.2, null], false, [], false, post(MEKTEK_CITE.book)),
  fan("missile", "Heavy Missile 2 (MekTek)", 4, [0.9, 1.2, 1.2, null], false, [], false, post(MEKTEK_CITE.book)),
  fan("missile", "Heavy Missile 1 (MekTek)", 4, [0.675, 0.9, 0.9, null], false, [], false, post(MEKTEK_CITE.book)),
  // Future Wars (data/future-wars-gear.ts): six beams as an SRM 6's missiles; the Kin's guns at the damage of each bracket; what fires once at a tenth.
  // Two autocannons each; the Hell Borer at half for every other turn and 0.46 for +3 to hit; the flamer at 0.69 for its penalties; the Penetrator Launcher as the Kin's missile.
  fan("missile", "Penetrator Launcher", 0, [0.15, 0.45, 0.35, 0.25], false, [], false, post(FUTURE_WARS_3_CITE.book)),
  fan("ballistic", "Hell Borer", 20, [0.15, 0.92, 0.92, 0.92], true, [], false, post(FUTURE_WARS_7_CITE.book)),
  fan("ballistic", "Rapid Fire Autocannon/2", 2, [0.267, 0.4, 0.4, null], true, [], false, post(FUTURE_WARS_9_CITE.book)),
  fan("ballistic", "Rapid Fire Autocannon/5", 2, [0.75, 1, null, null], true, [], false, post(FUTURE_WARS_9_CITE.book)),
  fan("ballistic", "Rapid Fire Autocannon/10", 6, [2, 2, null, null], true, [], false, post(FUTURE_WARS_9_CITE.book)),
  fan("ballistic", "Rapid Fire Autocannon/20", 14, [4, 4, null, null], true, [], false, post(FUTURE_WARS_9_CITE.book)),
  fan("energy", "Long Range Flamer", 8, [0.48, 0.48, null, null], true, ["Heat"], false, post(FUTURE_WARS_9_CITE.book)),
  fan("energy", "Gatling Laser", 4, [0.8, 0.8, null, null], true, [], false, post(FUTURE_WARS_8_CITE.book)),
  { ...fan("energy", "Medium Sonic Gun (Kin)", 4, [1.05, 0.7, 0.35, null], true, [], false, post(FUTURE_WARS_25_CITE.book)), tech: "clan" },
  { ...fan("energy", "Small Sonic Gun (Kin)", 2, [0.7, 0.175, null, null], true, [], false, post(FUTURE_WARS_25_CITE.book)), tech: "clan" },
  { ...fan("energy", "Medium Plasma Cannon (Kin)", 8, [1, 0.9, 0.5, null], true, [], false, post(FUTURE_WARS_25_CITE.book)), tech: "clan" },
  { ...fan("energy", "Small Plasma Cannon (Kin)", 4, [0.6, 0.5, null, null], true, [], false, post(FUTURE_WARS_25_CITE.book)), tech: "clan" },
  { ...fan("missile", "M-15 Missile (Kin)", 1, [0.15, 0.15, 0.15, 0.15], false, [], true, post(FUTURE_WARS_25_CITE.book)), tech: "clan" },
  { ...fan("missile", "M-40 Missile (Kin)", 3, [0.4, 0.4, 0.4, 0.4], false, [], true, post(FUTURE_WARS_25_CITE.book)), tech: "clan" },
  { ...fan("missile", "Penetrator Missile (Kin)", 0, [0.045, 0.045, 0.035, 0.025], false, [], true, post(FUTURE_WARS_25_CITE.book)), tech: "clan" },
  // Izzy193's: a COIL's damage grows with the range (data/izzy193-weapons.ts), at the 1.1 of a weapon with -1 to hit.
  fan("energy", "COIL-L (Izzy193)", 4, [0.33, 0.825, null, null], true, [], false, post(IZZY193_CITE.book)),
  fan("energy", "COIL-M (Izzy193)", 8, [0.44, 1.1, null, null], true, [], false, post(IZZY193_CITE.book)),
  fan("energy", "COIL-H (Izzy193)", 12, [0.55, 1.375, null, null], true, [], false, post(IZZY193_CITE.book)),
  fan("energy", "Assault Laser (Izzy193)", 15, [1.5, 1.5, null, null], true, [], false, post(IZZY193_CITE.book)),
  // What players added by hand to the Heavy Metal programs (data/heavy-metal-gear.ts).
  ...HEAVY_METAL_AS_ROWS,
  // The old site's Custom Weaponry: built the same way, scaled from the canon weapon each is most like (docs/solaris7-weapons-figures.md).
  ...SOLARIS7_AS_ROWS.map((r): AsWeaponRow => ({ ...fan(r.section, r.name, r.heat, [r.short, r.medium, r.long, r.extreme], r.tc, [...r.notes], false, post(SOLARIS7_WEAPONS_BOOK)), tech: r.tech })),
];

/** Abilities our fan-made equipment earns, as the book's equipment table (p. 117 on) gives them for canon items. The Stealth Cloak acts as an Angel
 * ECM suite even when off (AECM), and while on no weapon may fire at the craft in space and fire at it in the atmosphere is at +4: Stealth (STL). */
export interface FanEquipmentSpecial {
  codes: string[];
  ids: string[];
  because: string;
  cite: { book: string; page: number; checked: "text" };
  /** The ability is written with how many the unit carries. */
  counted?: true;
  /** The ability is written with this number; entries that share a code write all theirs, as BAC5/10. */
  value?: string;
}

/* The codes that are not the book's (SCRM, BSD, ASD, DMB, DMS, DMC, XTUR, and GEJ below) are ours: data/as-fan-abilities.ts names and explains them. */
export const FAN_EQUIPMENT_SPECIALS: FanEquipmentSpecial[] = [
  { codes: ["AECM", "STL"], ids: ["stealth-cloak-is"], because: "a Sampson Stealth Cloak (an Angel ECM suite even when off; stealth while on)", cite: SAMPSON },
  { codes: ["SCRM"], ids: ["ammo-screamer-narc-pods-is"], because: "Screamer pods for its Narc launcher", cite: SAMPSON },
  { codes: ["BSD"], ids: ["basic-spider-drone-is"], because: "basic Spider drones", cite: SAMPSON, counted: true },
  { codes: ["ASD"], ids: ["advanced-spider-drone-is"], because: "advanced Spider drones", cite: SAMPSON, counted: true },
  { codes: ["DMB"], ids: ["spider-drone-bomb-module-is"], because: "bomb modules for its drones", cite: SAMPSON, counted: true },
  { codes: ["DMS"], ids: ["spider-drone-sensor-module-is"], because: "sensor modules for its drones", cite: SAMPSON, counted: true },
  { codes: ["DMC"], ids: ["spider-drone-courier-module-is"], because: "courier modules for its drones", cite: SAMPSON, counted: true },
  { codes: ["XTUR"], ids: [...EXTENDABLE_TURRET_IDS], because: "an extendable turret (Thunder's idea)", cite: { book: EXTENDABLE_TURRET_BOOK, page: 1, checked: "text" } },
  // The vehicles of the old Solaris7 armories (data/solaris7-vehicle-gear.ts). Sealing also earns SOA with an engine that needs no air (rules/as-convert-vehicle.ts).
  { codes: ["RCN"], ids: ["advanced-optical-probe-is"], because: "an Advanced Optical Probe", cite: { book: OPTICAL_PROBE_CITE.book, page: 1, checked: "text" } },
  { codes: ["RCN"], ids: ["recon-pod-is"], because: "a Recon Pod", cite: post(RECON_POD_CITE.book) },
  { codes: ["SEAL"], ids: ["vehicle-environmental-sealing-is"], because: "environmental sealing", cite: { book: VEHICLE_SEALING_CITE.book, page: 1, checked: "text" } },
  // The Heavy Metal designers' electronics (data/heavy-metal-gear.ts), as the book has the official item each works as.
  { codes: ["BH", "RCN"], ids: ["hm-bloodhound-probe-8-hex-clan", "hm-bloodhound-probe-9-hex-clan"], because: "a Bloodhound Probe", cite: post(HEAVY_METAL_CITE.book) },
  { codes: ["PRB", "RCN"], ids: ["hm-hawkeye-active-probe-clan"], because: "a Hawkeye Active Probe", cite: post(HEAVY_METAL_CITE.book) },
  { codes: ["ECM"], ids: ["hm-light-ecm-suite-is"], because: "a Light ECM Suite that works as a Guardian", cite: post(HEAVY_METAL_CITE.book) },
  { codes: ["PRB", "ECM", "RCN"], ids: ["hm-wolf-watchdog-ecm-clan"], because: "a Wolf Watchdog ECM (ECM suite and probe)", cite: post(HEAVY_METAL_CITE.book) },
  { codes: ["INARC"], ids: ["hm-inarc-launcher-clan"], because: "an improved Narc launcher", cite: post(HEAVY_METAL_CITE.book) },
  // Pleiades Mechworks. The personal ECM suite works in its own hex only: the book's Light ECM, "ECM with a 2-inch bubble".
  { codes: ["LECM"], ids: ["personal-ecm-suite-is"], because: "a \"Personal\" ECM Suite (ECM in its own hex only)", cite: post(PLEIADES_PERSONAL_ECM) },
  { codes: ["AAF"], ids: ["advanced-ammunition-feed-is"], because: "an Advanced Ammunition Feed", cite: post(PLEIADES_AMMO_FEED) },
  { codes: ["BSF"], ids: ["blue-saviour-dispersion-field-is"], because: "a Blue Saviour Dispersion Field", cite: post(PLEIADES_BLUE_SAVIOUR) },
  { codes: ["ALC"], ids: ["alcyone-targeting-system-is"], because: "an Alcyone Targeting System on a launcher", cite: post(PLEIADES_ALCYONE) },
  ...["2", "5", "10", "12", "20"].map((size): FanEquipmentSpecial => ({ codes: ["BAC"], ids: [`ammo-boosted-ac-${size}-is`], because: "boosted rounds for its autocannons", cite: post(PLEIADES_BOOSTED_AMMO), value: size })),
  { codes: ["SPF"], ids: ["ammo-spitfire-lrm-is"], because: "Spitfire rounds for its LRMs", cite: post(PLEIADES_GRAB_BAG) },
  { codes: ["BEE"], ids: ["ammo-beehive-lrm-is"], because: "Beehive rounds for its LRMs", cite: post(PLEIADES_GRAB_BAG) },
  { codes: ["RDL"], ids: ["recon-drone-is"], because: "Recon Drone launchers", cite: post(PLEIADES_GRAB_BAG), counted: true },
  { codes: ["ASL"], ids: ["assault-smoke-launcher-is"], because: "Assault Smoke Launchers", cite: post(PLEIADES_SMOKE_LAUNCHER), counted: true },
  { codes: ["JHS"], ids: ["sr1-heat-sink-is"], because: "SR-1 heat sinks it can jettison", cite: post(PLEIADES_SR1), counted: true },
  { codes: ["HRR"], ids: ["rac-10-is"], because: "the recoil of its Rotary Autocannon/10", cite: post(PLEIADES_AUTOCANNONS) },
  { codes: ["SRR"], ids: ["rac-20-is"], because: "the recoil of its Rotary Autocannon/20", cite: post(PLEIADES_AUTOCANNONS) },
  { codes: ["TAG"], ids: ["heavy-tag-is", "improved-heavy-tag-is"], because: "a Heavy TAG or Improved Heavy TAG", cite: post(HEAVY_TAG_CITE.book) },
];

/** Ground-effect jump jets (rules/as-convert-fan-gear.ts): the page lets a 'Mech of up to 75 tons move up to triple its Jumping MP along the ground. */
export const GROUND_EFFECT = { id: "ground-effect-jump-jets-is", code: "GEJ", maxTons: 75, times: 3, cite: SAMPSON } as const;

/** Our items that count as explosive components (so the unit has no ENE): the grenades, which a critical hit sets off, the drones' bombs, and two of
 * Pleiades' items whose posts make a critical hit a 5-point explosion (the Blue Saviour while it is on, an unfired smoke launcher). */
export const FAN_EXPLOSIVE_IDS: readonly string[] = ["mini-grenade-is", "mech-grenade-is", "demolition-charge-is", "spider-drone-bomb-module-is", "blue-saviour-dispersion-field-is", "assault-smoke-launcher-is"];

/** Our rounds that feed any LRM and count as its shots. The book does not say how special munitions count; for our own rounds we do. */
export const FAN_LRM_AMMO_IDS: readonly string[] = ["ammo-spitfire-lrm-is", "ammo-beehive-lrm-is"];

/** More ammunition rows that feed an autocannon: an improved one fires the standard rounds, and the boosted rounds fit every standard, improved
 * or 12 bore (the post bars only light autocannons). */
export function fanAmmoIds(weaponId: string): string[] {
  if (weaponId === "gauss-rifle-is") return ["ammo-gauss-rifle-penetrator-is"]; // the Penetrator round of a Solaris7 article
  const [, improved, bore] = /^(improved-)?ac-(2|5|10|12|20)-is$/.exec(weaponId) ?? [];
  if (bore === undefined) return [];
  const standard = improved === undefined;
  return [
    ...(standard ? [] : [`ammo-ac-${bore}-is`, `ammo-ac-${bore}-half-is`]),
    `ammo-boosted-ac-${bore}-is`,
    ...(standard ? [`ammo-long-range-ac-${bore}-is`] : []),
    ...(standard && bore !== "20" ? [`ammo-hibf-ac-${bore}-is`] : []),
  ];
}

/** Which row each fan-made catalog weapon uses: one of ours, or for Pleiades' improved weapons the standard weapon's row in the book. */
export const FAN_WEAPON_ROW_OF: { id: string; tech: "is" | "clan"; name: string }[] = [
  { id: "mini-grenade-is", tech: "is", name: "Mini-Grenade" },
  { id: "mech-grenade-is", tech: "is", name: "Mech Grenade" },
  { id: "demolition-charge-is", tech: "is", name: "Demolition Charge" },
  { id: "small-emp-cannon-is", tech: "is", name: "Small EMP Cannon" },
  { id: "medium-emp-cannon-is", tech: "is", name: "Medium EMP Cannon" },
  { id: "large-emp-cannon-is", tech: "is", name: "Large EMP Cannon" },
  { id: "medium-flamer-is", tech: "is", name: "Medium Flamer" },
  { id: "sampson-heavy-flamer-is", tech: "is", name: "Sampson Heavy Flamer" },
  { id: "block-clearer-ultra-heavy-flamer-is", tech: "is", name: "Block Clearer Ultra-Heavy Flamer" },
  { id: "ultra-ppc-is", tech: "is", name: "Ultra PPC" },
  { id: "mech-buster-light-is", tech: "is", name: "Light Mech Buster Assault Cannon" },
  { id: "mech-buster-heavy-is", tech: "is", name: "Heavy Mech Buster Assault Cannon" },
  { id: "improved-large-laser-is", tech: "is", name: "Large Laser" },
  { id: "improved-ppc-is", tech: "is", name: "PPC" },
  { id: "improved-ac-2-is", tech: "is", name: "Autocannon/2" },
  { id: "improved-ac-5-is", tech: "is", name: "Autocannon/5" },
  { id: "improved-ac-10-is", tech: "is", name: "Autocannon/10" },
  { id: "improved-ac-20-is", tech: "is", name: "Autocannon/20" },
  { id: "ac-12-is", tech: "is", name: "Autocannon/12" },
  { id: "light-ac-10-is", tech: "is", name: "Light Autocannon/10" },
  { id: "light-ac-20-is", tech: "is", name: "Light Autocannon/20" },
  { id: "rac-10-is", tech: "is", name: "Rotary Autocannon/10" },
  { id: "rac-20-is", tech: "is", name: "Rotary Autocannon/20" },
  { id: "recoilless-rifle-vehicle-is", tech: "is", name: "Vehicle-Mounted Recoilless Rifle" },
  { id: "rotary-ac-10-clan", tech: "clan", name: "Rotary Autocannon/10" },
  { id: "rotary-ac-20-clan", tech: "clan", name: "Rotary Autocannon/20" },
  { id: "thunderbolt-5-one-shot-is", tech: "is", name: "Disposable Thunderbolt" },
  { id: "srm-2-os-is", tech: "is", name: "SRM 2 (one-shot)" },
  { id: "srm-4-ios-clan", tech: "clan", name: "SRM 4 (one-shot)" },
  { id: "streak-lrm-5-ios-clan", tech: "clan", name: "Streak LRM 5 (one-shot)" },
  { id: "rail-gun-is", tech: "is", name: "Rail Gun" },
  { id: "inner-sphere-heavy-laser-is", tech: "is", name: "Inner Sphere Heavy Laser" },
  { id: "captain-railgun-is", tech: "is", name: "Railgun" },
  { id: "support-weapon-mount-is", tech: "is", name: "Support Weapon Mount" },
  { id: ASSAULT_GAUSS_ID, tech: "clan", name: "Assault Gauss Rifle" },
  { id: HAAC_ID, tech: "clan", name: "Heavy Assault Autocannon/50" },
  { id: GAA_22_ID, tech: "is", name: "Autocannon/2" },
  { id: `${HEDGEHOG_ID}-is`, tech: "is", name: "Hedgehog" },
  { id: `${HEDGEHOG_ID}-clan`, tech: "clan", name: "Hedgehog" },
  { id: "ultra-gauss-cannon-is", tech: "is", name: "Ultra Gauss Cannon" },
  ...[2, 5, 10, 20].map((n) => ({ id: `ultra-caseless-ac-${String(n)}-is`, tech: "is" as const, name: `Ultra Caseless AC/${String(n)}` })),
  ...[10, 20, 30, 40].map((n) => ({ id: `streak-mrm-${String(n)}-is`, tech: "is" as const, name: `Streak MRM ${String(n)}` })),
  { id: "pulse-ppc-is", tech: "is", name: "Pulse PPC" },
  { id: "er-pulse-ppc-is", tech: "is", name: "ER Pulse PPC" },
  { id: "continuous-wave-large-laser-clan", tech: "clan", name: "Continuous Wave Large Laser" },
  { id: "star-adder-light-ppc-clan", tech: "clan", name: "Light PPC (Star Adder)" },
  { id: "continuous-beam-ppc-is", tech: "is", name: "Continuous Beam PPC" },
  { id: "dead-eye-large-laser-is", tech: "is", name: "Dead Eye Large Laser" },
  { id: "dead-eye-large-laser-clan", tech: "clan", name: "Dead Eye Large Laser" },
  ...COMPACT_LRM_SIZES.map((n) => ({ id: `compact-lrm-${String(n)}-is`, tech: "is" as const, name: `Compact LRM ${String(n)}` })),
  { id: "laser-cannon-is", tech: "is", name: "Laser Cannon" },
  { id: "coil-s-is", tech: "is", name: "COIL-S" },
  { id: "coil-m-is", tech: "is", name: "COIL-M" },
  { id: "coil-l-is", tech: "is", name: "COIL-L" },
  { id: "ppc-x-is", tech: "is", name: "PPC-X" },
  { id: "penetrator-launcher-is", tech: "is", name: "Penetrator Launcher" },
  { id: "hell-borer-is", tech: "is", name: "Hell Borer" },
  { id: "rapid-fire-ac-2-is", tech: "is", name: "Rapid Fire Autocannon/2" },
  { id: "rapid-fire-ac-5-is", tech: "is", name: "Rapid Fire Autocannon/5" },
  { id: "rapid-fire-ac-10-is", tech: "is", name: "Rapid Fire Autocannon/10" },
  { id: "rapid-fire-ac-20-is", tech: "is", name: "Rapid Fire Autocannon/20" },
  { id: "long-range-flamer-is", tech: "is", name: "Long Range Flamer" },
  { id: "mektek-gauss-gun-is", tech: "is", name: "Gauss Gun (MekTek)" },
  { id: "mektek-disruptor-is", tech: "is", name: "Disruptor (MekTek)" },
  { id: "mektek-large-afs-is", tech: "is", name: "Large Auto-Flechette Shotgun (MekTek)" },
  { id: "mektek-grenade-launcher-is", tech: "is", name: "Grenade Launcher (MekTek)" },
  { id: "mektek-fusion-cannon-is", tech: "is", name: "Fusion Cannon (MekTek)" },
  { id: "mektek-small-afs-is", tech: "is", name: "Small Auto-Flechette Shotgun (MekTek)" },
  { id: "mektek-mrm-4-is", tech: "is", name: "Medium Range Missile 4 (MekTek)" },
  { id: "mektek-mrm-6-is", tech: "is", name: "Medium Range Missile 6 (MekTek)" },
  { id: "mektek-mrm-8-is", tech: "is", name: "Medium Range Missile 8 (MekTek)" },
  { id: "mektek-heavy-missile-4-is", tech: "is", name: "Heavy Missile 4 (MekTek)" },
  { id: "mektek-heavy-missile-2-is", tech: "is", name: "Heavy Missile 2 (MekTek)" },
  { id: "mektek-heavy-missile-1-is", tech: "is", name: "Heavy Missile 1 (MekTek)" },
  { id: "gatling-laser-is", tech: "is", name: "Gatling Laser" },
  { id: "kin-sonic-gun-medium-clan", tech: "clan", name: "Medium Sonic Gun (Kin)" },
  { id: "kin-sonic-gun-small-clan", tech: "clan", name: "Small Sonic Gun (Kin)" },
  { id: "kin-plasma-cannon-medium-clan", tech: "clan", name: "Medium Plasma Cannon (Kin)" },
  { id: "kin-plasma-cannon-small-clan", tech: "clan", name: "Small Plasma Cannon (Kin)" },
  { id: "kin-missile-m-15-clan", tech: "clan", name: "M-15 Missile (Kin)" },
  { id: "kin-missile-m-40-clan", tech: "clan", name: "M-40 Missile (Kin)" },
  { id: "kin-penetrator-missile-clan", tech: "clan", name: "Penetrator Missile (Kin)" },
  { id: "coil-light-is", tech: "is", name: "COIL-L (Izzy193)" },
  { id: "coil-medium-is", tech: "is", name: "COIL-M (Izzy193)" },
  { id: "coil-heavy-is", tech: "is", name: "COIL-H (Izzy193)" },
  { id: "silk-road-assault-laser-is", tech: "is", name: "Assault Laser (Izzy193)" },
  { id: "beam-cannon-is", tech: "is", name: "Beam Cannon" },
  { id: "gau-88a-avenger-is", tech: "is", name: "Gau-88A Avenger" },
  { id: "bolter-light-is", tech: "is", name: "Bolter Light" },
  { id: "bolter-medium-is", tech: "is", name: "Bolter Medium" },
  { id: "bolter-heavy-is", tech: "is", name: "Bolter Heavy" },
  { id: "dragonfire-is", tech: "is", name: "Dragonfire" },
  ...HEAVY_METAL_AS_ROW_OF,
  ...SOLARIS7_AS_ROW_OF,
];

/** Our lines of the Heat-Generating Weaponry Table (p. 124): the heat each puts on its target at Short, Medium and Long, where its range reaches. */
export const FAN_HEAT_WEAPONS: Record<string, [number, number, number]> = {
  "Small EMP Cannon": [5, 5, 0],
  "Medium EMP Cannon": [8, 8, 0],
  "Large EMP Cannon": [12, 12, 12],
  "Medium Flamer": [4, 4, 0],
  "Sampson Heavy Flamer": [7, 7, 0],
  "Block Clearer Ultra-Heavy Flamer": [13, 13, 0],
};
