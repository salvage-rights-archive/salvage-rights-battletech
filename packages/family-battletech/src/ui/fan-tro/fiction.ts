// The rows of the Fan fiction list: every story of a site, an anthology, a magazine or the old Solaris7, each once, under its writer. chapters.ts makes the
// chapters of one story one row.
import { useDigest } from "@salvage-rights/shared";
import type { ListRow, ListSort } from "@salvage-rights/shared";
import { FANZINES } from "../../data/fanzines";
import type { Fanzine } from "../../data/fanzines";
import { FICTION_SITES, SOLARIS7_LORE } from "../../data/fiction-sites";
import { otherWork } from "../../data/not-stories";
import { AND_OTHERS, peopleOf } from "../../data/people";
import { SOLARIS7_WRITINGS_DIGEST } from "../../data/solaris7-writings";
import type { Solaris7Writing } from "../../data/solaris7-writings";
import { STORY_UNITS } from "../../data/sarna-stories";
import { OTHER_STORY_UNITS } from "../../data/story-mechs";
import { mordelPage } from "../../data/solaris7-mordel";
import { bayHref, fanzineHref, unitHref } from "./archaeology";
import { canRead, storiesOf } from "./chapters";
import type { Story } from "./chapters";
import { count } from "./fan-lists";
import { copyOf } from "./forum";
import { WIKI_TALES } from "./site-counts";
import { SHARED_SITES, sharedWork } from "./shared-sites";
import type { SharedWorks } from "./shared-sites";
import { translated } from "./translate";

export const STORY = "Stories";
export const NOVEL = "Novels and novellas";
export const COMIC = "Comics";
export const BOOK = "Books and anthologies";
export const FICTION_KINDS: readonly string[] = [STORY, NOVEL, COMIC, BOOK];
/** What a work is, from the words of its site: "Fan fiction novel", "Fan comic page". */
function kindOf(words: string): string {
  if (/comic/i.test(words)) return COMIC;
  if (/novel/i.test(words)) return NOVEL;
  if (/anthology|fanzine/i.test(words)) return BOOK;
  return STORY;
}

export const ON_ITS_SITE = "On its own site";
export const SAVED_COPY = "Saved copy";
export const TITLE_ONLY = "Only the title was saved";
export const READING: readonly string[] = [ON_ITS_SITE, SAVED_COPY];
const readingOf = (url: string): string => (url.startsWith("https://web.archive.org/") ? SAVED_COPY : ON_ITS_SITE);

/** A story that is also the write-up of a unit. */
export const WITH_UNIT = "With a unit's record sheet";
const UNIT_OF = new Map([...STORY_UNITS, ...OTHER_STORY_UNITS].map((one) => [one.story, one]));

interface Work {
  readonly id: string;
  readonly title: string;
  /** As its site prints it. */
  readonly credit?: string;
  readonly kind: string;
  /** More to say of it, before its site. */
  readonly notes?: readonly string[];
  readonly site: string;
  readonly read: string;
  readonly to?: string;
  readonly href?: string;
  readonly also?: ListRow["also"];
  readonly search?: string;
  /** The unit whose record sheet is in it. */
  readonly unit?: string;
}
const row = ({ id, title, credit = "", kind, notes = [], site, read, to, href, also, search, unit }: Work): ListRow => {
  const writers = peopleOf(credit);
  return {
    id,
    name: title,
    meta: [writers.length > 0 ? writers.join(" and ") : "Writer not named", ...notes, ...(unit === undefined ? [] : [`has the record sheet of the ${unit}`]), site, ...(read === ON_ITS_SITE ? [] : [read.toLowerCase()])].join(" · "),
    ...(to === undefined ? {} : { to }),
    ...(href === undefined ? {} : { href }),
    ...(also === undefined ? {} : { also }),
    search: `${credit} ${kind} ${search ?? ""}`,
    values: { kind: [kind], site: [site], read: [read], writer: writers, ...(unit === undefined ? {} : { unit: [WITH_UNIT] }) },
  };
};

