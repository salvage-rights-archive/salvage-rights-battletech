// Fan designs of the magazine Future Wars (data/fanzines.ts), 41 issues that ended in the 1990s: here those of issues 27, 28, 29, 32, 34 and 36, built from the sheets it prints. It is recovered here for others and
// asks its makers to tell us if the designs should go. Not here: the Rook RK-BU3, Rattler RT-L3R, Superhawk SHP-3P, Birdman BDM-1A, Ogre OGR-3E, Ice Man III ICMN-3, Grand Reaver GND-1R, Butterfly and
// Stormbringer STB-3R, which mordel.net has; the Rafael C3 Command HQ, whose 25 items are far over what a vehicle of 75 tons may hold; issue 32's Equalizer, Fire Ant, Patrolman, Pulsar and Rifleman-II, and issue 34's Aggressor, Ripper, Skull Hunter and three Hell Cats, which it has too; issue 32's Garrison, around two AC/30 of the
// magazine's own, and Charger CGR-1H, which jumps farther than it walks; the Cyclops CP-10-Z, which is official; the Thunder TDR-3R, whose Sniper lies over three locations; issue 36's DropShip; and the designs of issue 33, which
// Sarna's Downloads have as files that can be imported.
import type { LiveMechRow, LiveMechSite } from "./live-mechs";
import type { LiveVehicleRow } from "./live-vehicles";

export const FUTURE_WARS_SITE: LiveMechSite = { id: "future-wars", maker: "Future Wars", gone: true, recovered: "It was in the magazine Future Wars, which ended in the 1990s. Sarna's Downloads have a copy." };
/** For a design with extended LRMs, which are in Tactical Operations and not in the magazine's own rules. */
const FUTURE_WARS_NOW: LiveMechSite = { ...FUTURE_WARS_SITE, edition: "total-warfare" };
const pdf = (issue: number): string => `https://www.sarna.net/files/info/media/magazines/future_wars_${String(issue)}.pdf`;
const row = (id: string, issue: number, chassis: string, model: string, tons: number, by?: string, remark?: string, unused?: number, omni?: string, site = FUTURE_WARS_SITE): LiveMechRow =>
  [`fw-${id}`, chassis, model, tons, site, pdf(issue), by, `It is in issue ${String(issue)}.${remark === undefined ? "" : ` ${remark}`}`, unused, omni];
const OTTAWA = "The magazine only describes this one: what each of its weapons is, their places and their ammunition are ours.";
const NO_ARTEMIS = "Its sheet gives its extended LRMs Artemis IV, which the rules do not allow, so ours has none.";
const NEEDLER = "Its table counts its engine half a ton too light, so ours has half a ton less armor.";
const NAGINATA = "The rules give its missile racks a slot more than its sheet does, so its C3 computer is in the other torso here and its right arm has no hand.";

