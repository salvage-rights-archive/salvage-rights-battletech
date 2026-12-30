// The 'Mechs of MechQuarterly III, a book of new designs that MechForce Germany e.V. printed in 1997, and the variants its articles give in full. That club and its books are gone; Old BattleTech
// keeps a copy, so they are recovered here for others and ask their makers to tell us if they should go. The book names no designer. Not here: its official designs (Javelin JVN-11D, Panther
// PNT-12K, Buccaneer, Wolverine, Toyama, Banshee); the Commando COM-3H, Outlaw OT-1L and Venom SDR-10K, which mordel.net has; the Catapult CPLT-6L, whose Arrow IV leaves too few places for the rest; and a Hunchback with an Ultra autocannon that its article gives no figures for.
import type { LiveMechRow, LiveMechSite } from "./live-mechs";

export const MECHQUARTERLY_SITE: LiveMechSite = {
  id: "mechquarterly", maker: "MechQuarterly", gone: true,
  recovered: "It was printed in 1997 in MechQuarterly III, a book of new 'Mechs by MechForce Germany e.V. That club is gone; Old BattleTech has a copy of the book.",
};
const BOOK = "https://www.oldbattletech.de/img/downloads/zeitschriften/MechQuarterly-III--More-Mechs.pdf";
const row = (id: string, chassis: string, model: string, tons: number, remark?: string): LiveMechRow => [`mechquarterly-${id}`, chassis, model, tons, MECHQUARTERLY_SITE, BOOK, undefined, remark];

export const MECHQUARTERLY_MECHS: readonly LiveMechRow[] = [
  row("mcy-100", "Mercury", "MCY-100", 20, "Its table has three points of armor more than its 3.5 tons buy, so ours has one less on the center torso's rear and on each leg."),
  row("lgn-1a", "Lightning", "LGN-1A", 25),
  row("lgn-1c", "Lightning", "LGN-1C", 25, "Its article describes it: a C3 slave in place of the laser in the head."),
  row("lgn-1l", "Lightning", "LGN-1L", 25, "Its article describes it: one ER large laser in place of the five medium ones. That it sits in the center torso is our choice."),
  row("hsr-600-d", "Hussar", "HSR-600-D", 30, "Its table has one point of armor more than its tons buy, so the center torso's rear has one less here."),
  row("jvn-11k", "Javelin", "JVN-11K", 30, "Its sheet shows no figures for its armor that we could read; ours is that of the JVN-11D, the 'Mech it was made from."),
  row("jvn-12c", "Javelin", "JVN-12C", 30, "The Com Guards' version, which the article describes: four medium lasers and MASC in place of four of the JVN-11D's six Streak launchers. Where they sit is our choice."),
  row("jr7-31-p2", "Rattlesnake", "JR7-31 P2", 35),
  row("vl-6m", "Vulcan", "VL-6M", 40),
  row("fox-4n", "Foxhound", "FOX-4N", 50),
  row("hbk-6a", "Hunchback", "HBK-6A", 50, "Its autocannon reaches from the right torso into the center."),
  row("tds-5s", "Thunderstrike", "TDS-5S", 50),
  row("trb-1d", "Thunderbird", "TRB-1D", 55),
  row("trb-1d-tg", "Thunderbird", "TRB-1D Thunder Griffin", 55, "Its article describes this prototype: an ER PPC and two more heat sinks in place of the large laser, the Streak launchers and their ammunition. Where the sinks sit is our choice."),
  row("drg-1s", "Dragon", "DRG-1S", 60, "Designs on mordel.net with this name carry other weapons."),
  row("bmb-14d", "Bombardier", "BMB-14D", 65, "Word of Blake has used it since the autumn of 3056."),
  row("cplt-l4", "Catapult", "CPLT-L4", 65),
  row("jm8-hk", "JagerMech", "JM8-HK", 65, "In service from the middle of 3056."),
  row("arc-2j", "Archer", "ARC-2J", 70, "House Marik's jumping Archer of the Succession Wars. Designs on mordel.net with this name carry other weapons."),
  row("ctf-4d", "Cataphract", "CTF-4D", 70, "Made from the middle of 3055. Designs on mordel.net with this name carry other weapons."),
  row("exc-b3k", "Excalibur", "EXC-B3K", 70),
  row("ts-1n", "Tsunami", "TS-1N", 80, "It is not the 40-ton Tsunami of Solaris."),
  row("blr-1j", "BattleMaster", "BLR-1J", 85, "The BLR-1J on mordel.net carries other weapons."),
  row("kgp-1", "Kingpin", "KGP-1", 90, "In production from the autumn of 3057. Its table comes to 270 points of armor where its heading has 272; ours has the table's."),
  row("alb-4t", "Albatross", "ALB-4T", 95),
  row("anh-3a1", "Annihilator", "ANH-3A1", 100),
  row("as8-k", "Atlas", "AS8-K (MechQuarterly)", 100, "The book calls it AS8-K. An official Atlas with other weapons has that name, so ours adds the book's."),
  row("trebuchet-c", "Trebuchet IIC", "C", 50, "Clan Jade Falcon's, seen from the end of 3057."),
  row("trebuchet-c2", "Trebuchet IIC", "C2", 50),
  row("trebuchet-c3", "Trebuchet IIC", "C3", 50),
];