/** What a row says of the unit in its story, and the way to it. */
const unitIn = (url: string): Pick<Work, "unit" | "also"> => {
  const held = UNIT_OF.get(url);
  if (held === undefined) return {};
  const also = held.unit !== undefined ? { label: "Unit", about: `the ${held.name}`, to: unitHref(held.unit) } : held.mordel !== undefined ? { label: "Unit", about: `the ${held.name}, on Mordel`, href: mordelPage({ unitType: "bm", id: held.mordel }) } : undefined;
  return { unit: held.name, ...(also === undefined ? {} : { also }) };
};

const ANTHOLOGIES = FANZINES.filter((zine) => zine.anthology === true);
/** A site whose works are an anthology's issues: those are the anthology's own row. */
const isAnthologySite = (url: string): boolean => ANTHOLOGIES.some((zine) => zine.home?.url === url);
const zineRows = (zine: Fanzine): ListRow[] => [
  ...(zine.anthology === true ? [row({ id: `anthology ${zine.id}`, title: zine.title, credit: zine.by, kind: BOOK, notes: [count(zine.issues.length, "book", "books")], site: zine.title, read: ON_ITS_SITE, to: fanzineHref(zine), search: zine.about })] : []),
  ...zine.issues.flatMap((issue, i) =>
    (issue.contents ?? []).flatMap(([title, by, kind], n) => (kind === "Story" ? [row({ id: `${zine.id} ${String(i)} ${String(n)}`, title, credit: by, kind: STORY, notes: [`in ${issue.name}`], site: zine.title, read: ON_ITS_SITE, to: fanzineHref(zine) })] : [])),
  ),
];
/** What needs no digest: the works of the sites that are fiction, the anthologies and the stories in both kinds of magazine, and Solaris7's forum posts that tell one. */
export const FICTION_ROWS: readonly ListRow[] = [
  ...FANZINES.flatMap(zineRows),
  ...FICTION_SITES.filter((site) => !isAnthologySite(site.url)).flatMap((site) =>
    site.works.filter((work) => otherWork(work[3]) === undefined).map(([title, credit, words, url]) => {
      const english = site.language === undefined ? undefined : translated(url);
      return row({
        id: `${site.id} ${url}`,
        title,
        credit,
        kind: kindOf(words),
        notes: site.language === undefined ? [] : [`in ${site.language}`],
        site: site.title,
        read: readingOf(url),
        href: url,
        ...unitIn(url),
        ...(english === undefined ? {} : { also: { label: "Translate", about: `${title}, in English by Google`, href: english } }),
      });
    }),
  ),
  ...SOLARIS7_LORE.map(([title, author]) => row({ id: `lore ${title}`, title, credit: author, kind: STORY, site: "Solaris7 forum", read: SAVED_COPY, to: bayHref(author) })),
];

/** The same with the chapters of a story in one row. */
export const FICTION_STORIES = storiesOf(FICTION_ROWS);

const STORY_KINDS: Readonly<Record<string, string>> = { Novella: NOVEL, "Short Stories": STORY, "Story vault": STORY };
export const SOLARIS7_STORIES = "The old Solaris7";
/** The old Solaris7's stories: those that the Internet Archive still has open there, and of the others we have the title. */
export const storyRows = (works: readonly Solaris7Writing[]): ListRow[] =>
  works.flatMap((work, i) => {
    const kind = work.book === undefined ? STORY_KINDS[work.kind ?? ""] : BOOK;
    if (kind === undefined) return [];
    const { title, author, read, blurb } = work;
    return [row({ id: `solaris7 ${String(i)}`, title, ...(author === undefined ? {} : { credit: author }), kind, site: SOLARIS7_STORIES, read: read === undefined ? TITLE_ONLY : SAVED_COPY, ...(read === undefined ? {} : { href: read, ...unitIn(read) }), ...(blurb === undefined ? {} : { search: blurb }) })];
  });
/** What the list shows of them: a story in chapters once, and none that is lost altogether. */
export const solaris7Stories = (works: readonly Solaris7Writing[]): Story[] => storiesOf(storyRows(works)).filter(canRead);
export const useWritings = () => useDigest<readonly Solaris7Writing[]>(SOLARIS7_WRITINGS_DIGEST);

