import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { FICTION_SITES } from "../../data/fiction-sites";
import ArchaeologySitePage from "./ArchaeologySitePage";
import { readFileSync } from "node:fs";
import { SARNA_STORY_FIGHTERS, SARNA_STORY_MECHS, SARNA_STORY_SHIPS, SARNA_STORY_SUITS, SARNA_STORY_VEHICLES, STORY_UNITS } from "../../data/sarna-stories";
import { OTHER_STORY_UNITS } from "../../data/story-mechs";
import { SAME_PEOPLE } from "../../data/same-person";
import { SOLARIS7_LORE } from "../../data/fiction-sites";
import { SOLARIS7_STORY_COUNT } from "../../data/solaris7-writings";
import type { Solaris7Writing } from "../../data/solaris7-writings";
import { unitHref } from "./archaeology";
import { CREATORS } from "./creators";
import { FICTION_COUNT, FICTION_ROWS, FICTION_STORIES, SOLARIS7_STORIES, TITLE_ONLY, WIKI_DIGEST, WITH_UNIT, forumStories, storyRows, wikiRows } from "./fiction";
import { FORUM_DIGEST } from "./forum";
import type { SharedWorks } from "./shared-sites";
import { plainName } from "./solaris7-authors";
import LiveFictionPage from "./LiveFictionPage";
import StoryPage from "./StoryPage";
import { canRead, placeOf, storiesOf } from "./chapters";

afterEach(cleanup);

const show = (page: React.JSX.Element, at = "/") => render(<MemoryRouter initialEntries={[at]}>{page}</MemoryRouter>);
const digest = <T,>(id: string): T => (JSON.parse(readFileSync(`digests/${id}.json`, "utf8")) as { data: T }).data;
const names = () => [...document.querySelectorAll(".sr-row__name")].map((node) => node.textContent);

