// Fan designs of the magazine Future Wars (data/fanzines.ts), 41 issues that ended in the 1990s: here those of issues 11 to 22, 26 to 32 and 34 to 40, built from the sheets it prints. It is recovered here for others and
// asks its makers to tell us if the designs should go. Not here: the Alliance ALI-1A, Screaming Hawk SCR-1A and Zulu Z4-6, the Rook RK-BU3, Toast Master BLR-1F, Sphinx SPN-9X, Cavalier CAV-5L, Blood Tiger, Rattler RT-L3R, Superhawk SHP-3P, Birdman BDM-1A, Ogre OGR-3E, Ice Man III ICMN-3, Grand Reaver GND-1R, Butterfly and
// Stormbringer STB-3R, which mordel.net has; the Rafael C3 Command HQ, whose 25 items are far over what a vehicle of 75 tons may hold; issue 32's Equalizer, Fire Ant, Patrolman, Pulsar and Rifleman-II, issue 31's three fighters, which are in mex-aero.ts; issue 34's Aggressor, Ripper, Skull Hunter and three Hell Cats, which it has too; issue 32's Garrison, around two AC/30 of the
// magazine's own, and Charger CGR-1H, which jumps farther than it walks; the Cyclops CP-10-Z, which is official; the Thunder TDR-3R, whose Sniper lies over three locations; issue 36's DropShip; issue 30's Strider and Firecracker, issue 35's Gremlin GMN-1, issue 37's Catapult II CAT-3 and Awesome III AWS-10A and issue 38's Dark Phoenix and HellRaiser Mk-3, which it has; issue 11's three Super Mechs of 125 and 150 tons and issue 12's Amhurst, whose frames weigh half of what the rules ask; its Catapult CPLT-CK, which is the official CPLT-K2 with a wrong weight; issue 12's Broad Jump and Velcro Fly, which wait for the magazine's Gatling laser; issue 14's Marauder 2, TPA-2 and 1-1-1, which have a sheet without readable armor; issue 41's six, whose armor no copy at hand shows clearly.
// Issue 17's Raven RVN-1A turns into a hovercraft; 18's Super Hawk is on mordel.net; 21's Stryker STH-1B and Wolf's Wolfhound have no readable armor and Natasha's Dashi is official; 22's Mech Pecker waits for the Penetrator missile. The designs of issue 33
// Sarna's Downloads have as files that can be imported.
import { DEFAULT_AERO_EDITION } from "./aero";
import type { AeroPlace } from "./aero-ready-made";
import type { LiveFighter } from "./live-aero";
import type { LiveMechRow, LiveMechSite } from "./live-mechs";
import type { LiveVehicleRow } from "./live-vehicles";

export const FUTURE_WARS_SITE: LiveMechSite = { id: "future-wars", maker: "Future Wars", gone: true, recovered: "It was in the magazine Future Wars, which ended in the 1990s. Sarna's Downloads have a copy." };
/** For a design with extended LRMs, which are in Tactical Operations and not in the magazine's own rules. */
const FUTURE_WARS_NOW: LiveMechSite = { ...FUTURE_WARS_SITE, edition: "total-warfare" };
const pdf = (issue: number): string => `https://www.sarna.net/files/info/media/magazines/future_wars_${String(issue)}.pdf`;
const row = (id: string, issue: number, chassis: string, model: string, tons: number, by?: string, remark?: string, unused?: number, omni?: string, site = FUTURE_WARS_SITE): LiveMechRow =>
  [`fw-${id}`, chassis, model, tons, site, pdf(issue), by, `It is in issue ${String(issue)}.${remark === undefined ? "" : ` ${remark}`}`, unused, omni];