/** The one site that many share whose stories say who wrote them. */
const WIKI = SHARED_SITES.find((site) => site.id === "fanonwiki");
export const WIKI_DIGEST = "list/makers-fanonwiki";
/** A title without what is in brackets, for the forum and the wiki add different notes to one. */
const storyKey = (title: string): string => title.replace(/\s*[([][^)\]]*[)\]]\s*/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "") || title;
const forumTales = (people: SharedWorks) =>
  Object.entries(people).flatMap(([name, works]) => works.flatMap((work) => (work[1] === "Fiction" && typeof work[2] === "string" ? [{ title: work[0], name, topic: work[2], copy: copyOf(work) }] : [])));
export const wikiRows = (people: SharedWorks, forum: SharedWorks = {}): ListRow[] => {
  const topics = new Map(forumTales(forum).map((tale) => [storyKey(tale.title), tale]));
  // A story by two writers is under each of them there, and is one story here.
  const stories = new Map<string, { title: string; href: string | undefined; writers: string[] }>();
  for (const [name, works] of Object.entries(people)) {
    for (const { title, kind, href } of works.map(sharedWork)) {
      if (kind !== "Fiction") continue;
      const known = stories.get(title) ?? { title, href, writers: [] };
      known.writers.push(name);
      stories.set(title, known);
    }
  }
  return [...stories.values()].map(({ title, href, writers }) => {
    const topic = topics.get(storyKey(title));
    const there = topic === undefined ? {} : { also: { label: "Forum topic", about: title, href: topic.topic }, search: topic.name };
    const one = row({ id: `wiki ${title}`, title, kind: STORY, site: WIKI?.title ?? "", read: ON_ITS_SITE, ...(href === undefined ? {} : { href }), ...there });
    return { ...one, meta: `${writers.join(" and ")} · ${WIKI?.title ?? ""}${topic?.copy === undefined ? "" : ` · forum topic, ${topic.copy.words}`}`, values: { ...one.values, writer: writers } };
  });
};
/** The stories on the official forums that the wiki does not list: those it does have their topic beside them (wikiRows). */
export const forumStories = (people: SharedWorks, wiki: SharedWorks): ListRow[] => {
  const listed = new Set(Object.values(wiki).flatMap((works) => works.filter(([, kind]) => kind === "Fiction").map(([title]) => storyKey(title))));
  return forumTales(people).filter(({ title }) => !listed.has(storyKey(title))).map(({ title, name, topic, copy }) =>
    row({ id: `forum ${topic}`, title, ...(name === AND_OTHERS ? {} : { credit: name }), kind: STORY, notes: copy === undefined ? [] : [copy.words], site: "BattleTech forums", read: readingOf(topic), href: topic, ...(copy?.also === undefined ? {} : { also: copy.also }) }),
  );
};
export const useWiki = () => useDigest<SharedWorks>(WIKI_DIGEST);

/** The stories of the old Solaris7 that can be read, and those of the wiki (WIKI_TALES), a story in chapters once (the test compares both with the digests). */
const SOLARIS7_TALES = 332;
/** The stories on the official forums that neither has. */
export const FORUM_TALES = 219;
/** How many works the page lists. */
export const FICTION_COUNT = FICTION_STORIES.length + SOLARIS7_TALES + WIKI_TALES + FORUM_TALES;

const NUMBERS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** "Part Two" comes after "Part One" and before "Part Three". */
const inOrder = (title: string): string => title.replace(/\b(Part|Chapter|Book|Episode) (\w+)/gi, (all, word: string, n: string) => (NUMBERS.includes(n.toLowerCase()) ? `${word} ${String(NUMBERS.indexOf(n.toLowerCase()) + 1)}` : all));
const byTitle = (one: ListRow): string => inOrder(one.name);
export const FICTION_SORTS: readonly ListSort[] = [
  { value: "title", label: "Title", by: byTitle },
  { value: "author", label: "Author", by: (one) => (one.values?.["writer"]?.[0] === undefined ? undefined : `${one.values["writer"][0]} ${byTitle(one)}`) },
  { value: "site", label: "Site", by: (one) => one.values?.["site"]?.[0] },
];
