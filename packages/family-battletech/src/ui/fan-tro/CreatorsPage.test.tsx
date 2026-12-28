// The list of creators and the page of one: the order, the filters, the search, and what a creator's page gathers.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { SHARED_SITE_PEOPLE } from "../../data/shared-site-people";
import CreatorPage from "./CreatorPage";
import CreatorsPage from "./CreatorsPage";
import MakerWorksPage from "./MakerWorksPage";
import { makerHref } from "./archaeology";
import { CREATOR_ROWS, creatorByName } from "./creators";

afterEach(cleanup);

const names = () => [...document.querySelectorAll(".sr-row__name")].map((node) => node.textContent ?? "");
const list = () => render(<MemoryRouter><CreatorsPage /></MemoryRouter>);
const open = (name: string) => render(<MemoryRouter initialEntries={[makerHref(name)]}><CreatorPage /></MemoryRouter>);
const choose = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("the list of creators", () => {
  it("opens by name, and sorts by how much there is", () => {
    list();
    const byName = names();
    expect(byName.length).toBeGreaterThan(5);
    expect(byName).toEqual([...byName].sort((a, b) => a.localeCompare(b, "en", { ignorePunctuation: true, numeric: true })));
    choose("Sort by", "works");
    expect(names()[0]).toBe("Kirbanzo");
    choose("From", "Solaris7");
    expect(names()[0]).toContain("Thunder");
  });

  it("filters by kind of work and by place together, and finds a creator by a site or a work", () => {
    list();
    choose("Creators of", "Scenarios");
    choose("From", "Recovered sites");
    const wanted = CREATOR_ROWS.filter((row) => row.values?.["kind"]?.includes("Scenarios") === true && row.values["from"]?.includes("Recovered sites") === true).length;
    expect(screen.getByRole("status").textContent).toContain(`${String(wanted)} creators.`);
    choose("Creators of", "");
    choose("From", "");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "battletech reader" } });
    expect(names()).toContain("Centurion13");
  });
});

describe("a creator's page", () => {
  it("gathers the units, the sites and what was written on the old Solaris7", async () => {
    open("James the Dark");
    expect(await screen.findByText("Stories and articles on the old Solaris7 (30)", undefined, { timeout: 5000 })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Units in the app" }).getAttribute("href")).toBe("/battletech/fan-tros/units?creator=James%20the%20Dark");
    cleanup();
    open("CJ_Keys");
    expect(screen.getByRole("link", { name: "Henderson Armaments" })).toBeTruthy();
    expect(screen.getByText("42 works, made with others")).toBeTruthy();
    cleanup();
    open("lerxst");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Lerxst");
    expect(document.querySelectorAll("details a")).toHaveLength(creatorByName("Lerxst")?.counts.Fiction ?? 0);
  });

  it("ties a creator's sites together where it is proven, and lists what they have on Mordel", async () => {
    open("Thunder");
    expect(document.body.textContent).toContain("One creator on several sites: Eight designs");
    const list = screen.getByRole("link", { name: "Mordel.net" }).getAttribute("href") ?? "";
    cleanup();
    render(<MemoryRouter initialEntries={[list]}><MakerWorksPage /></MemoryRouter>);
    expect(await screen.findByText(new RegExp(`^${String(SHARED_SITE_PEOPLE["mordel"]?.people.find(([name]) => name === "Thunder")?.[1])} designs\\. Page 1 of`), undefined, { timeout: 5000 })).toBeTruthy();
    expect(document.querySelector("a.sr-row")?.getAttribute("href")).toMatch(/^https:\/\/www\.mordel\.net\/tro\.php\?a=vt&ut=(bm|cv|im|pm)&id=\d+$/);
    cleanup();
    open("Rook");
    expect(screen.getByRole("link", { name: "Rook (Mordel)" })).toBeTruthy();
  });

  it("says when there is nobody of that name", () => {
    open("nobody at all");
    expect(document.body.textContent).toMatch(/creator/);
    expect(screen.queryByRole("heading", { name: "nobody at all" })).toBeNull();
  });
});
