// The list of sites: whether each is still there, its orders, a search by name, status and content, and what a search that finds nothing offers.
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { ARCHAEOLOGY_LEADS } from "../../data/archaeology-leads";
import { SITE_STATUS } from "../../data/site-status";
import { partDate, siteStanding } from "./archaeology";
import { SITE_ROWS, siteDate, siteWorks } from "./fan-lists";
import SitesPage from "./SitesPage";

afterEach(cleanup);

const names = () => [...document.querySelectorAll(".sr-row__name")].map((node) => node.textContent ?? "");
const show = (search = "") => render(<MemoryRouter initialEntries={[`/battletech/fan-tros/sites${search}`]}><SitesPage /></MemoryRouter>);
const choose = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("the status of a site", () => {
  it("is known for every row, agrees with its lead, and has a true date", () => {
    expect(new Set(Object.keys(SITE_STATUS))).toEqual(new Set(SITE_ROWS.map((row) => row.id.replace(/^live /, ""))));
    for (const lead of ARCHAEOLOGY_LEADS) expect(SITE_STATUS[lead.id]?.state === "Dead", lead.id).toBe(lead.offline === true);
    for (const [id, { state, updated, saved }] of Object.entries(SITE_STATUS)) {
      for (const date of [updated, saved]) if (date !== undefined) expect(date, id).toMatch(/^(19|20)\d\d(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/);
      if (saved !== undefined) expect([state, updated], id).toEqual(["Dead", undefined]);
      if (updated !== undefined && state !== "Dead") expect(updated >= "2025" ? "Live" : "Stale", id).toBe(state);
    }
    for (const row of SITE_ROWS) expect(siteWorks(row), row.id).toBeGreaterThan(0);
  });

  it("says a date as far as it is known", () => {
    expect([partDate("2008"), partDate("2008-02"), partDate("2008-02-05")]).toEqual(["2008", "Feb 2008", "5 Feb 2008"]);
    expect(siteStanding("kdbx2")).toBe("Dead · last update 2004");
    expect(siteStanding("dbx")).toBe("Dead · last saved 30 Mar 2002");
    expect(siteStanding("bcg3025")).toBe("Stale · last update 26 Feb 2019");
    expect(siteStanding("sorrowclown")).toBe("Stale");
  });
});

describe("the list of sites", () => {
  it("opens by name, and sorts by the last update first or second", () => {
    show();
    const byName = names();
    expect(byName).toEqual([...byName].sort((a, b) => a.localeCompare(b, "en", { ignorePunctuation: true, numeric: true })));
    choose("Sort by", "newest");
    const newest = [...SITE_ROWS].map(siteDate).filter((date) => date !== undefined).sort().at(-1);
    // The longest name that fits: BattleTec is not BattleTech Future.
    const first = SITE_ROWS.filter((row) => names()[0]?.startsWith(row.name) === true).sort((a, b) => b.name.length - a.name.length)[0];
    expect(siteDate(first ?? { id: "", name: "", meta: "" })).toBe(newest);
    choose("Sort by", "status");
    choose("Then by", "oldest");
    const metas = [...document.querySelectorAll(".sr-row__meta")].map((node) => node.textContent ?? "");
    expect(metas.every((meta) => meta.startsWith("Live"))).toBe(true);
  });

  it("filters by status and by kind of work together", () => {
    show();
    choose("Status", "Dead");
    choose("Sites with", "Units");
    const wanted = SITE_ROWS.filter((row) => row.values?.["status"]?.includes("Dead") === true && row.values["kind"]?.includes("Units") === true).length;
    expect(wanted).toBeGreaterThan(20);
    expect(screen.getByRole("status").textContent).toContain(`${String(wanted)} sites.`);
  });

  it("finds a site by its status, its kinds of work and a title on it", async () => {
    show("?q=stale%20campaigns");
    expect(names().length).toBeGreaterThan(0);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "jormungand" } });
    await waitFor(() => { expect(names().some((name) => name.startsWith("Nice Guy"))).toBe(true); });
  });

  it("offers the request form, with the words filled in, when it has no such site", async () => {
    show("?q=qwzx%20den");
    await waitFor(() => {
      expect(screen.getAllByRole("link", { name: "Ask us to add it" }).map((link) => link.getAttribute("href")?.split("/issues/")[1])).toContain("new?template=missing-site.yml&site=qwzx%20den");
    });
  });
});
