import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { FICTION_SITES } from "../../data/fiction-sites";
import ArchaeologySitePage from "./ArchaeologySitePage";
import { readFileSync } from "node:fs";
import { SOLARIS7_LORE } from "../../data/fiction-sites";
import { SOLARIS7_STORY_COUNT } from "../../data/solaris7-writings";
import type { Solaris7Writing } from "../../data/solaris7-writings";
import { CREATORS } from "./creators";
import { FICTION_COUNT, FICTION_ROWS, SOLARIS7_STORIES, TITLE_ONLY, WIKI_DIGEST, storyRows, wikiRows } from "./fiction";
import type { SharedWorks } from "./shared-sites";
import { plainName } from "./solaris7-authors";
import LiveFictionPage from "./LiveFictionPage";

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
    expect(screen.getByText(new RegExp(`^${String(FICTION_ROWS.length)} works\\.`))).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Search by title, author, kind or site"), { target: { value: "dark falcons" } });
    const links = within(screen.getByRole("list", { name: "Fan fiction" })).getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]?.getAttribute("target")).toBe("_blank");
    fireEvent.change(screen.getByLabelText("Search by title, author, kind or site"), { target: { value: "" } });
    await waitFor(() => {
      expect(screen.queryByText(/^Loading /)).toBeNull();
    });
    fireEvent.change(screen.getByLabelText("Site"), { target: { value: SOLARIS7_STORIES } });
    for (const link of within(screen.getByRole("list", { name: "Fan fiction" })).getAllByRole("link")) expect(link.getAttribute("href")).toMatch(/web\.archive\.org/);
    fireEvent.change(screen.getByLabelText("Where to read"), { target: { value: TITLE_ONLY } });
    expect(screen.getByText(/^363 works\./)).toBeTruthy();
    expect(within(screen.getByRole("list", { name: "Fan fiction" })).queryAllByRole("link")).toEqual([]);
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
    expect(names()).toEqual(["Arrival, Part One", "Arrival, Part Two", "Arrival, Part Three", "Arrival, Part Four", "Arrival, Part Five"]);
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
    const rows = [...FICTION_ROWS, ...storyRows(writings), ...wikiRows(digest<SharedWorks>(WIKI_DIGEST))];
    expect(rows).toHaveLength(FICTION_COUNT);
    expect(new Set(rows.map((row) => row.id)).size).toBe(rows.length);
    const writers = new Set(rows.flatMap((row) => row.values?.["writer"] ?? []).map((name) => plainName(name) || name));
    const lacking = CREATORS.filter((who) => who.counts.Fiction !== undefined && !writers.has(plainName(who.called) || who.called) && !writers.has(plainName(who.solaris7 ?? who.name)) && !who.sites.some((site) => FICTION_SITES.some((one) => one.id === site.id)));
    expect(lacking.map((who) => who.name)).toEqual([]);
    for (const [title, author] of SOLARIS7_LORE) {
      const { bay } = digest<{ bay: { works: readonly { title: string }[] } }>(`bay/${author.toLowerCase()}`);
      expect(bay.works.map((work) => work.title), author).toContain(title);
    }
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
