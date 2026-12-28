// The stories, articles and tools players posted on the old Solaris7 site. The list is a Dig Digest, fetched when it is opened; the works themselves stay where the
// Internet Archive keeps them.
export interface Solaris7Writing {
  readonly title: string;
  readonly author?: string;
  /** The site's own category; "Story vault" is the collection it had before 2002. "Tool" is ours: the site filed those under its stories. */
  readonly kind?: string;
  /** The day it was posted, YYYY-MM-DD. */
  readonly posted?: string;
  /** The line the site's list printed under the title. */
  readonly blurb?: string;
  /** The Internet Archive's copy of the page. Absent: only the title was saved. */
  readonly read?: string;
}

export const SOLARIS7_WRITINGS_DIGEST = "list/solaris7-writings";
export const SOLARIS7_WRITING_COUNT = 1143;
/** The stories among them (ui/fan-tro/fiction.ts). */
export const SOLARIS7_STORY_COUNT = 894;
/** The tool among them, for the Rules page (the test compares it with the digest). */
export const SOLARIS7_TOOL = {
  title: "3030 Random unit generator",
  author: "Lonely Coyote",
  read: "https://web.archive.org/web/20090103105509/http://www.solaris7.com/Fiction/FictionInfo.asp?ID=755",
} as const;
/** Those with a page to read. */
export const SOLARIS7_WRITINGS_TO_READ = 676;