const OTTAWA = "The magazine only describes this one: what each of its weapons is, their places and their ammunition are ours.";
const GARRISON = "It is one of the magazine's older 'Mechs that a Clan garrison refitted with its own gear, sent in without a name.";
const LABYRINTH = "Its table counts 192 points of armor but places only 177, and ours has what it places.";
const FRACTIONS = "The magazine counts the tons of its engine and its frame in quarters, and the rules round them up, so ours has half a ton less armor.";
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
  row("clm-5r", 32, "Claymore", "CLM-5R", 60, "V. E.", "Two of its points of armor are on each leg instead of each side torso, which has no room for them. Its sheet leaves 3 tons unused by its own count; its parts leave 4.", 3),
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
  row("chimera", 26, "Chimera", "C.H.MR.A", 55, "G. T.", "Its table forgets the weight of its jump jets, so ours has 13 heat sinks, not 15."),
  row("chimera-lasers", 26, "Chimera", "C.H.MR.A (medium lasers for machine guns)", 55, "G. T.", "Its article describes it, with a heat sink more; there is no weight left for that one once its jump jets are counted.", 0.5),
  row("chimera-noracks", 26, "Chimera", "C.H.MR.A (medium lasers for SRMs)", 55, "G. T.", "Its article describes it. The ton that the exchange saves is a heat sink here."),
  row("chimera-ii", 26, "Chimera", "II", 55, "G. T.", "Its article describes it: an extra-light engine, double heat sinks, a second large laser and a longer jump. The place of the laser is ours."),
  row("hl-1", 26, "Hot Head", "HL-1", 65, "D. R.", "It jumps farther than it walks, which took improved jump jets, so ours has those and a later year. Its table counts its engine seven tons too heavy.", 0.5, undefined, FUTURE_WARS_NOW),
  row("manslayer-65", 26, "Manslayer", "", 65, undefined, "Its three Cluster Guns are the magazine's own: six machine guns and two small lasers each, fired with one roll. Ours has the same guns, fired one by one, and leaves out the Cluster Sensor.", 1),
  row("mrn-1", 26, "Morning Star", "MRN-1 STR", 70, "H. B."),
  row("cnq-4r", 26, "Conquistador", "CNQ-4R", 75, "M. H.", "Its autocannon do not fit beside its extra-light engine, so each has part of itself in the arm."),
  row("sfn-t5", 26, "Storm Front", "SFN-T5", 70, "P. J. D.", "Its sheet leaves 1.5 tons unused.", 1.5),
  row("nhk-4", 26, "NightHawk", "NHK-4", 60, "M. H."),
  row("lpr-3m", 26, "Loper", "LPR-3M", 75, "P. J. D.", "It walks on four legs. Its sheet leaves 2 tons unused and does not say where its jump jets are, so their places are ours.", 2),
  row("killer-rabbit", 26, "Killer Rabbit", "", 25, "J. D. L."),
  row("ms-on", 31, "Monsoon", "MS-ON", 75, undefined, "Its torso has more armor than the rules allow, so ours has less there and more on its legs. A ton of its Gauss ammunition was the magazine's own, harder-hitting and shorter in range; here it is common ammunition.", 0.5),
  row("glaive", 39, "Glaive", "", 70, "B. U."),
  row("nec-bw1", 39, "Necromancer", "NEC-BW1", 100, "B. W."),
  row("nec-tm2", 39, "Necromancer", "NEC-TM2", 100, "B. W.", "Its article describes it: three more double heat sinks in place of the anti-missile system and a CASE."),
  row("nnj-1b", 39, "Ninja", "NNJ-1B", 85, "R. T."),
  row("can-t-penetrate", 39, "Penetrate", "CAN-T", 60, "S. W.", "It has a sword and a Blue Shield against particle cannon, which the magazine took from a scenario book; ours has those of the current rules, and their year.", undefined, undefined, FUTURE_WARS_NOW),
  row("stb-1a", 39, "Shortbow", "STB-1A", 60, "S. I."),
  row("shuriken", 39, "Shuriken", "", 50, "D. B."),
  row("svs-2a", 39, "Silver Saint", "SVS-2A", 65, "D. Br.", "Its sword is of depleted uranium and weighs 5 tons; the common one weighs less, so 1.5 tons are unused here.", 1.5, undefined, FUTURE_WARS_NOW),
  row("spectre-prime", 39, "Spectre", "Prime", 100, "D. B.", "Its hatchet is of the Inner Sphere, so it is under the current rules.", undefined, "fw-spectre", FUTURE_WARS_NOW),
  row("spectre-alpha", 39, "Spectre", "Alpha", 100, "D. B.", undefined, undefined, "fw-spectre", FUTURE_WARS_NOW),
  row("stl-1r", 39, "Stalwart", "STL-1R", 55, "W. J. P."),
  row("stl-2t", 39, "Stalwart", "STL-2T", 55, "W. J. P.", FRACTIONS),
  row("sty-9", 39, "Stingray", "STY-9", 45, "K. R.", FRACTIONS),
  row("trn-0d", 39, "Tornado", "TRN-0D", 60, "W. J. P.", "Its sheet spreads its MASC over the head and both legs; the rules keep it in one place, so ours is in the left torso."),
  row("vgn-6", 39, "Vengeance", "VGN-6", 100, "P. S.", "Its parts add up to 101 tons, so ours has a ton of Gauss ammunition less."),
  row("mon-5n", 40, "Monsoon", "MON-5N", 75, "G. B. and R. C."),
  row("bl-101", 40, "Bloodhound", "BL-101", 55, "G. M.", FRACTIONS),
  row("drg-3n", 40, "Sea Dragon", "DRG-3N", 60, "G. D."),
  row("tj-3b", 40, "Trojan", "TJ-3B", 100, undefined, "It carries infantry in a bay on each arm, which the rules count as cargo. Its flare and smoke pods are the magazine's own and are left out.", 1, undefined, FUTURE_WARS_NOW),
  row("dcmr-2", 37, "Decimator", "DCMR-2", 100, "W. C.", "Its sheet has a CASE in the right arm, which the rules allow only in a torso, so half a ton is unused here.", 0.5),
  row("dvtr-3", 37, "Devestator", "DVTR-3", 100, "W. C.", "Its sheet leaves 3 tons unused by its own count; its parts leave 4. The spelling of its name is the magazine's. All of its heat sinks fit in its engine and side torsos, so none lies over a leg and the torso as on the sheet.", 4),
  row("rifleman-c", 37, "Rifleman", "(c)", 60, undefined, GARRISON),
  row("catapult-c", 37, "Catapult", "(c)", 65, undefined, GARRISON),
  row("thunderbolt-c", 37, "Thunderbolt", "(c)", 65, undefined, GARRISON),
  row("archer-c", 37, "Archer", "(c)", 70, undefined, GARRISON),
  row("warhammer-c", 37, "Warhammer", "(c)", 70, undefined, GARRISON),
  row("marauder-c", 37, "Marauder", "(c)", 75, undefined, `${GARRISON} Its table gives it half a ton more armor than its sheet does; ours follows the table.`),
  row("atlas-c", 37, "Atlas", "(c)", 100, undefined, GARRISON),
  row("black-gorilla-prime", 35, "Black Gorilla", "Prime", 75, "G. W. D.", "Its parts add up to 76 tons, so ours has a ton of LRM ammunition less. Its sheet has no place for its targeting computer; ours is in the right torso.", undefined, "fw-black-gorilla"),
  row("black-gorilla-a", 35, "Black Gorilla", "A", 75, "G. W. D.", "The magazine gives every configuration the same 4-ton targeting computer; the rules set it by the weapons, so this one's weighs 2 tons.", 9, "fw-black-gorilla"),
  row("black-gorilla-b", 35, "Black Gorilla", "B", 75, "G. W. D.", "By its weapons its targeting computer weighs 5 tons, not 4, so ours has a ton of ammunition less.", undefined, "fw-black-gorilla"),
  row("it", 35, "IT", "", 65, "T. W.", "Its sheet and its table do not agree: ours has the 14 medium lasers and 19 heat sinks of the sheet, which fill its 65 tons. The places of its MASC and of three lasers are ours."),
  row("lby-4d", 35, "Labyrinth", "LBY-4D", 60, "G. D.", "Its table counts 192 points of armor but places only 177, and half a ton for a flamer that weighs a ton, so ours has 176 points."),
  row("lby-4d-mg", 35, "Labyrinth", "LBY-4D (machine gun)", 60, "G. D.", `Its article describes it: a machine gun and half a ton of ammunition in place of the flamers. ${LABYRINTH}`, 0.5),
  row("lby-4d-lb", 35, "Labyrinth", "LBY-4D (LB 10-X)", 60, "G. D.", `Its article describes it as a rumor: ferro-fibrous armor, an LB 10-X and a large pulse laser. ${LABYRINTH}`),
  row("vpr-iix", 35, "Viper", "VPR-IIx", 30, "J. K."),
  row("bck-3b", 38, "Backstabber", "BCK-3B", 35, "C. M."),
  row("bht-1", 38, "Bahamut", "BHT-1", 100, "T. M.", "It has half a ton more of Gauss ammunition on its sheet; the rules sell that by the ton.", 0.5),
  row("be-531", 38, "Beli", "BE-531", 75, "E. N. J."),
  row("devastator-clan", 38, "Devastator", "", 90, "J. V."),
  row("hrs-2r", 38, "Hellraiser 2", "HRS-2R", 55, "F. Z."),
  row("sbr-4", 38, "Saber", "SBR-4", 100, "T. N."),
  row("slam-cat-prime", 38, "Slam Cat", "Prime", 85, "T. N.", undefined, undefined, "fw-slam-cat"),
  row("slam-cat-alpha", 38, "Slam Cat", "Alpha", 85, "T. N.", undefined, undefined, "fw-slam-cat"),
  row("slam-cat-beta", 38, "Slam Cat", "Beta", 85, "T. N.", undefined, undefined, "fw-slam-cat"),
  row("t-br1k", 30, "Brick", "T-BR1K", 80, "J. B.", "It mixes Clan heat sinks into an Inner Sphere 'Mech, so it is under the current rules.", undefined, undefined, FUTURE_WARS_NOW),
  row("whm-6m", 12, "Warhammer", "WHM-6M", 70, "C. J. T.", "Its engine is a ton lighter in its table than the rules have it for its speed, so ours has 17 heat sinks and not 18."),
  row("hopper", 12, "Hopper", "HP-1", 15, "H. B.", "It has no arms: in the rules every 'Mech on two legs has them, so ours are bare, with no armor. Its table counts an LRM 5 at half of its weight, so ours has a ton of armor in place of two and a half."),
  row("ht-5", 12, "Hornet", "HT-5", 25, "O. B.", "It has no arms: in the rules every 'Mech on two legs has them, so ours has bare ones. It has more armor on its torso and legs than the rules allow, so a little of it is on its head and arms here."),
  row("mad-7c", 13, "Marauder", "MAD-7C", 75, undefined, "Its table buys 184 points of armor and places 176, and ours has what it places.", 0.5),
  row("grabber", 13, "Grabber", "", 50, "H. B.", "It has more armor than the rules allow its weight, so ours has the 169 points they allow, and 2.5 tons are unused. The hydraulics in its arms, which let it grab and tear, are the magazine's own and are left out.", 2.5),
  row("blaster", 13, "Blaster", "", 75, "H. B.", "The magazine gives it a choice of an SRM 6 or its own Penetrator missile; ours has the SRM 6. Its arms and center torso have more armor than the rules allow, so some of it is on its legs here."),
  row("blower", 13, "Blower", "", 80, "H. B.", "Its table counts its LRMs too light and buys 280 points of armor where it places 216; ours has the 216, with some moved from its arms and side torsos to its legs."),
  row("mauler", 13, "Mauler", "AAB", 100, undefined, "It has 368 points of armor, more than the rules allow any 'Mech of its weight, so ours has the 307 they allow, and 3.5 tons are unused. The place of its eleventh medium laser is ours.", 3.5),
  row("hornet-a59", 14, "Hornet", "A 59", 25),
  row("fire-bee", 14, "Fire Bee", "", 35),
  row("sl-3", 15, "Slicer", "SL-3", 55, "H. B.", "It is a Land-Air 'Mech, so it is under the current rules, the only ones that give it an Alpha Strike card. They round the weight of its conversion gear up, so it has half a ton of armor less.", undefined, undefined, FUTURE_WARS_NOW),
  row("bsg-a", 15, "Boomslang", "BSG-A", 80, "M. S.", "Its table counts its gyro half a ton too light, so ours has half a ton of armor less."),
  row("crh-6r", 16, "Crusher", "CRH-6R", 100, undefined, "Its sheet leaves a ton unused.", 1),
  row("st-1l0", 17, "Stiletto", "ST-1L0", 20, "P. H."),
  row("q-5", 18, "Conqueror", "Q-5", 50, "H. B."),
  row("cbs-iv", 18, "Cerberus", "CBS-IV", 50, "D. H.", "Its side torsos have two points of armor less here, since a 'Mech of its weight cannot carry more."),
  row("avr-2r", 19, "Avenger", "AVR-2R", 55, undefined, "Its table puts its Artemis IV in the right torso; it has to be beside its LRM 5, in the left."),
  row("rfl-4nais", 20, "Rifleman", "RFL-4NAIS", 60, undefined, "Its sheet shows its parts and their places but its armor only as a drawing we cannot read. Its tonnage leaves 12.5 tons for that, one point short of all it may carry, and we placed it."),
  row("sth-1a", 21, "Stryker", "STH-1A", 80, "B. H. and K. L."),
  row("as7-d1", 21, "Atlas II", "AS7-D1", 100, undefined, "Its record sheet calls it the AS-7C."),
  row("lr-100b", 21, "Leviathan", "LR-100B", 100, "D. M."),
  row("dgr-1d", 21, "Dragonar", "DGR-1D", 35, "E. T.", "Its bulkier large laser and the shield it holds are the magazine's own; ours has an ordinary large laser and no shield."),
  row("ach-1a", 22, "Achilles", "ACH-1A", 80, "B. D.", "Its sheet shows its parts and their places but its armor only as a drawing we cannot read. Its tonnage leaves 15.5 tons for that, all it may carry, and how much of it is at the back is ours."),
  row("shd-3a", 22, "Shadow Hawk", "SHD-3A", 55, "W. C.", "Its article calls it the SHD-3H, variant A, and its record sheet the SHD-3A."),
];
/** Torpedo racks have no Battle Value in the magazine's own rules, so this one has no complete card. */
export const FUTURE_WARS_WITHOUT_CARD: readonly string[] = ["fw-drg-3n"];
const HELLFIRE = "Its #, more than a vehicle has room for, are racks of six here, with as many tubes. Its % points of armor are more than the rules allow its weight, so ours has 390, and the tons left are cargo space.";
const tank = (id: string, chassis: string, model: string, tons: number, remark: string, issue = 28, by?: string): LiveVehicleRow => [`fw-${id}`, chassis, model, tons, `It is in issue ${String(issue)}. ${remark}`, pdf(issue), by, FUTURE_WARS_SITE];
export const FUTURE_WARS_VEHICLES: readonly LiveVehicleRow[] = [
  tank("montgomery", "Montgomery", "MLRMS", 95, "Its table counts its lasers a ton too heavy; that ton is cargo space here."),
  tank("vengeance", "Vengeance", "Long Tom Carrier", 95, "The rules count its controls and its ECM a ton and a half heavier than its table does, and its table places more armor than its tons buy, so ours has 170 points, placed by us."),
  tank("jericho", "Jericho", "MAMS", 80, "Its three Arrow IV launchers have 45 missiles."),
  tank("hlf-1a", "Hellfire", "HLF-1A", 100, HELLFIRE.replace("#", "32 racks of two SRMs").replace("%", "440"), 26, "D. R."),
  tank("hlf-1b", "Hellfire", "HLF-1B", 100, HELLFIRE.replace("#", "30 racks of two SRMs").replace("%", "464"), 26, "D. R."),
  tank("tpw-1r", "TripWire", "TPW-1R", 50, "Its table counts its frame at half of its weight, but its total is right.", 26, "P. J. D."),
  tank("gauss-platform", "Gauss Platform", "", 100, "Its table counts its frame at half of its weight and its engine 3 tons heavier than its speed needs, so ours has 2 tons of armor less, 280 points, placed by us.", 35, "K. N."),
  tank("firebird", "Firebird", "H-17f", 30, "Its SRM 2 racks fire infernos. The rules have no room for its small laser at the rear, so ours has half a ton of armor for it.", 12, undefined),
  tank("firebird-annihilator", "Firebird", "Annihilator", 30, "Its article describes it: an AC/20, two tons of ammunition and two tons of armor, placed by us.", 12),
  tank("packrat", "Packrat Scout Car", "", 20, "Its fifth of a ton of jamming gear is the magazine's own and is left out.", 12),
  tank("savanah", "Savanah Scout Car", "", 5, "The rules count its controls a quarter of a ton heavier, so ours has 24 points of armor and not 28.", 12),
  tank("ultra-heavy-transport", "Ultra Heavy Transport", "", 80, "It carries 40 tons.", 14, "K. S."),
  tank("rapid-transport", "Rapid Transport", "", 50, "It carries 20 tons. The magazine has only its record sheet.", 14),
  tank("vt-4", "Mongoose VTOL", "VT-4", 25, "Its three quarters of a ton of electronics are half a ton of cargo here.", 15, "H. B."),
  tank("wr-1a", "Blackfoot", "WR-1A", 30, "", 15, "H. B."),
  tank("rhinosore", "Rhinosore", "", 35, "It carries four tons, or 28 soldiers. Its ram is the magazine's own; its three tons are cargo space here.", 16),
  tank("landraker", "LandRaker", "", 65, "The rules round its engine and its controls up, so half of its ton of cargo is gone.", 16),
  tank("cheetah-vl-1", "Cheetah Transport", "VL-1", 15, "Its quarter of a ton of electronics is left out. It carries two tons.", 17, "H. B."),
  tank("gazelle-gz-5", "Gazelle Transport", "GZ-5", 18, "The rules round its controls and its rotor up, so it carries two and a half tons and not three.", 17, "H. B."),
  tank("gazelle-gz-6", "Gazelle Transport", "GZ-6", 18, "Its article describes it: a ton of electronics and two tons of cargo. The rules round its controls and its rotor up, so half a ton of the cargo is gone. The magazine says only that it carries electronics; we made it communications equipment.", 17, "H. B."),
  tank("gazelle-gz-8", "Gazelle Transport", "GZ-8", 18, "Its article describes it: three tons of electronics and no cargo. The rules round its controls and its rotor up, so ours has two, and half a ton of cargo. The magazine says only that it carries electronics; we made it communications equipment.", 17, "H. B."),
  tank("field-flyer", "Field Flyer", "", 25, "The rules want a fifth of a hovercraft's weight in its engine, 2 tons more than its table has, so ours carries 4 tons and not 6.", 17, "H. B."),
  tank("wild-willey", "Wild Willey APC", "", 35, "The rules have a lighter engine for its speed than its table, so it carries seven tons and not four.", 17, "H. B."),
  tank("the-fly", "The Fly", "", 25, "The rules round its engine up and sell its missiles by the ton, so ours has 48 points of armor and not 64, placed by us.", 22, "H. B."),
  tank("the-killer", "The Killer", "", 30, "", 22, "H. B."),
  tank("katzchen-a", "Katzchen", "A", 35, "It is a variant of the Striker. The rules round its engine and its turret up, so ours has half a ton of armor less.", 22, "J. T."),
  tank("katzchen-b", "Katzchen", "B", 35, "It is a variant of the Striker.", 22, "J. T."),
  tank("pin-pricker", "Pin Pricker", "PP-1", 50, "", 22, "J. B."),
  tank("mini-mac", "Mini Mac", "", 60, "Its table calls its engine a combustion one, but its tons only add up with a fusion engine, so ours has that, and half a ton of armor less.", 22, "H. B."),
  tank("gauss-howitzer", "Gauss Howitzer", "", 100, "Its article gives it five Gauss rifles and its record sheet lists four; ours has the five. The rules round its engine up, so it has 72 points of armor and not 76.", 22, "K. L."),
  tank("lrm-howitzer", "LRM Howitzer", "", 100, "The 2.5 tons that its table leaves over are cargo space here.", 22, "K. L."),
  tank("thumper-ii", "Thumper II", "", 100, "Its two flamers are vehicle flamers with a ton of fuel here, since its engine cannot feed ordinary ones.", 22, "K. S."),
  tank("hammer-anvil", "Hammer and Anvil", "", 100, "", 22, "K. S."),
  tank("big-mac", "Big Mac", "", 100, "Its table counts its frame at half of its weight and its LRMs too light, and half a ton is left for cargo.", 22, "H. B."),
];

const guns = (n: number, place: string): AeroPlace[] => Array.from({ length: n }, () => [place, "medium-laser-is"] as AeroPlace);
export const FUTURE_WARS_FIGHTERS: readonly LiveFighter[] = [
  {
    id: "fw-arg-666", chassis: "Armageddon", model: "ARG-666", site: FUTURE_WARS_SITE, page: pdf(16), source: `Designer unknown. From Future Wars 16, which Sarna.net keeps: ${pdf(16)}.`, edition: DEFAULT_AERO_EDITION, year: 3025, tons: 80, safe: 5, fuelTons: 10,
    armor: { type: "standard", tons: 13.5, points: { NO: 66, LW: 40, RW: 40, AF: 70 } }, heatSinks: { type: "single", count: 29 }, mounts: [...guns(3, "NO"), ...guns(5, "LW"), ...guns(5, "RW")],
    bv: 1486, remark: "Its cockpit armor is on the nose and its fuselage and engine armor on the aft here, as the current rules have it, with one point more than its sheet places. Its source names no year, so ours is a guess.",
  },
];
