// Fan designs of the magazine Future Wars (data/fanzines.ts), 41 issues that ended in the 1990s: here those of issues 27, 28, 29 and 36, built from the sheets it prints. It is recovered here for others and
// asks its makers to tell us if the designs should go. Not here: the Rook RK-BU3, Rattler RT-L3R, Superhawk SHP-3P, Birdman BDM-1A, Ogre OGR-3E, Ice Man III ICMN-3, Grand Reaver GND-1R, Butterfly and
// Stormbringer STB-3R, which mordel.net has; the Rafael C3 Command HQ, whose 25 items are far over what a vehicle of 75 tons may hold; the Cyclops CP-10-Z, which is official; the Thunder TDR-3R, whose Sniper lies over three locations; issue 36's DropShip; and the designs of issue 33, which
// Sarna's Downloads have as files that can be imported.
import type { LiveMechRow, LiveMechSite } from "./live-mechs";
import type { LiveVehicleRow } from "./live-vehicles";

export const FUTURE_WARS_SITE: LiveMechSite = { id: "future-wars", maker: "Future Wars", gone: true, recovered: "It was in the magazine Future Wars, which ended in the 1990s. Sarna's Downloads have a copy." };
const pdf = (issue: number): string => `https://www.sarna.net/files/info/media/magazines/future_wars_${String(issue)}.pdf`;
const row = (id: string, issue: number, chassis: string, model: string, tons: number, by?: string, remark?: string, unused?: number, omni?: string): LiveMechRow =>
  [`fw-${id}`, chassis, model, tons, FUTURE_WARS_SITE, pdf(issue), by, `It is in issue ${String(issue)}.${remark === undefined ? "" : ` ${remark}`}`, unused, omni];
const OTTAWA = "The magazine only describes this one: what each of its weapons is, their places and their ammunition are ours.";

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
];
const tank = (id: string, chassis: string, model: string, tons: number, remark: string): LiveVehicleRow => [`fw-${id}`, chassis, model, tons, `It is in issue 28. ${remark}`, pdf(28), undefined, FUTURE_WARS_SITE];
export const FUTURE_WARS_VEHICLES: readonly LiveVehicleRow[] = [
  tank("montgomery", "Montgomery", "MLRMS", 95, "Its table counts its lasers a ton too heavy; that ton is cargo space here."),
  tank("vengeance", "Vengeance", "Long Tom Carrier", 95, "The rules count its controls and its ECM a ton and a half heavier than its table does, and its table places more armor than its tons buy, so ours has 170 points, placed by us."),
  tank("jericho", "Jericho", "MAMS", 80, "Its three Arrow IV launchers have 45 missiles."),
];
