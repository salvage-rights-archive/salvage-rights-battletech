// 'Mechs that sites still online give as text only, with no file our import could read: built here with credit and a link, and none of their story kept. Light index
// only; the unit files are in the Dig Digests (rules/live-mechs.ts). A new site is a line of LIVE_MECH_SITES and its rows.
import { BTBOOKS, BTBOOKS_MECHS, BTBOOKS_WITHOUT_CARD } from "./btbooks-mechs";
import { DRAGONS_TEETH_MECHS } from "./dragons-teeth-mechs";
import { DRAGONS_TEETH } from "./dragons-teeth-ships";
import { HENDERSON, HENDERSON_MECHS, HENDERSON_WITHOUT_CARD } from "./henderson";
import { MAGISTRACY, MAGISTRACY_MECHS, MAGISTRACY_WITHOUT_CARD } from "./magistracy-mechs";
import { FORUM_MECHS } from "./forum-machines";
import { FUTURE_WARS_MECHS, FUTURE_WARS_SITE, FUTURE_WARS_WITHOUT_CARD } from "./future-wars";
import { KAPTEYN_MECHS, KAPTEYN_SITE } from "./kapteyn";
import { ARGENT_FIRE_SITE, BATTLETEC_SITE, IRREGULARS_SITE, MEKTEK_SITE, SMALL_MAGAZINE_MECHS, SMALL_MAGAZINE_WITHOUT_CARD, XOLARA_SITE } from "./small-magazines";
import { SENTINEL_MECHS, SENTINEL_SITE } from "./solaris-sentinel";
import { OUTREACH_MECHS, OUTREACH_SITE } from "./outreach-mechs";
import { MECHQUARTERLY_MECHS, MECHQUARTERLY_SITE } from "./mechquarterly";
import { OLD_BATTLETECH, OLD_BATTLETECH_MECHS } from "./old-battletech-mechs";
import { GERMAN_MAGAZINE_MECHS, GERMAN_MAGAZINE_WITHOUT_CARD, HEAVY_BATTLE_SITE, TERRA_POST_SITE } from "./german-magazines";
import { UBTN_MECHS, UBTN_SITE } from "./ubtn-mechs";
import { NEWSGROUP_MECHS, NEWSGROUP_SITE, NEWSGROUP_WITHOUT_CARD } from "./newsgroup-mechs";
import { PUNTO_NADIR_MECHS, PUNTO_NADIR_SITE } from "./punto-nadir-mechs";
import { CAVALIER, PIRATE_POINT, STORY_MECHS } from "./story-mechs";
import { SARNA_DOWNLOADS, SARNA_STORY_MECHS } from "./sarna-stories";
import { TRO42, TRO42_MECHS, TRO42_WITHOUT_CARD } from "./tro42-mechs";

export const LIVE_MECHS_DIGEST = "site/live-mechs";

export interface LiveMechSite {
  /** The site's id among the recovered sites (data/archaeology-leads.ts). */
  readonly id: string;
  readonly maker: string;
  /** The rules its designs were made for, where they are not Master Rules, Revised. */
  readonly edition?: string;
  /** Its jokes, and designs past what any book allows, which we build at Unlimited. */
  readonly joke?: true;
  /** It is no longer online: its pages are the Internet Archive's copies. */
  readonly gone?: true;
  /** Where its designs were posted first and who keeps them now, on a site whose first home is gone: we recovered them, and ask their makers to tell us if they should go. */
  readonly recovered?: string;
}
export const OPEN_TRO: LiveMechSite = { id: "aanhet", maker: "Denebola's Warriors and Open-TRO" };
const FROGGIE: LiveMechSite = { id: "ajfroggie", maker: "Froggie's BattleTech Page" };
const INTO_THE_FUTURE: LiveMechSite = { id: "battletechfuture", maker: "Battletech Into The Future", edition: "total-warfare" };
const COMSTAR_BLOG: LiveMechSite = { id: "comstar_home_blog", maker: "ComStar blog", edition: "total-warfare" };
const PRIDE: LiveMechSite = { id: "prideanthology", maker: "BattleTech Pride Anthology", edition: "total-warfare" };
export const LIVE_MECH_SITES: readonly LiveMechSite[] = [OPEN_TRO, FROGGIE, INTO_THE_FUTURE, COMSTAR_BLOG, PRIDE, OLD_BATTLETECH, BTBOOKS, TRO42, DRAGONS_TEETH, HENDERSON, SARNA_DOWNLOADS, PIRATE_POINT, CAVALIER, MAGISTRACY, PUNTO_NADIR_SITE, NEWSGROUP_SITE, UBTN_SITE, TERRA_POST_SITE, HEAVY_BATTLE_SITE, MECHQUARTERLY_SITE, OUTREACH_SITE, SENTINEL_SITE, BATTLETEC_SITE, ARGENT_FIRE_SITE, XOLARA_SITE, MEKTEK_SITE, IRREGULARS_SITE, FUTURE_WARS_SITE, KAPTEYN_SITE];

