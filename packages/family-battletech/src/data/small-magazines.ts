// Fan designs of four sources that have ended, each with one to six: the free e-zines BattleTec (issue 6), Argent Fire (volume 2, issue 2) and Xolara (its one issue), which Sarna keeps, and the
// Dropship Irregulars' pages on the site of Pryde Rock Industries, saved by the Internet Archive. They are recovered here for others and ask their makers to tell us if they should go.
// Not here: Argent Fire's Sunder SD1-OX, which is official; the Irregulars' Snow Raven LAM and Johnny, which are in the app from elsewhere; and their Cheetah CHT-1RS-MS, weighed to the kilogram
// around two reciprocating saws that no book has. Mordel.net's designs called Hunchback HBK-5D have other weapons.
import { DEFAULT_AERO_EDITION } from "./aero";
import { MEKTEK_POSTS } from "./mektek-gear";
import type { LiveFighter } from "./live-aero";
import type { LiveMechRow, LiveMechSite } from "./live-mechs";

const AT_SARNA = "The magazine has ended; Sarna's Downloads have a copy.";
export const BATTLETEC_SITE: LiveMechSite = { id: "battletec", maker: "BattleTec", gone: true, recovered: `It was in issue 6 of BattleTec, a free e-zine of about 2000 and 2001. ${AT_SARNA}` };
export const ARGENT_FIRE_SITE: LiveMechSite = { id: "argent-fire", maker: "Argent Fire", gone: true, recovered: `It was in volume 2, issue 2 of the e-zine Argent Fire, in 2006. ${AT_SARNA}` };
export const XOLARA_SITE: LiveMechSite = { id: "xolara", maker: "Xolara", gone: true, recovered: `It was in the one issue of the e-zine Xolara, in June 2002. ${AT_SARNA}` };
export const IRREGULARS_SITE: LiveMechSite = {
  id: "dropship_irregulars", maker: "Dropship Irregulars", gone: true,
  recovered: "It was on the Dropship Irregulars' pages of pryderockindustries.com. That site is gone; the Internet Archive has a copy.",
};
/** Its maker's blog looks back on it, and that is what we link (data/mektek-gear.ts). */
export const MEKTEK_SITE: LiveMechSite = { id: "mektek", maker: "MekTek", edition: "total-warfare", gone: true, recovered: "Its maker, Ashley Pollard, looks back on issue 2 of MekTek, a British fan magazine of 1988, on their blog. The design was in that issue, and we read it in the copy at Sarna.net, which Ashley did not give permission to post." };
const PDF = "https://www.sarna.net/files/info/media/magazines/";
const IRREGULARS = "http://www.pryderockindustries.com/downloads/creative/dropship_irregulars/";
const HUNTER = `${PDF}battletec_issue_06.pdf`;
const LAM = "The newest rules do not let a Land-Air 'Mech have XL engine and endo steel, so ours is built under the older book and has no Alpha Strike card.";

/** Of MekTek's three, the ones without arms, by the magazine's own rule. */
export const ARMLESS_MECHS: ReadonlySet<string> = new Set(["mektek-speedy"]);
const PLACES = "The magazine leaves the places of its weapons to the players, so they are ours, and so is the year: it says only that the Succession Wars are over.";
const OWN_GUNS = "weapons of the magazine's first issue";

