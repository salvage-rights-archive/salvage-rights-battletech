// The machines of the Kapteyn Universe, an alternate history of the Fourth Succession War on Our BattleTech: its two CISA yearbooks, Year in Review 3023 (Revised) and 3024. The books may be
// reproduced free of charge as long as CISA is named (3023, page 6; read 2026-12-30). Built from their tables, with credit and a link, and none of their story kept.
// Not here: 3024's Mongoose MON-67 and Griffin GRF-1M, which are official.
import type { LiveMechRow, LiveMechSite } from "./live-mechs";
import type { LiveVehicleRow } from "./live-vehicles";

export const KAPTEYN_SITE: LiveMechSite = { id: "ourbattletech", maker: "Our BattleTech" };
const Y3023 = "https://web.archive.org/web/20221202194935/https://ourbattletech.com/kapteyn/downloads/CISA_YIR_3023_Revised.pdf";
const Y3024 = "https://web.archive.org/web/20221202204651/https://ourbattletech.com/kapteyn/downloads/CISA_YIR_3024.pdf";
const BY = "M. A.";
const IN_3023 = "It is in the book CISA Year in Review 3023 of the Kapteyn Universe.";
const IN_3024 = "It is in the book CISA Year in Review 3024 of the Kapteyn Universe.";
const TOLD = "The book has a table for the SAN-01C only and tells of this one in a sentence or two:";

export const KAPTEYN_MECHS: readonly LiveMechRow[] = [
  ["kapteyn-san-01a", "San Andreas", "SAN-01A", 100, KAPTEYN_SITE, Y3023, BY, `${IN_3023} ${TOLD} an engine of 400, one class 10 autocannon and two tons of armor less than the next. The three medium lasers, the places and the ammunition are ours, and half a ton is unused.`, 0.5],
  ["kapteyn-san-01b", "San Andreas", "SAN-01B", 100, KAPTEYN_SITE, Y3023, BY, `${IN_3023} ${TOLD} an engine of 300, a class 20 autocannon and two of class 10, a minute's worth of ammunition and 16 tons of armor. The places are ours, and so are its 17 heat sinks, which are what weight is left.`],
  ["kapteyn-san-01c", "San Andreas", "SAN-01C", 100, KAPTEYN_SITE, Y3023, BY, IN_3023],
  ["kapteyn-san-01d", "San Andreas", "SAN-01D", 100, KAPTEYN_SITE, Y3023, BY, `${IN_3023} ${TOLD} no laser to the rear, a heat sink more, and a little armor moved from the arms to the legs. We moved two points on each side.`],
  ["kapteyn-san-01e", "San Andreas", "SAN-01E", 100, KAPTEYN_SITE, Y3023, BY, `${IN_3023} ${TOLD} two heat sinks fewer and a second medium laser in each arm.`],
  ["kapteyn-kgc-1l", "King Crab", "KGC-1L", 100, KAPTEYN_SITE, Y3024, BY, `${IN_3024} It is a King Crab with class 10 autocannons and twice the ammunition.`],
  ["kapteyn-ym-1a", "Yumi", "YM-1A", 35, KAPTEYN_SITE, Y3024, BY, IN_3024],
  ["kapteyn-frb-2a", "Firebee", "FRB-2A", 35, KAPTEYN_SITE, Y3024, BY, `${IN_3024} Its table is that of the official FRB-2E, but its text gives it one SRM 4 in place of the four SRM 2s, and ours follows the text. The two tons that this leaves are two more heat sinks, which is our choice.`],
];

export const KAPTEYN_VEHICLES: readonly LiveVehicleRow[] = [
  ["kapteyn-cor-1b", "Corbie", "COR-1B", 25, IN_3024, Y3024, BY, KAPTEYN_SITE],
  ["kapteyn-moh-1c", "Mohican", "MOH-1C", 25, `${IN_3024} Its table prints wrong weights for its engine and its launchers. With the right ones it is a ton too heavy, so ours has one ton of SRM 6 ammunition and not two.`, Y3024, BY, KAPTEYN_SITE],
  ["kapteyn-sml-2a", "Smilodon", "SML-2A", 40, `${IN_3024} Its table leaves out the shielding that the rules ask of a fusion engine in a vehicle, 3 tons, so ours has 8 tons of armor and not 11, thinner on every side alike.`, Y3024, BY, KAPTEYN_SITE],
];