export const FUTURE_WARS_MECHS: readonly LiveMechRow[] = [
  row("arc-6l", 27, "Archer II", "ARC-6L", 85, "D. L.", "The magazine also calls it the Havoc. Its sheet shows about five tons of armor more than its tonnage has room for, so ours has less, placed by us, and some of its ammunition is in its legs."),
  row("awesome-jager", 27, "Awesome Jager", "JM6/AWS", 90, "G. W. D.", "Its sheet shows six points of armor more than its tonnage has room for, so ours has three fewer on each leg. Its article also tells of one with large lasers in place of the medium ones."),
  row("whk-2a1", 27, "Warhawk", "WHK-2A1", 90, "M. J. H.", "It is not the Clans' Warhawk."),
  row("tempest", 27, "Tempest", "", 95, "O. B."),
  row("manslayer-prime", 28, "ManSlayer", "Primary", 45, undefined, undefined, undefined, "fw-manslayer"),
  row("manslayer-a", 28, "ManSlayer", "A", 45, undefined, "Its sheet lists 14 double heat sinks, and its tonnage has room for 12.", 0.5, "fw-manslayer"),
  row("blr-1f", 29, "Toast Master", "BLR-1F", 85, "J. G."),
  row("bzk-3r", 29, "Berserker", "BZK-3R", 60, "P. D.", "Its armor weighs 12 tons, which buys nine points fewer than its table places, so ours has a little less on its arms, legs and center torso."),
  row("blz-r1", 36, "Blazer", "BLZ-R1", 20, undefined, "Its center torso has one point of armor less here, since a 'Mech of its weight cannot carry more."),
  row("first-born", 36, "First Born", "", 60, undefined, "Its sheet leaves out where its targeting computer goes. With one, its tonnage has room for 10 double heat sinks, not the 12 of the sheet."),
  row("fre-nd", 36, "Brimstone", "FRE-ND", 50, undefined, "Its sheet counts its armor a ton too heavy, so a ton is unused here.", 1),
  row("mad-6a", 36, "Marauder III", "MAD-6A", 100, undefined, "Its article gives it nine tons of ammunition, and its sheet has room for six."),
  row("tor-1d", 36, "Tornado", "TOR-1D", 60, "S. I."),
  row("ottawa-prime", 36, "Ottawa", "Primary", 70, "T. M.", "Its sheet leaves the places of its weapons open, so ours are our own.", 0.5, "fw-ottawa"),
  row("ottawa-a", 36, "Ottawa", "Alpha", 70, "T. M.", OTTAWA, 1.5, "fw-ottawa"),
  row("ottawa-b", 36, "Ottawa", "Bravo", 70, "T. M.", OTTAWA, 0.5, "fw-ottawa"),
  row("ottawa-c", 36, "Ottawa", "Charlie", 70, "T. M.", OTTAWA, 0.5, "fw-ottawa"),
  row("ottawa-d", 36, "Ottawa", "Delta", 70, "T. M.", OTTAWA, 0.5, "fw-ottawa"),
  row("swb-1b", 32, "Swashbuckler", "SWB-1B", 45, "V. E.", "It jumps with strap-on boosters of the magazine's own rules, which weigh nothing and are dropped after use; ours walks and runs only."),
  row("clm-5r", 32, "Claymore", "CLM-5R", 60, "V. E.", "Two of its points of armor are on each leg instead of each side torso, which has no room for them. Its sheet leaves 3 tons unused.", 3),
  row("cmd-70", 32, "Commander", "CMD-70", 70, "V. E.", "Its cruise missile launcher is the magazine's own; the Arrow IV has the same weight, size and ammunition, so ours has that. Its table counts more tons than a 'Mech of its weight may have; ours has the ferro-fibrous armor of its sheet, 12 tons of it."),
  row("bl-8d", 32, "Blade", "BL-8D", 75, "J. W.", "Its article gives it the 375 engine that its speed needs, and its table a lighter one; with the right one its armor is a ton less. It has no room left for the triple-strength myomer of its article."),
  row("sting-a1", 32, "Bushmaster", "STING-A1", 100, "R. A.", "Its table calls its engine extra-light, but its sheet shows a standard one, and with that it weighs 100 tons exactly."),
  row("pgs-100tko", 32, "Pugilist", "PGS-100TKO", 45, undefined, "Its sheet leaves 3.5 tons unused.", 3.5),
  row("blr-3sc", 34, "BattleMaster", "BLR-3SC", 85, "G. D.", `Its record sheet calls it the BLR-5D. ${NO_ARTEMIS} That leaves a ton unused.`, 1, undefined, FUTURE_WARS_NOW),
  row("blr-3mc", 34, "BattleMaster", "BLR-3MC", 85, "G. D.", "Its article describes it. The places of its weapons, its four jump jets and its two more heat sinks are ours."),
  row("ndr-3l", 34, "Needler", "NDR-3L", 20, "V. E.", NEEDLER),
  row("ndr-3e", 34, "Needler", "NDR-3E", 20, "V. E.", `Its article describes it: medium lasers for the pulse lasers, a second small laser and Guardian ECM. ${NEEDLER}`),
  row("ndr-3c", 34, "Needler", "NDR-3C", 20, "V. E.", `Its article describes it: two medium lasers, Guardian ECM and a C3 slave unit. ${NEEDLER}`),
  row("ngt-5d", 34, "Naginata", "NGT-5D", 95, "B. S.", `${NO_ARTEMIS} That leaves 3 tons unused. ${NAGINATA}`, 3, undefined, FUTURE_WARS_NOW),
  row("ngt-5e", 34, "Naginata", "NGT-5E", 95, "B. S.", `Its article describes it: three medium lasers in place of the Artemis IV systems. ${NAGINATA}`, undefined, undefined, FUTURE_WARS_NOW),
];
const tank = (id: string, chassis: string, model: string, tons: number, remark: string): LiveVehicleRow => [`fw-${id}`, chassis, model, tons, `It is in issue 28. ${remark}`, pdf(28), undefined, FUTURE_WARS_SITE];
export const FUTURE_WARS_VEHICLES: readonly LiveVehicleRow[] = [
  tank("montgomery", "Montgomery", "MLRMS", 95, "Its table counts its lasers a ton too heavy; that ton is cargo space here."),
  tank("vengeance", "Vengeance", "Long Tom Carrier", 95, "The rules count its controls and its ECM a ton and a half heavier than its table does, and its table places more armor than its tons buy, so ours has 170 points, placed by us."),
  tank("jericho", "Jericho", "MAMS", 80, "Its three Arrow IV launchers have 45 missiles."),
];