export const SMALL_MAGAZINE_MECHS: readonly LiveMechRow[] = [
  ["battletec-hd1-hntr", "Head Hunter", "HD1-HNTR", 60, BATTLETEC_SITE, HUNTER, undefined, "Its vibro hatchet is a hatchet here, by its weight. The sheet places two of its six jump jets; the places of the others are ours."],
  ["battletec-hd1-hntr-c", "Head Hunter", "HD1-HNTR-C", 60, BATTLETEC_SITE, HUNTER, undefined, "Its article describes it: stealth armor and a large pulse laser in place of three jump jets, the myomer and two medium pulse lasers."],
  ["battletec-hd1-hntr-d", "Head Hunter", "HD1-HNTR-D", 60, BATTLETEC_SITE, HUNTER, undefined, "Its article describes it: a targeting computer in place of the Guardian ECM and half a ton of armor. Where the armor is thinner is our choice."],
  ["mektek-comet", "Comet", "", 60, MEKTEK_SITE, MEKTEK_POSTS[1] ?? "", "Ashley of Paint it Pink", `It has a Disruptor, two Large Auto-Flechette Shotguns and a Grenade Launcher, ${OWN_GUNS}. ${PLACES} It prints 23 grenades in half a ton, and by its own table that is 20.`],
  ["mektek-peacemaker", "Peacemaker", "", 45, MEKTEK_SITE, MEKTEK_POSTS[1] ?? "", "Ashley of Paint it Pink", `Its Gauss Gun is one of the ${OWN_GUNS}. ${PLACES} Its table leaves half a ton unused.`, 0.5],
  ["mektek-speedy", "Speedy", "", 35, MEKTEK_SITE, MEKTEK_POSTS[1] ?? "", "Ashley of Paint it Pink", `It has no arms, by the magazine's own rule for 'Mechs of up to 55 tons: a hit on an arm goes to the torso or the leg beside it, and it goes prone by kneeling and can still fire everything. Its Large Auto-Flechette Shotgun is one of the ${OWN_GUNS}. ${PLACES} The magazine also shares the arms' structure among the side torsos and the legs: 11 points each by its rule, though it prints 13 for the torsos. Ours has the 8 that the BattleTech rules give.`],
  ["argent-hbk-5d", "Hunchback", "HBK-5D", 50, ARGENT_FIRE_SITE, `${PDF}argent_fire_volume_2_2.pdf`],
  ["xolara-jwf-1d", "Jagerwolf", "JWF-1D", 65, XOLARA_SITE, `${PDF}xolara0_0.pdf`, "H. G."],
  ["irregulars-arc-00k", "Archer IIC", "ARC-00K", 70, IRREGULARS_SITE, IRREGULARS, undefined, "Its page prints a Battle Value of 2,190, and we count 2,164."],
  ["irregulars-keg-stand", "Defiler", "Keg Stand", 100, { ...IRREGULARS_SITE, joke: true }, IRREGULARS, undefined, "It is a joke, so it is at Unlimited: its beer hold of half a ton and its mini fridge of a quarter ton are one ton of cargo here."],
  ["irregulars-shd-wotd1-lam", "Shadow Hawk LAM", "SHD-WOTD1", 55, IRREGULARS_SITE, IRREGULARS, "Fokker", `${LAM} Its page prints a Battle Value of 1,979, and we count 1,427.`],
  ["irregulars-zro-wotd1-lam", "Zero LAM", "ZRO-WOTD1", 50, IRREGULARS_SITE, IRREGULARS, "Medron Pryde", `${LAM} Its page prints a Battle Value of 3,072, and we count 2,021.`],
];
export const SMALL_MAGAZINE_WITHOUT_CARD: readonly string[] = ["irregulars-shd-wotd1-lam", "irregulars-zro-wotd1-lam"];

export const SMALL_MAGAZINE_FIGHTERS: readonly LiveFighter[] = [{
  id: "irregulars-f-94s", chassis: "Stingray", model: "F-94S", site: IRREGULARS_SITE, page: IRREGULARS, by: "Steelfang", techBase: "mixed", edition: DEFAULT_AERO_EDITION, year: 3062, tons: 60, safe: 7, engine: "xl", fuelTons: 5,
  armor: { type: "ferro-aluminum", tons: 12, points: { NO: 75, LW: 50, RW: 50, AF: 40 } }, heatSinks: { type: "double", count: 7 },
  mounts: [["NO", "rotary-ac-5-is"], ["NO", "ammo-rotary-ac-5-is", 3], ["LW", "er-medium-laser-clan"], ["RW", "er-medium-laser-clan"], ["LW", "er-large-laser-clan"], ["RW", "er-large-laser-clan"], ["NO", "case-is"]], bv: 2513,
  remark: "Its page gives the year of the chassis, 3025; ours is that of its rotary autocannon. It prints a Battle Value of 2,284, and we count 2,513.",
}];