/** [id, chassis, model, tons, site, its page, designer where the page names one, what a player should know of our build, tons its page leaves unused, the OmniMech it is a configuration of] */
export type LiveMechRow = readonly [id: string, chassis: string, model: string, tons: number, site: LiveMechSite, page: string, by?: string, remark?: string, unused?: number, omni?: string];
export const LIVE_MECHS: readonly LiveMechRow[] = [
  ["opentro-bl-9-knt2", "Black Knight", "BL-9-KNT2", 75, OPEN_TRO, "http://games.aanhet.net/bt/mc_bknight.html", undefined, "Its page calls it BL-9-KNT. An official design has that name, so ours has the next number. We gave it the triple-strength myomer of its text and the endo steel of its heading."],
  ["opentro-cda-3t", "Cicada", "CDA-3T", 40, OPEN_TRO, "http://games.aanhet.net/bt/mc_cicade.html"],
  ["opentro-glt-5v", "Guillotine", "GLT-5V", 70, OPEN_TRO, "http://games.aanhet.net/bt/mc_guillotine.html"],
  ["opentro-ind-1r", "Interdictor", "IND-1R", 75, OPEN_TRO, "http://games.aanhet.net/bt/mc_interdict.html"],
  ["opentro-jm6-av", "JagerMech", "JM6-AV", 65, OPEN_TRO, "http://games.aanhet.net/bt/mc_jager.html"],
  ["opentro-kgc-000v", "King Crab", "KGC-000V", 100, OPEN_TRO, "http://games.aanhet.net/bt/mc_kcrab.html"],
  ["opentro-kgc-00v", "King Crab", "KGC-00V", 100, OPEN_TRO, "http://games.aanhet.net/bt/mc_kcrab.html", undefined, "Its page has one point of armor more than its tons buy, so the center torso has one less here."],
  ["opentro-rin-1s", "Rhino", "RIN-1S", 55, OPEN_TRO, "http://games.aanhet.net/bt/mc_rhino.html"],
  ["opentro-shd-5e", "Shadow Hawk", "SHD-5E", 55, OPEN_TRO, "http://games.aanhet.net/bt/mc_shawk.html"],
  ["opentro-shd-5v", "Shadow Hawk", "SHD-5V", 55, OPEN_TRO, "http://games.aanhet.net/bt/mc_shawk.html"],
  ["opentro-spr-5c", "Spector", "SPR-5C", 35, OPEN_TRO, "http://games.aanhet.net/bt/mc_spector.html", undefined, "Its page says its armor is stealthed. The Null Signature System, as on the Spector it was made from, fits its last seven slots, so it has that. The page lists the ECM suite twice, and only one fits its weight."],
  ["opentro-thg-11v", "Thug", "THG-11V", 80, OPEN_TRO, "http://games.aanhet.net/bt/mc_thug.html"],
  ["froggie-hbk-6g", "Hunchback", "HBK-6G", 50, FROGGIE, "http://www.ajfroggie.com/battletech/rgm/hbk-6g.htm", "Simon H. Lee"],
  ["froggie-vtr-10l2", "Victor", "VTR-10L2", 80, FROGGIE, "http://www.ajfroggie.com/battletech/rgm/vtr-10l.htm", "Remora", "Its page calls it VTR-10L. An official design has that name, so ours has the next number. Its page prints a Battle Value of 1,893, and we count 1,879."],
  ["froggie-thunderbolt-iic-3", "Thunderbolt IIC", "3", 65, FROGGIE, "http://www.ajfroggie.com/battletech/rgm/tbolt-iic.htm", "Karl Thurgood", "Its page gives it no number. Official designs have the first two, so ours is the third."],
  ["future-caz-1l", "Cazador", "CAZ-1L", 50, INTO_THE_FUTURE, "https://battletechfuture.com/battletech-homebrew-rules/caz-series-cazador-is/", "Professor Heyteen", "It is not the Clans' 35-ton Cazador. We chose the place of its heat sinks and jump jets."],
  ["comstar-rnk-1d", "Ragnarok", "RNK-1D", 50, COMSTAR_BLOG, "https://comstar.home.blog/2023/12/16/bad-moon-mercenaries-it-all-costs-c-bills/", undefined, "A prototype for the blog's Bad Moon campaign. Its sheet leaves 2 tons unused.", 2],
  ["comstar-tnt-1a", "Tantrum", "TNT-1A", 50, COMSTAR_BLOG, "https://comstar.home.blog/2023/12/16/bad-moon-mercenaries-it-all-costs-c-bills/", undefined, "A prototype for the blog's Bad Moon campaign. Its sheet leaves half a ton unused.", 0.5],
  ["pride-crb-57", "Crab", "CRB-57 Canopus Special", 50, PRIDE, "https://prideanthology.itch.io/2025", undefined, "The anthology gives it as a free record sheet. The sheet names no year, so ours is a guess."],
  ...OLD_BATTLETECH_MECHS,
  ...BTBOOKS_MECHS,
  ...TRO42_MECHS,
  ...DRAGONS_TEETH_MECHS,
  ...HENDERSON_MECHS,
  ...SARNA_STORY_MECHS,
  ...STORY_MECHS,
  ["pride-lgb-7q-c-kit", "Longbow", "LGB-7Q C-Kit", 85, PRIDE, "https://prideanthology.itch.io/2024", undefined, "A field kit for the LGB-7Q, with a sheet in the anthology of 2024. The sheet names no year, so ours is a guess. It counts one ton of ATM ammunition in the left torso as two; ours has the ton that its tonnage buys."],
  ["pride-kgc-0010m", "King Crab", "KGC-0010M", 100, PRIDE, "https://prideanthology.itch.io/2026", "zabuzauz", "In the anthology of 2026. Its table prints a structure of 8.5 tons and an engine of 6.5; with the right weights it comes to exactly 100 tons, all the same."],
  ...MAGISTRACY_MECHS,
  ...PUNTO_NADIR_MECHS,
  ...NEWSGROUP_MECHS,
  ...UBTN_MECHS,
  ...GERMAN_MAGAZINE_MECHS,
  ...MECHQUARTERLY_MECHS,
  ...OUTREACH_MECHS,
  ...SENTINEL_MECHS,
  ...SMALL_MAGAZINE_MECHS,
  ...FUTURE_WARS_MECHS,
  ...FORUM_MECHS,
  ...KAPTEYN_MECHS,
];

/** Those with an item or a body that the Alpha Strike conversion has no figure for: they have no complete card. */
export const LIVE_MECHS_WITHOUT_CARD: ReadonlySet<string> = new Set([...BTBOOKS_WITHOUT_CARD, ...TRO42_WITHOUT_CARD, ...HENDERSON_WITHOUT_CARD, ...MAGISTRACY_WITHOUT_CARD, ...NEWSGROUP_WITHOUT_CARD, ...GERMAN_MAGAZINE_WITHOUT_CARD, ...SMALL_MAGAZINE_WITHOUT_CARD, ...FUTURE_WARS_WITHOUT_CARD]);
