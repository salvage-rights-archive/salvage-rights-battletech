// The machines of Wieczorek's Archers and Kampfgruppe Wieczorek (data/forum-forces.ts), and the hovercraft of Sorenson Dynamics, from topics of battletech.com's fan boards.
// The owner read each topic by hand on 2026-12-29 and gave us its figures (AGENTS.md, "Before you take anything from a web site"): the wording here is ours. Light index only; what
// each is made of is in the digests of the live vehicles and 'Mechs. The two "base" Goblins of topic 79344 are not here: they leave their guns out, and each finished version is.
import type { LiveMechRow, LiveMechSite } from "./live-mechs";
import type { LiveVehicleRow } from "./live-vehicles";

export const BATTLETECH_FORUM: LiveMechSite = { id: "battletech_forum", maker: "BattleTech forum", edition: "total-warfare" };
const topic = (id: number): string => `https://www.battletech.com/forums/index.php/topic,${String(id)}.0.html`;
const VERSION = "The topic describes this version in a sentence and gives its Battle Value, but no sheet; the sheet here is worked out from that.";
const HOVER = "It is of its maker's own alternate universe, the Golden Lion, where Sorenson Dynamics of Torrence builds it; it is no official unit.";
const hover = (id: string, chassis: string, remark: string): LiveVehicleRow => [`forum-sorenson-${id}`, chassis, "", 41, `${HOVER} ${remark}`, topic(87260), "AlphaMirage", BATTLETECH_FORUM];
const tank = (id: string, model: string, remark?: string, by = "ANS Kamas P81", from = 79344, chassis = "Goblin", tons = 45): LiveVehicleRow => [`forum-${id}`, chassis, model, tons, remark, topic(from), by, BATTLETECH_FORUM];

export const FORUM_VEHICLES: readonly LiveVehicleRow[] = [
  hover("falcon", "Falcon Hover Tank", "The first of its line: a well-armored scout with a sensor dispenser at the rear."),
  hover("peregrine", "Peregrine Hover Tank", "The Falcon's hull with a fusion engine and a PPC."),
  hover("kestrel", "Kestrel Hover Tank", "The Peregrine with a large laser and a second launcher in place of its PPC."),
  hover("pelican", "Pelican GEV Transport", "A fast carrier for one jump platoon."),
  tank("goblin-wieczorek", "Wieczorek", "It carries a Clan laser and a squad of battle armor."),
  tank("goblin-wieczorek-pulse", "Wieczorek (Pulse)", VERSION),
  tank("goblin-wieczorek-is", "Wieczorek (Inner Sphere)", VERSION),
  tank("goblin-wieczorek-clan", "Wieczorek (Clan)", VERSION),
  tank("goblin-engineer", "Engineering Vehicle", "A backhoe in the turret, a bulldozer in front and two lift hoists at the rear."),
  tank("goblin-isv-wieczorek", "ISV Wieczorek", "The Infantry Support Vehicle of 3053 with a Clan pulse laser and room for a squad of battle armor."),
  tank("goblin-isv-wieczorek-snppc", "ISV Wieczorek (Snub-Nose PPC)", VERSION),
  tank("goblin-isv-cerv", "ISV Combat Engineer/Recovery", "Its sheet gives it a ton of anti-missile ammunition and no anti-missile system, and no ammunition for its machine gun; we read that ton as the machine gun's. That makes its Battle Value 690; the sheet says 689."),
  tank("goblin-isv-cerv-mines", "ISV Combat Engineer/Recovery (Minesweeper)", `${VERSION} Its ton of ammunition is the machine gun's, as on the other one, which makes its Battle Value one point more than the topic's 641.`),
  tank("goblin-isv-arrow", "ISV Arrow", "It has no turret; its launcher faces the rear, as on its sheet."),
  tank("goblin-isv-aa", "ISV Antiaircraft"),
  tank("goblin-isv-aa-upgrade", "ISV Antiaircraft Upgrade"),
  tank("goblin-isv-urban-1", "ISV Urban Combat Tank", "A prototype, by its maker's story. Its sheet prints a Battle Value of 680, two more than we count."),
  tank("goblin-isv-urban-2", "ISV Urban Combat Tank 2"),
  tank("goblin-isv-urban-2-srm", "ISV Urban Combat Tank 2 (SRM)", VERSION),
  tank("goblin-isv-urban-3", "ISV Urban Combat Tank 3"),
  tank("goblin-isv-command", "ISV Command", `The official Infantry Support Vehicle with two tons of its infantry bay given to communications equipment. ${VERSION}`),
  tank("goblin-isv-plasma", "ISV Plasma", "Made to carry one squad of battle armor inside and another outside."),
  tank("goblin-isv-ltac", "ISV Long Tom Cannon", "Five shots, no turret and no infantry."),
  tank("goblin-isv-clan", "ISV Clan"),
  tank("goblin-isv-clan-er", "ISV Clan (Extended Range)", VERSION),
  tank("goblin-iic", "Infantry Support Vehicle", "It carries a Point of Elementals.", undefined, 79344, "Goblin IIC"),
  tank("goblin-fusion-ppc", "Fusion PPC", VERSION),
  tank("goblin-fusion-laser", "Fusion Large Laser", VERSION),
  tank("goblin-fusion-blazer", "Fusion Blazer", VERSION),
  tank("goblin-casemate-ac20", "Fusion Casemate AC/20", `${VERSION} Where the topic leaves out where a weapon goes, that is our choice.`),
  tank("goblin-casemate-thumper", "Fusion Casemate Thumper", `${VERSION} Where the topic leaves out where a weapon goes, that is our choice.`),
  tank("goblin-casemate-field-base", "Fusion Casemate Mobile Field Base", VERSION),
  tank("goblin-recovery", "Recovery Vehicle", "Four lift hoists at the rear and ten tons of cargo.", "Daryk", 79436),
  tank("goblin-recovery-ff", "Recovery Vehicle (Ferro-Fibrous)", `ANS Kamas P81's version of Daryk's recovery vehicle, for Kampfgruppe Wieczorek. ${VERSION}`, "Daryk and ANS Kamas P81", 79436),
  tank("heavy-recovery-tracked", "(Tracked)", "It hauls a 'Mech of up to 95 tons over rough ground and through light woods.", undefined, 79436, "Heavy BattleMech Recovery Vehicle", 70),
  tank("ferret-artillery-scout", "Artillery Scout", "Taron Storm had the idea. It hides behind a hill, looks over it for the artillery, and sets down a squad of motorized infantry to do the same.", "ANS Kamas P81 and Taron Storm", 79430, "Ferret Light Scout VTOL", 5),
  tank("ferret-artillery-scout-sensors", "Artillery Scout (Sensors)", "Daryk's suggestion in the same topic: a foot squad and a remote sensor dispenser in place of the motorized squad. The topic gives no sheet and no Battle Value for it, so both are ours.", "Daryk, ANS Kamas P81 and Taron Storm", 79430, "Ferret Light Scout VTOL", 5),
];

export const FORUM_MECHS: readonly LiveMechRow[] = [
  ["forum-arc-tac", "Archer", "ARC-TAC", 70, BATTLETECH_FORUM, topic(72633), "Daryk", "It trades its missiles for two Thumper cannons."],
  ["forum-arc-ltac", "Archer", "ARC-LTAC", 70, BATTLETECH_FORUM, topic(72633), "Daryk", "One Long Tom cannon, shared between its left torso and left arm."],
];