describe("Fan fiction on live sites", () => {
  it("holds titles, credits and live addresses only: every address is the web, no work is listed twice on a site, and no e-mail address", () => {
    expect(FICTION_SITES.length).toBeGreaterThan(0);
    for (const site of FICTION_SITES) {
      expect(site.url, site.id).toMatch(/^https?:\/\//);
      expect(site.works.length, site.id).toBeGreaterThan(0);
      const urls = site.works.map((work) => work[3]);
      expect(new Set(urls).size, site.id).toBe(urls.length);
      for (const [title, , , url] of site.works) {
        expect(url, title).toMatch(/^https?:\/\//);
        expect(title.length, url).toBeLessThanOrEqual(200);
      }
    }
    expect(JSON.stringify(FICTION_SITES)).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
    expect(FICTION_SITES.map((site) => site.id)).toContain("prideanthology");
  });

  it("links each work on its own site, in a new tab, narrows the list by a search, and adds Solaris7's saved stories", async () => {
    show(<LiveFictionPage />);
    expect(screen.getByText(new RegExp(`^${String(FICTION_STORIES.length)} works\\.`))).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Search by title, author, kind or site"), { target: { value: "dark falcons" } });
    const links = within(screen.getByRole("list", { name: "Fan fiction" })).getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]?.getAttribute("target")).toBe("_blank");
    fireEvent.change(screen.getByLabelText("Search by title, author, kind or site"), { target: { value: "" } });
    await waitFor(() => {
      expect(screen.queryByText(/^Loading /)).toBeNull();
    });
    fireEvent.change(screen.getByLabelText("Site"), { target: { value: SOLARIS7_STORIES } });
    // A story of one piece is at the Internet Archive; one in chapters has its own page, whichever of them are lost.
    for (const link of within(screen.getByRole("list", { name: "Fan fiction" })).getAllByRole("link")) expect(link.getAttribute("href")).toMatch(/web\.archive\.org|fiction\/story\?id=/);
    // Every row can be opened: a story of which nothing was saved is not listed.
    const list = within(screen.getByRole("list", { name: "Fan fiction" }));
    expect(list.getAllByRole("link")).toHaveLength(list.getAllByRole("listitem").length);
  });

  it("offers Google Translate beside a page that is not in English, and not beside an English work or a PDF", () => {
    show(<LiveFictionPage />);
    const find = (words: string) => {
      fireEvent.change(screen.getByLabelText("Search by title, author, kind or site"), { target: { value: words } });
      return within(screen.getByRole("list", { name: "Fan fiction" })).getAllByRole("link");
    };
    const [page, english] = find("ecos del pasado");
    expect(page?.textContent).toContain("in Spanish");
    expect(english?.textContent).toBe("Translate");
    expect(english?.getAttribute("href")).toBe(`https://translate.google.com/translate?sl=auto&tl=en&u=${encodeURIComponent(page?.getAttribute("href") ?? "")}`);
    const pdf = find("vita da mercenari");
    expect(pdf).toHaveLength(1);
    expect(pdf[0]?.textContent).toContain("in Italian");
    expect(find("dark falcons")).toHaveLength(1);
  });

  it("opens by title, with parts in their order, goes by author on request, and offers to add a story it lacks", async () => {
    show(<LiveFictionPage />);
    await waitFor(() => {
      expect(screen.queryByText(/^Loading /)).toBeNull();
    });
    const search = screen.getByLabelText("Search by title, author, kind or site");
    fireEvent.change(search, { target: { value: "arrival, part unofficial" } });
    expect(names()).toEqual(["Arrival"]);
    fireEvent.change(search, { target: { value: "" } });
    fireEvent.change(screen.getByLabelText("Sort by"), { target: { value: "author" } });
    const writers = [...document.querySelectorAll(".sr-row__meta")].map((node) => node.textContent.split(/ · | and /)[0] ?? "");
    expect(writers).toEqual([...writers].sort((a, b) => a.localeCompare(b, "en", { ignorePunctuation: true, numeric: true, sensitivity: "base" })));
    fireEvent.change(search, { target: { value: "no such story" } });
    expect(screen.getAllByRole("link", { name: "Ask us to add it" })[0]?.getAttribute("href")).toContain("no%20such%20story");
  });

  it("has every story of every creator we list, and each once", () => {
    const writings = digest<readonly Solaris7Writing[]>("list/solaris7-writings");
    expect(storyRows(writings)).toHaveLength(SOLARIS7_STORY_COUNT);
    const [wiki, forum] = [digest<SharedWorks>(WIKI_DIGEST), digest<SharedWorks>(FORUM_DIGEST)];
    const rows = [...FICTION_ROWS, ...storyRows(writings), ...wikiRows(wiki, forum), ...forumStories(forum, wiki)];
    const stories = storiesOf(rows);
    expect(stories.filter(canRead)).toHaveLength(FICTION_COUNT);
    // Every work is a story, or a chapter of one.
    expect(stories.flatMap(({ row, chapters }) => (chapters.length > 0 ? chapters : [row]).map((one) => one.id)).sort()).toEqual(rows.map((row) => row.id).sort());
    expect(new Set(stories.map((story) => story.row.id)).size).toBe(stories.length);
    expect(new Set(rows.map((row) => row.id)).size).toBe(rows.length);
    const writers = new Set(rows.flatMap((row) => row.values?.["writer"] ?? []).map((name) => plainName(name) || name));
    // Someone with another name on a site is under that name there.
    for (const { name, on } of SAME_PEOPLE) if (Object.values(on).some((other) => writers.has(plainName(other) || other))) writers.add(plainName(name) || name);
    // A story on the forum that the wiki lists under another name is found by both.
    const beside = new Set(rows.filter((row) => row.id.startsWith("wiki ")).flatMap((row) => (row.search ?? "").split(` ${row.values?.["kind"]?.[0] ?? ""} `).slice(1)).map((name) => plainName(name) || name));
    const lacking = CREATORS.filter((who) => who.counts.Fiction !== undefined && !beside.has(plainName(who.called) || who.called) && !writers.has(plainName(who.called) || who.called) && !writers.has(plainName(who.solaris7 ?? who.name)) && !who.sites.some((site) => FICTION_SITES.some((one) => one.id === site.id)));
    expect(lacking.map((who) => who.name)).toEqual([]);
    for (const [title, author] of SOLARIS7_LORE) {
      const { bay } = digest<{ bay: { works: readonly { title: string }[] } }>(`bay/${author.toLowerCase()}`);
      expect(bay.works.map((work) => work.title), author).toContain(title);
    }
  });

  it.each([
    ["0: Forgotten Child (file of report)", "Field Manual: Cuthbert Commonality", 0],
    ["10. Civilian Structure", "Field Manual: Cuthbert Commonality", 10],
    ["DMHFV12", "Dead Man's Hand: Family Values", 12],
    ["Outlanders, Ch 14", "Outlanders", 14],
    ["The Glitch, Part 2 (an interlude)", "The Glitch", 2],
    ["Meet the Jade Frogs (PART2)", "Meet the Jade Frogs", 2],
    ["Terra or Bust - Chapter III", "Terra or Bust", 3],
    ["ATSOS Chapter 9-Call of Battle", "Across The Sea of Stars", 9],
    ["Money and the March,A Prolouge", "Money and the March", 0],
  ])("knows %s as a chapter", (title, story, at) => {
    expect(placeOf(title)).toMatchObject({ story, part: true });
    expect(placeOf(title).at[0]).toBe(at);
  });

  it("makes no chapter of a title that only sounds like one", () => {
    for (const title of ["The Partisans", "I, Kerensky", "MST3Kification: The Raid, Part 1", "Technical Readout: 3062 Orion Aerospace LTD"]) expect(placeOf(title).part, title).toBe(false);
  });

  it("opens a story at its chapters, in their order, and says which are lost", async () => {
    const stories = storiesOf(storyRows(digest<readonly Solaris7Writing[]>("list/solaris7-writings")));
    const story = stories.find((one) => one.row.name === "Clan Invasion");
    show(<StoryPage />, `/?id=${encodeURIComponent(story?.row.id ?? "")}`);
    const chapters = await screen.findByRole("list", { name: "Chapters" }, { timeout: 5000 });
    expect(within(chapters).getAllByRole("listitem").map((one) => /Ch\.\d+/.exec(one.textContent)?.[0] ?? "")).toEqual([...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13].map((n) => `Ch.${String(n)}`), ""]);
    expect(within(chapters).getAllByRole("link")).toHaveLength(5);
    expect(within(chapters).getAllByText(TITLE_ONLY)).toHaveLength(8);
  });

  it("calls out the units inside stories: each opens here or on Mordel, its story still goes to the zip, and every unit of a story is called out", () => {
    const rows = STORY_UNITS.map((one) => FICTION_ROWS.find((row) => row.href === one.story));
    for (const [at, held] of STORY_UNITS.entries()) {
      expect(held.story).toMatch(/^https:\/\/www\.sarna\.net\/files\/docs\/stories\/.*\.zip$/);
      expect(rows[at]?.meta, held.story).toContain(`has the record sheet of the ${held.name}`);
      expect((held.unit === undefined) !== (held.mordel === undefined), held.name).toBe(true);
    }
    const saved = storyRows(digest<readonly Solaris7Writing[]>("list/solaris7-writings"));
    for (const held of OTHER_STORY_UNITS) expect([...FICTION_ROWS, ...saved].find((row) => row.href === held.story)?.meta, held.story).toContain(`has the record sheet of the ${held.name}`);
    const built = [...SARNA_STORY_MECHS.map((one) => one[5]), ...SARNA_STORY_VEHICLES.map((one) => one[5]), ...SARNA_STORY_FIGHTERS.map((one) => one.page), ...SARNA_STORY_SHIPS.map((one) => one.from?.page), ...SARNA_STORY_SUITS.map((one) => one.page)];
    expect([...new Set(built)].sort()).toEqual(STORY_UNITS.filter((one) => one.unit !== undefined).map((one) => one.story).sort());
  });

  it("narrows to the stories with a unit, and links the unit beside the zip", () => {
    show(<LiveFictionPage />);
    fireEvent.change(screen.getByLabelText("Units"), { target: { value: WITH_UNIT } });
    const search = screen.getByLabelText("Search by title, author, kind or site");
    const linksOf = (words: string) => {
      fireEvent.change(search, { target: { value: words } });
      return within(screen.getByRole("list", { name: "Fan fiction" })).getAllByRole("link").map((link) => link.getAttribute("href"));
    };
    expect(linksOf("UM-WTF")).toEqual(["https://www.sarna.net/files/docs/stories/greys_shadow_3028_where_are_those_lrms_coming_from.zip", unitHref("sarna-um-wtf")]);
    fireEvent.change(search, { target: { value: "dark falcons" } });
    expect(names()).toEqual([]);
  });

  it("lists an anthology and each of its stories, all on its own page, and finds them by their author", () => {
    show(<LiveFictionPage />);
    for (const [words, id] of [["koponen", "pride-anthology"], ["zander roane", "outreach"]] as const) {
      fireEvent.change(screen.getByLabelText("Search by title, author, kind or site"), { target: { value: words } });
      const links = within(screen.getByRole("list", { name: "Fan fiction" })).getAllByRole("link");
      expect(links.length).toBeGreaterThan(0);
      expect([...new Set(links.map((link) => link.getAttribute("href")))]).toEqual([`/battletech/fan-tros/fiction/anthology?id=${id}`]);
    }
  });

  it("lists a live site's fiction on its lead page as links, with a way to every site's", async () => {
    show(<ArchaeologySitePage />, "/?id=prideanthology");
    const heading = await screen.findByRole("heading", { name: /^Read it on the site \(\d+\)$/ });
    const part = heading.closest("section") as HTMLElement;
    const pride = FICTION_SITES.find((site) => site.id === "prideanthology");
    expect(within(part).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["/battletech/fan-tros/fiction", ...(pride?.works.map((work) => work[3]) ?? [])]);
    await waitFor(() => {
      expect(screen.queryByText(/^Loading /)).toBeNull();
    });
  });
});
