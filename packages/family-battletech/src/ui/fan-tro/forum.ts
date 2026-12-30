// The topics of the official BattleTech forums that hold fan work, each a link. The forums' terms forbid crawling and scraping, so nothing is collected there: a topic
// is listed only when a web archive has a copy of it, and its row says which and from when, or when the owner read it there by hand, and its row says that and the day, or when an
// index there that the owner read by hand names it. We keep the title, who started it and the links, and no text.
import { useDigest } from "@salvage-rights/shared";
import type { ListRow } from "@salvage-rights/shared";
import { SHARED_SITE_PEOPLE } from "../../data/shared-site-people";
import { AND_OTHERS } from "../../data/people";
import type { SharedWork, SharedWorks } from "./shared-sites";

/** The forum's id among the recovered sites (data/archaeology-leads.ts). */
export const FORUM_ID = "battletech_forum";
export const FORUM_DIGEST = "list/makers-battletech-forum";
export const FORUM_KINDS: readonly string[] = SHARED_SITE_PEOPLE[FORUM_ID]?.kinds ?? [];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "archive.org copy of 16 May 2022", from the address of the copy. */
export function copyWords(copy: string): string {
  const [, year, month, day] = /^https:\/\/web\.archive\.org\/web\/(\d{4})(\d\d)(\d\d)/.exec(copy) ?? [];
  if (year === undefined) return "Common Crawl copy";
  return `archive.org copy of ${String(Number(day))} ${MONTHS[Number(month) - 1] ?? ""} ${year}`;
}
/** "read there by hand 29 Dec 2026", from the day. */
export function readWords(day: string): string {
  const [year, month, date] = day.split("-");
  return `read there by hand ${String(Number(date))} ${MONTHS[Number(month) - 1] ?? ""} ${year ?? ""}`;
}
/** What a row says of a topic we know from Daryk's index (topic 66244) alone: the owner read that index, not the topic. */
export const INDEX_WORDS = "named in Daryk's index there, read by hand 29 Dec 2026";
const FORUM_TOPIC = "https://www.battletech.com/forums/index.php/topic,";
/** The same, in a row's second line. */
export const COPY_WORDS = /named in Daryk's index there, read by hand \d+ \w+ \d{4}|read there by hand \d+ \w+ \d{4}|archive\.org copy of \d+ \w+ \d{4}|Common Crawl copy/;
/** What a row of a topic says of its archived copy, and the way there. A topic whose number nobody knows opens the copy itself. */
export function copyOf([title, , topic, copy, readOn]: SharedWork): { words: string; also?: NonNullable<ListRow["also"]> } | undefined {
  if (readOn !== undefined) return { words: readWords(readOn) };
  if (copy === undefined && typeof topic === "string" && topic.startsWith(FORUM_TOPIC)) return { words: INDEX_WORDS };
  if (typeof copy !== "string") return undefined;
  return { words: copyWords(copy), ...(topic === copy ? {} : { also: { label: "Archived copy", about: title, href: copy } }) };
}

/** Every topic, by title. */
export const forumRows = (people: SharedWorks): ListRow[] =>
  Object.entries(people)
    .flatMap(([name, works]) =>
      works.map((work): ListRow => {
        const [title, kind = "Units", topic] = work;
        const copy = copyOf(work);
        const by = name === AND_OTHERS ? [] : [name];
        return {
          id: String(topic),
          name: title,
          meta: [kind, by[0] ?? "Starter not shown", ...(copy === undefined ? [] : [copy.words])].join(" · "),
          href: String(topic),
          ...(copy?.also === undefined ? {} : { also: copy.also }),
          values: { kind: [kind], by },
        };
      }),
    )
    .sort((a, b) => a.name.localeCompare(b.name, "en", { ignorePunctuation: true, numeric: true }));
export const useForum = () => useDigest<SharedWorks>(FORUM_DIGEST);
