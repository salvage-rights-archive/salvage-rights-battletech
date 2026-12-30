import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { ARCHAEOLOGY_LEADS } from "../../data/archaeology-leads";
import ForumTopicsPage from "./ForumTopicsPage";
import { FORUM_DIGEST, FORUM_ID, INDEX_WORDS, copyOf, copyWords, forumRows } from "./forum";
import type { SharedWorks } from "./shared-sites";

afterEach(cleanup);

const people = (JSON.parse(readFileSync(`digests/${FORUM_DIGEST}.json`, "utf8")) as { data: SharedWorks }).data;
const all = Object.values(people).flat();
const works = all.filter((work) => work[3] !== undefined && work[4] === undefined);
const indexed = all.filter((work) => work[3] === undefined);

describe("the topics of the official BattleTech forums", () => {
  it("are each a link to the topic, once, with an archived copy and its date", () => {
    expect(works.length).toBeGreaterThan(1000);
    expect(new Set(works.map((work) => work[2])).size).toBe(works.length);
    for (const work of works) {
      const [title, , topic, copy] = work;
      expect(copy, title).toMatch(/^https:\/\/web\.archive\.org\/web\/\d{14}\/https?:\/\/(www\.|bg\.)?battletech\.com(:80)?\//);
      if (topic !== copy) expect(topic, title).toMatch(/^https:\/\/www\.battletech\.com\/forums\/index\.php\/topic,\d+\.0\.html$/);
      // FreeBuff's stand-in for a capture time is no date.
      expect(copy, title).not.toContain("/20261228000000");
      expect(copyWords(String(copy)), title).toMatch(/^archive\.org copy of \d{1,2} [A-Z][a-z]+ 20[012]\d$/);
      expect(title.length, title).toBeLessThanOrEqual(200);
    }
    expect(JSON.stringify(people)).not.toMatch(/"[^"/]*[\w.+-]+@[\w-]+\.\w[^"/]*"/);
  });

  it("say so, with the day, where the owner read one by hand and no archive has it", () => {
    for (const [title, , topic, copy, day] of all.filter((work) => work[4] !== undefined)) {
      expect(copy, title).toBeNull();
      expect(day, title).toMatch(/^20\d\d-\d\d-\d\d$/);
      expect(topic, title).toMatch(/^https:\/\/www\.battletech\.com\/forums\/index\.php\/topic,\d+\.0\.html$/);
    }
    expect(copyOf(["A", "Units", "https://www.battletech.com/forums/index.php/topic,1.0.html", null, "2026-12-29"])).toEqual({ words: "read there by hand 29 Dec 2026" });
  });

  it("say that they come from the index, where the owner read only that", () => {
    expect(indexed.length).toBe(59);
    const threads = new Set([...works, ...all.filter((work) => work[4] !== undefined)].map((work) => /topic,(\d+)/.exec(String(work[2]))?.[1]));
    for (const work of indexed) {
      const [title, , topic] = work;
      const [, thread, post, anchor] = /^https:\/\/www\.battletech\.com\/forums\/index\.php\/topic,(\d+)\.(0|msg\d+)\.html(?:#(msg\d+))?$/.exec(String(topic)) ?? [];
      expect(thread, title).toBeDefined();
      expect(anchor ?? "0", title).toBe(post);
      expect(threads.has(thread), title).toBe(false);
      expect(copyOf(work), title).toEqual({ words: INDEX_WORDS });
    }
  });

  it("have none of those that no archive holds", () => {
    const held = new Set(works.map((work) => /topic,(\d+)/.exec(String(work[2]))?.[1]));
    for (const topic of ["91689", "91842", "91880", "91906", "92146", "73429", "50320"]) expect(held.has(topic), topic).toBe(false);
  });

  it("are counted on the forum's own page as the list has them", () => {
    const counts = ARCHAEOLOGY_LEADS.find((lead) => lead.id === FORUM_ID)?.counts ?? {};
    for (const [kind, count] of Object.entries(counts)) expect(all.filter((work) => work[1] === kind).length, kind).toBe(count);
  });

  it("open the archived copy itself where the number is not known", () => {
    const copy = "https://web.archive.org/web/20220516081019/https://bg.battletech.com/forums/battlemechs/a/";
    expect(copyOf(["A", "Units", copy, copy])).toEqual({ words: "archive.org copy of 16 May 2022" });
    expect(copyOf(["A", "Units", "https://www.battletech.com/forums/index.php/topic,1.0.html", copy])?.also?.label).toBe("Archived copy");
    expect(copyOf(["A", "bm", 50, 7])).toBeUndefined();
  });

  it("can be searched and narrowed, and give both links", async () => {
    render(
      <MemoryRouter>
        <ForumTopicsPage />
      </MemoryRouter>,
    );
    await waitFor(() => {
      expect(screen.queryByText(/^Loading /)).toBeNull();
    });
    expect(forumRows(people)).toHaveLength(all.length);
    fireEvent.change(screen.getByLabelText("Search by title, name or kind"), { target: { value: "sea wolf submersible" } });
    const links = within(screen.getByRole("list", { name: "On the BattleTech forums" })).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual(["https://www.battletech.com/forums/index.php/topic,74692.0.html", expect.stringContaining("web.archive.org/web/")]);
    expect(links[0]?.textContent).toMatch(/Units · Daryk · archive\.org copy of/);
  });
});
