// 'Mechs whose record sheets are inside fan stories, anthologies and scenarios of other sites than Sarna's Downloads (sarna-stories.ts), built from their figures
// and with nothing of the story kept. Their unit files are in the Dig Digests, with the others of sites still online.
import { BTBOOKS } from "./btbooks-mechs";
import type { LiveMechRow, LiveMechSite } from "./live-mechs";
import type { StoryUnit } from "./sarna-stories";

export const PIRATE_POINT: LiveMechSite = { id: "piratepoint", maker: "PIRATE POINT", edition: "total-warfare" };
/** The campaign, apart from the ABER TRO of the same makers, which has a list of its own. */
export const CAVALIER: LiveMechSite = { id: "cavalier_cavalry", maker: "Operation Red Array", edition: "master-rules-revised" };
/** "Время перемен", as the Fan fiction list has its address. */
export const TIME_OF_CHANGE = "https://web.archive.org/web/2/http://www.btbooksstore.nm.ru/fanfiction/Time.rar";
export const OL_JACKIE = "https://piratepoint.itch.io/issue-1";

const YEAR = "Its sheet names no year, so ours is a guess.";
const time = (id: string, chassis: string, model: string, tons: number, remark = YEAR): LiveMechRow => [`btbooks-${id}`, chassis, model, tons, BTBOOKS, TIME_OF_CHANGE, "RJF_Puma", remark];
export const STORY_MECHS: readonly LiveMechRow[] = [
  time("arc-2r-m", "Archer", "ARC-2R M", 70),
  time("executioner-mk1-a", "Executioner", "Mk1 A", 95),
  time("hellbringer-mk1-prime", "Hellbringer", "Mk1 Prime", 65),
  time("hellbringer-mk1-a", "Hellbringer", "Mk1 A", 65),
  time("hellbringer-mk1-b", "Hellbringer", "Mk1 B", 65),
  time("summoner-mk1-prime", "Summoner", "Mk1 Prime", 70, `${YEAR} Its sheet places four heat sinks that fit in its engine, and has one point of armor more than its tons buy, so the back of the center torso has one less here.`),
  time("summoner-mk1-d", "Summoner", "Mk1 D", 70, `${YEAR} Its sheet places two heat sinks more than its engine leaves outside; ours keeps those two in the engine.`),
  ["cavalier-mshl-3f", "Marshal Zhukov", "MSHL-3F", 80, CAVALIER, "https://battletech.cavaliercavalry.com/documents/redarrayfinal.pdf", "Hawkeye", "Its sheet is in the campaign Operation Red Array, of 2006."],
  ["pirate-bj-1-ol-jackie", "Blackjack", "BJ-1 Ol' Jackie", 45, PIRATE_POINT, OL_JACKIE, undefined, "Reconstructed: the story, Ol' Jackie and Hanse's War, gives its weapons, speed and jump jets. The issue names its writer. Its heat sinks are the BJ-1's; its ammunition, its armor of 8 tons and the place of each part are our choice."],
];

/** The stories of other sites that hold units. The fiction of the old Solaris7 has one; its units were taken from it with the others of that site. */
export const OTHER_STORY_UNITS: readonly StoryUnit[] = [
  { story: TIME_OF_CHANGE, name: "Hellbringer Mk1, with three more 'Mechs beside it", unit: "btbooks-hellbringer-mk1-prime", first: "The story is in a file of the Russian fan library btbooks.ru, whose parts are dated February 3, 2005. We found it nowhere earlier." },
  { story: OL_JACKIE, name: "Blackjack \"Ol' Jackie\"", unit: "pirate-bj-1-ol-jackie", first: "It came out in this issue, in March 2025." },
  { story: "https://web.archive.org/web/20090103111104/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=667", name: "Besshi BSI-1, with the Hercules and the J-27A beside it", unit: "solaris7-article-besshi-bsi-1", first: "First posted, as far as we know, on Solaris7, on May 2, 2006." },
];
