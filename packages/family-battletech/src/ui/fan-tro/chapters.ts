// Chapters of one story are one row of the Fan fiction list, and the row opens a page with the chapters. What is a chapter is read from its title: the same
// writer, the same site and the same words before "Chapter 3", "Part Two" or "(4)". The titles that the rule can't read are named below.
import type { ListRow } from "@salvage-rights/shared";
import { LIVE_FICTION_PAGE } from "./archaeology";

export interface Story {
  readonly row: ListRow;
  /** Empty: a story of one piece. */
  readonly chapters: readonly ListRow[];
}

const WORDS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
const numberOf = (text: string): number => {
  const plain = text.toLowerCase();
  const at = Math.max(WORDS.indexOf(plain), ROMAN.indexOf(plain));
  if (at >= 0) return at + 1;
  // 3b comes after 3a.
  const letter = /[a-c]$/.exec(plain)?.[0];
  return Number.parseFloat(plain) + (letter === undefined ? 0 : (letter.charCodeAt(0) - 96) / 10);
};

const NUMBER = `(\\d{1,2}(?:\\.\\d)?[a-c]?|${[...WORDS, ...ROMAN].join("|")})(?![\\w'])`;
/** "Chapter 3", "pt. II", "(PART1)", "Chapters 6, 7". */
const COUNTED = new RegExp(`(?:\\b|(?<=[^a-z]))(?:chapters?|chatpter|chapt?|chpt|ch|parts?|prt|pt|p|book|episode|issue|day|mission)[\\s.:#-]*${NUMBER}`, "i");
const OPENING = /\b(?:an? )?(?:prologue|prolouge|prolough|prelude|intro|introduction)\b/i;
const CLOSING = /\b(?:epilogue|conclusion|final chapter|final part)\b/i;
const GOES_ON = /\b(?:cont|con't|continued)\b/i;
/** "Outlanders, 10", "Reborn? 3", "Into the Fire [1]", "Goldfish 2: Heir to the Dugong", "Accidental Destiny V: Payback". */
const BARE = new RegExp(`(?<=\\S)[\\s,]*[[(]?\\s*(?<![\\w.])${NUMBER}\\s*(?:[\\])]\\s*$|$|:)`, "i");
const LATER_WORDS = /[\s(-]*\b(?:revised|new|fixed|TSLQ|TLSQ)\b[\s)-]*$/i;

/** Before a chapter 0. */
const OPENS = -1;
const BEFORE = 0;
const WHOLE = 0.5;
const AFTER = 900;

/** Titles that the rule misreads: the story, and the place in it (the first pair of brackets, or as given). */
const NAMED: readonly (readonly [title: RegExp, story: string, place?: number])[] = [
  [/^Chapter (\d+)\S* Precious Cargo$/, "Precious Cargo"],
  [/^ATSOS Chapter (\d+)/, "Across The Sea of Stars"],
  [/^Stampede\.\.\.Prologue$/, "Stampede", BEFORE],
  [/^Stampede\.\.\./, "Stampede", 1],
  [/^\(Prelude\) The Jaguar's Shadow$/, "The Jaguar's Shadow", BEFORE],
  [/^\(Ch ?(\d)\) "The Jaguar's Shadow"/, "The Jaguar's Shadow"],
  [/^Remembrance VII\b/, "Remembrance", 7],
  [/^Remembrance ?(\d):/, "Remembrance"],
  [/^Remembrance\? What Remembrance\? part (\d)/, "Remembrance"],
  [/Tukayyid Raiders \(Part (\w+)\)/, "The Tukayyid Raiders"],
  [/Tukayyid Raiders \(Final Part\)/, "The Tukayyid Raiders", AFTER],
  [/^Dea?dly? Surprise, .*Chapters (\d+)/, "Deadly Surprise"],
  [/^Deady Surprise, .*Chapters (\d+)/, "Deadly Surprise"],
  [/^M[po]rtal Combat: Chapter (\d)/, "Mortal Combat"],
  [/^Deadly Confronta\w+ CH\. (\d)/, "Deadly Confrontations"],
  [/^all acc?ording to plan:chapter (\d)/i, "All According to Plan"],
  [/^All Acc?ording to Plan:prolough/i, "All According to Plan", BEFORE],
  [/^5th Suc?cession War: The End of the Davions part (\w+)/i, "5th Succession War: The End of the Davions"],
  [/^5th Sucession War: The End of the Davions part (\w+)/i, "5th Succession War: The End of the Davions"],
  [/^(?:The )?Return of the Wolverines?,? p(?:ar)?t\.? (\w+):/i, "Return of the Wolverines"],
  [/^Excerp from clan invasion story/, "Clan Invasion", AFTER],
  [/^beginning of Alianna Kerensky's career/, "Alianna Kerensky", 1],
  [/^next chapter in the story of Alianna Kerensky/, "Alianna Kerensky", 2],
  [/^Dark Spider: The Begining/, "Dark Spider", 1],
  [/^Dark Spider: /, "Dark Spider", 2],
  [/^The Cobra Strikes: Introduction/, "The Cobra Strikes", 1],
  [/^The Cobra Strikes: With New Power/, "The Cobra Strikes", 2],
  [/^All Guns Blazing \(Fighting the Elements/, "Fighting the Elements", 2],
  [/^Battle for Graham IV: 2775: Prelude/, "Battle for Graham IV", BEFORE],
  [/^Battle for Graham IV: 2776: Fatal/, "Battle for Graham IV", 1],
  [/^Battle for Graham IV: 2776: The Plight/, "Battle for Graham IV", 2],
  [/^Battle for Graham IV: 2776: Blind/, "Battle for Graham IV", 3],
  [/^Battle for Graham IV: 2776: All/, "Battle for Graham IV", 4],
  [/^Clan Dire Boar Field Manual$/, "Clan Dire Boar Field Manual", OPENS],
  [/^([IVX]+)\. .*(?:Dire Boar|232nd Technical Division|Pertinent Information)/, "Clan Dire Boar Field Manual"],
  [/^Field Manual: Cuthbert Commonality$/, "Field Manual: Cuthbert Commonality", OPENS],
  [/^(\d+)[:.] (?:Forgotten Child|The Ring Worlds|Jonathan Nietz|Faith Cuthbert|The Nietzschean War|The Vanoszan|The Tortugan|The Capellan Connection|Expansion and Decl|Military Str|Civilian Str|Maps and Symbols|Roleplaying the Comm)/, "Field Manual: Cuthbert Commonality"],
  [/^Dark Angels' Chronicles - First Strike/, "Dark Angels' Chronicles", 1],
  [/^Dark Angels' Chronicles - Seconds Out/, "Dark Angels' Chronicles", 2],
  [/^The Black Knight's$|^the black knights test$/, "The Black Knight", 1],
  [/^Gathering Power\(part (\d) of the Black Knight/, "The Black Knight"],
  [/^A Lesson in Civics \(/, "A Lesson in Civics (RoTSA)", 1],
  [/^A Lesson in Civics Part (\d)/, "A Lesson in Civics (RoTSA)"],
  [/^Weapons of War Saga: The Director/, "Weapons of War Saga", 1],
  [/^Weapons of War Saga: The Final/, "Weapons of War Saga", AFTER],
  [/^Operation Overlord II: The Speech/, "Operation Overlord II", 2],
  [/^Chapter (\d): (?:Naga's court|The Juko Waza|Fallen Naga|Broken badge|Foiled by a Naval PPC|A lesson in clan medicene)/, "Naga's court (the writer gave no title)"],
  [/^Resurgence - The Week of Hell Day (\d)/, "Resurgence", 2],
  [/^Resurgence (?:- |Capellan Confederation$|DCMS$|Operation Blindside$|Reports from the Inner Sphere$)/, "Resurgence", 2],
  [/^DMHFV(\d+)$/, "Dead Man's Hand: Family Values"],
  [/^DMHWPG(\d+)$/, "Dead Man's Hand: What Price Glory?"],
  [/^MyOps (\d):/, "MyOps"],
  [/^When Angels Cry$/, "When Angels Cry", 1],
  [/^D-Day 2:? Chapters:? (\d+)/, "D-Day 2"],
  [/^Operation Overlord II: Prelude/, "Operation Overlord II", BEFORE],
  [/^Operation Overlord II: Assault/, "Operation Overlord II", 1],
  [/^AeroStory (I)$/, "AeroStory I"],
  [/^AeroStory I\((\d)\)$/, "AeroStory I"],
  [/^ANZACs - part (\d)/, "ANZACs Finest Hour"],
  [/^Reasons for Failure, Revised \( 1 \)$/, "Reasons for Failure", 1],
  [/^Tall Tales from Terra (\w+) \(/, "Tall Tales from Terra"],
];

/** Stories whose chapters were posted under more than one name. */
const SEVERAL_NAMES = new Set(["taipan", "operationoverlordii"]);

interface Place {
  /** The story's name as this title writes it. */
  readonly story: string;
  readonly at: readonly number[];
  /** The title says that it is a part. */
  readonly part: boolean;
}
const trimmed = (text: string): string => text.replace(/[\s,.:;([\-–]+$/, "").trim();

/** A send-up of someone's story names its chapters, and is a work of its own. */
const SEND_UP = /mi?st\w*fication|MST3K/i;

/** Which story a title is of, and where in it. */
export function placeOf(title: string): Place {
  if (SEND_UP.test(title)) return { story: title, at: [WHOLE], part: false };
  // The wiki has this one a second time, with a word missing from its title.
  if (title === "Can you tell me where can start over?") return { story: "Can you tell me where can we start over?", at: [WHOLE], part: false };
  for (const [pattern, story, place] of NAMED) {
    const found = pattern.exec(title);
    if (found !== null) return { story, at: [place ?? numberOf(found[1] ?? "")], part: true };
  }
  const whole = title.replace(LATER_WORDS, "");
  const marks = [COUNTED, OPENING, CLOSING, GOES_ON, BARE].flatMap((pattern) => {
    const found = pattern.exec(whole);
    return found === null || trimmed(whole.slice(0, found.index)) === "" ? [] : [{ pattern, found }];
  });
  const first = marks.sort((a, b) => a.found.index - b.found.index)[0];
  if (first === undefined) return { story: trimmed(whole) || whole, at: [WHOLE], part: false };
  const { pattern, found } = first;
  const at = pattern === OPENING ? BEFORE : pattern === CLOSING ? AFTER : pattern === GOES_ON ? AFTER - 1 : numberOf(found[1] ?? "");
  // "Part Two (Chapters 7-9)" comes after "Part Two (Chapters 4-6)".
  const more = COUNTED.exec(whole.slice(found.index + found[0].length))?.[1];
  const goesOn = pattern === COUNTED && GOES_ON.test(whole);
  return { story: trimmed(whole.slice(0, found.index)), at: [at, more === undefined ? (goesOn ? 1 : 0) : numberOf(more)], part: true };
}

const plain = (text: string): string => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const inOrder = (a: { place: Place; row: ListRow }, b: { place: Place; row: ListRow }): number =>
  (a.place.at[0] ?? 0) - (b.place.at[0] ?? 0) || (a.place.at[1] ?? 0) - (b.place.at[1] ?? 0) || a.row.name.localeCompare(b.row.name, "en", { numeric: true, sensitivity: "base" });
const canOpen = (row: ListRow): boolean => row.href !== undefined || row.to !== undefined;
const every = (rows: readonly ListRow[], id: string): string[] => [...new Set(rows.flatMap((row) => row.values?.[id] ?? []))];
export const storyHref = (id: string): string => `${LIVE_FICTION_PAGE}/story?id=${encodeURIComponent(id)}`;

/** What the parts are called: a run of issues or books is not chapters. */
const partsOf = (chapters: readonly ListRow[]): string => {
  const all = (word: RegExp) => chapters.every((one) => word.test(one.name));
  return all(/\bissue\b/i) ? "issues" : all(/\bbook\b/i) ? "books" : "chapters";
};

/** The rows of the list, with the chapters of one story made one row. A story posted twice under one title is one row too. */
export function storiesOf(rows: readonly ListRow[]): Story[] {
  const groups = new Map<string, { place: Place; row: ListRow }[]>();
  for (const row of rows) {
    const place = placeOf(row.name);
    const key = [row.values?.["site"]?.[0] ?? "", SEVERAL_NAMES.has(plain(place.story)) ? "" : (row.values?.["writer"]?.[0] ?? "").toLowerCase(), plain(place.story)].join(" | ");
    // An untitled story has only its file's name to tell it apart.
    const own = /^Untitled story/.test(row.name) || plain(place.story) === "" ? `${key} ${row.id}` : key;
    groups.set(own, [...(groups.get(own) ?? []), { place, row }]);
  }
  return [...groups].map(([key, members]) => {
    const only = members[0];
    if (only !== undefined && members.length === 1) return { row: only.row, chapters: [] };
    const sorted = [...members].sort(inOrder);
    const chapters = sorted.map((one) => one.row);
    const name = sorted.find((one) => !one.place.part)?.place.story ?? sorted[0]?.place.story ?? "";
    const parts = sorted.some((one) => one.place.part);
    const writers = every(chapters, "writer");
    const read = every(chapters.filter(canOpen), "read");
    const site = every(chapters, "site");
    const units = every(chapters, "unit");
    const open = chapters.filter(canOpen).length;
    return {
      row: {
        id: key,
        name,
        meta: [writers.length > 0 ? writers.join(" and ") : "Writer not named", `${String(chapters.length)} ${parts ? partsOf(chapters) : "postings"}`, ...(units.length > 0 ? ["with record sheets of units"] : []), ...site, ...(open === chapters.length ? [] : [`${String(open)} can be read`])].join(" · "),
        to: storyHref(key),
        // A chapter is found by its own title and words too.
        search: chapters.map((one) => `${one.name} ${one.search ?? ""}`).join(" "),
        values: { kind: every(chapters, "kind").slice(0, 1), site, read, writer: writers, ...(units.length > 0 ? { unit: units } : {}) },
      },
      chapters,
    };
  });
}

/** Whether any of a story can be read. One of which nothing but titles was saved is not on the list (the owner's ruling, 28 December 2026). */
export const canRead = ({ row, chapters }: Story): boolean => (chapters.length > 0 ? chapters : [row]).some(canOpen);
