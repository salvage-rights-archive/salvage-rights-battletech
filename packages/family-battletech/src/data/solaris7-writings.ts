// The stories, articles and tools players posted on the old Solaris7 site. The list is a Dig Digest, fetched when it is opened; the works themselves stay where the
// Internet Archive keeps them.
export interface Solaris7Writing {
  readonly title: string;
  readonly author?: string;
  /** The site's own category; "Story vault" is the collection it had before 2002. "Tool", "Scenario", "Campaign", "Equipment" and "About the author" are ours: the site filed those, and some articles and histories, under its stories. */
  readonly kind?: string;
  /** Ours: the longer work that this is a chapter of, where the writer posted one in numbered pieces. Its chapters are together on the Fan fiction list, whatever each one's kind. */
  readonly book?: string;
  /** The day it was posted, YYYY-MM-DD. */
  readonly posted?: string;
  /** The line the site's list printed under the title. */
  readonly blurb?: string;
  /** The Internet Archive's copy of the page. Absent: only the title was saved. */
  readonly read?: string;
}

export const SOLARIS7_WRITINGS_DIGEST = "list/solaris7-writings";
export const SOLARIS7_WRITING_COUNT = 1137;
/** The stories among them, and the chapters of the longer works (ui/fan-tro/fiction.ts). */
export const SOLARIS7_STORY_COUNT = 845;
/** The tools among them, for the Rules page (the test compares these two lists with the digest). */
export const SOLARIS7_TOOLS = [
  { title: "3030 Random unit generator", author: "Lonely Coyote", read: "https://web.archive.org/web/20090103105509/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=755" },
  { title: "Land Shrike Random Battlemech Die Roll Tables", author: "BobCat", read: "https://web.archive.org/web/20050209233203/http://solaris7.com/Fiction/FictionInfo.asp?ID=485" },
] as const;
/** The scenarios among them, for the Scenarios page. */
export const SOLARIS7_SCENARIOS = [
  { title: "Periphery Guard 1: Scenario Fluff", author: "Lonely Coyote", read: "https://web.archive.org/web/20090103090909/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=551" },
  { title: "Periphery Guard 2: Scenario Setup and Rules", author: "Lonely Coyote", read: "https://web.archive.org/web/20090103105027/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=552" },
  { title: "Periphery Guard 3: Scenario Variants", author: "Lonely Coyote", read: "https://web.archive.org/web/20090103105032/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=553" },
  { title: "Scenario 2: I'll show you mine...", author: "Lonely Coyote", read: "https://web.archive.org/web/20090103083430/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=557" },
  { title: "Scenario 3: Run, run, runaway", author: "Lonely Coyote", read: "https://web.archive.org/web/20090103121003/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=558" },
  { title: "Scenario: DC Riot Duty", author: "Nova Captain Daniel", read: "https://web.archive.org/web/20090103092622/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=788" },
  { title: "Scenario: Snow Leopard", author: "User E.C.", read: "https://web.archive.org/web/20010505171120/http://www.solaris7.com/story/vault.asp?ID=429" },
] as const;
/** The campaigns among them, for the same page. */
export const SOLARIS7_CAMPAIGNS = [{ title: "Storytime! :) Quick-Refrence", author: "Lonely Coyote", read: "https://web.archive.org/web/20090103104622/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=657" }] as const;
/** Those with a page to read. */
export const SOLARIS7_WRITINGS_TO_READ = 675;
