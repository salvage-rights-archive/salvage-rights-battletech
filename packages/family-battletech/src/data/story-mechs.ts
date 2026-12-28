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

/** The same library, for a 'Mech no book lets anyone build: it goes at Unlimited. */
const BTBOOKS_UNLIMITED: LiveMechSite = { ...BTBOOKS, joke: true };
/** "Кошмар для водителя" (A Driver's Nightmare), as the Fan fiction list has its address. */
export const DRIVERS_NIGHTMARE = "https://web.archive.org/web/2/http://www.btbooksstore.nm.ru/fanfiction/kvd.rar";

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
  ["btbooks-ultimech", "Ultimech", "", 220, BTBOOKS_UNLIMITED, DRIVERS_NIGHTMARE, "Extremist", "Reconstructed: the story gives its weight, two 400 XL engines, a top speed of 54 km/h and its weapons, and no armor or heat sinks. Ours has 21 tons of ferro-fibrous armor, thinner on the back, where the story has it burned through, and the 20 double heat sinks the two engines bring, so it fires its PPCs in turns, as in the story. The endo steel, the ammunition and the place of each part are our choice, and we read its 100 mm autocannons as LB 10-X. The two engines count as one of rating 660, which is what its speed needs. It is at Unlimited, because the book's superheavy 'Mechs end at 200 tons and the Clans build none."],
  ["cavalier-mshl-3f", "Marshal Zhukov", "MSHL-3F", 80, CAVALIER, "https://battletech.cavaliercavalry.com/documents/redarrayfinal.pdf", "Hawkeye", "Its sheet is in the campaign Operation Red Array, of 2006."],
  ["pirate-bj-1-ol-jackie", "Blackjack", "BJ-1 Ol' Jackie", 45, PIRATE_POINT, OL_JACKIE, undefined, "Reconstructed: the story, Ol' Jackie and Hanse's War, gives its weapons, speed and jump jets. The issue names its writer. Its heat sinks are the BJ-1's; its ammunition, its armor of 8 tons and the place of each part are our choice."],
];

/** The stories of other sites that hold units. The fiction of the old Solaris7 has one; its units were taken from it with the others of that site. */
export const OTHER_STORY_UNITS: readonly StoryUnit[] = [
  { story: TIME_OF_CHANGE, name: "Hellbringer Mk1, with three more 'Mechs beside it", unit: "btbooks-hellbringer-mk1-prime", first: "The story is in a file of the Russian fan library btbooks.ru, whose parts are dated February 3, 2005. We found it nowhere earlier." },
  { story: DRIVERS_NIGHTMARE, name: "Ultimech, a 220-ton 'Mech of the Clans", unit: "btbooks-ultimech", first: "The story's file is dated 1999, with additions of 2005. We found it only in Russian fan libraries." },
  { story: OL_JACKIE, name: "Blackjack \"Ol' Jackie\"", unit: "pirate-bj-1-ol-jackie", first: "It came out in this issue, in March 2025." },
  { story: "https://web.archive.org/web/20090103111104/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=667", name: "Besshi BSI-1, with the Hercules and the J-27A beside it", unit: "solaris7-article-besshi-bsi-1", first: "First posted, as far as we know, on Solaris7, on May 2, 2006." },
];

/** Units from articles of the old Solaris7 whose pages left something out: what we filled in, in short, for the unit's own page (the sheet's notes have it in full), and the saved copy. */
export const REBUILT_SOLARIS7: Readonly<Record<string, { readonly page: string; readonly rebuilt: string }>> = {
  "solaris7-article-intrepid-ipd-45": {
    page: "https://web.archive.org/web/20040820124738/http://solaris7.com/Fiction/FictionInfo.asp?ID=389",
    rebuilt: "Reconstructed: its page never says how hard its two homemade chemical lasers hit or how far they reach. Ours are the Medium Chemical Laser of the current rules, which weighs and fills the same. The half ton it is over is the power amplifiers our rules ask for.",
  },
  "solaris7-bay-article-vengence-cruiser-i": {
    page: "https://web.archive.org/web/20090103101943/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=656",
    rebuilt: "Reconstructed: its page has no line for a K-F drive or a jump sail, and its other lines leave 208,368 tons of the ship free. We gave those tons to a drive and a sail. By the book the drive of a ship this size weighs 343,900 tons, and its guns need far more fire control than the page counts, so it is over its weight and stays as its designer made it.",
  },
};
