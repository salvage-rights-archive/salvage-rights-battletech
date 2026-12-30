// The entries of a chassis that many designed: everyone is named, the numbered IICs are one entry, and the versions we do not hold are listed with their designers.
import { cleanup, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { OTHER_VERSION_PARTS, OTHER_VERSIONS } from "../../data/other-versions";
import { UNIT_ROWS } from "./fan-lists";
import { techInEntry } from "./mech-facts";
import { FAN_UNITS, designerLine, designersIn, groupFanUnits, optionLabel } from "./fan-units";
import { versionPlace, versionsDigest, versionsKey } from "./other-versions";
import type { VersionsDigest } from "./other-versions";
import UnitPage from "./UnitPage";
import VersionsPage from "./VersionsPage";

afterEach(cleanup);
const GROUPS = groupFanUnits(FAN_UNITS);
const entry = (id: string) => GROUPS.find((group) => group.models.some((unit) => unit.id === id)) ?? expect.fail(`${id} is in no entry`);

describe("an entry with several designers", () => {
  it("names all of them, and whose the chosen model is", () => {
    const group = entry("solaris7-1682");
    expect(designersIn(group)).toEqual(expect.arrayContaining(["Wolfshadow", "cmstea0", "Prince"]));
    const prince = group.models.find((unit) => unit.by === "Prince") ?? expect.fail("no UrbanMech by Prince");
    expect(designerLine(prince, group)).toMatch(/^Designers: Grey's Shadow, Hailey Saint, A\.K\., Wolfshadow, cmstea0, Prince.*\. This model: Prince$/);
    expect(optionLabel(prince, group)).toContain("Prince");
    render(<MemoryRouter initialEntries={[`/battletech/fan-tros/units/unit?id=${prince.id}`]}><UnitPage /></MemoryRouter>);
    expect(document.body.textContent).toContain("Designers: Grey's Shadow, Hailey Saint, A.K., Wolfshadow, cmstea0, Prince");
    expect(UNIT_ROWS.find((row) => row.group.models.some((unit) => unit.id === prince.id))?.by).toContain("Grey's Shadow, Hailey Saint, A.K. and 3 more");
  });

  it("says one designer once", () => {
    const group = entry("solaris7-5119");
    expect(designerLine(group.models[0], group)).toBe("Designer: Ryushiroi");
  });
});

describe("the numbered versions of a IIC", () => {
  it("are one entry, by tonnage, and the omni version has its own", () => {
    const group = entry("solaris7-5119");
    expect(group.models.map((unit) => [unit.id, unit.model, unit.mass])).toEqual([["solaris7-5119", "2", "30 t"], ["solaris7-6517", "3", "30 t"], ["solaris7-6784", "4", "30 t"]]);
    expect(entry("tro42-pub-u2c-omni-prime")).not.toBe(group);
    expect(GROUPS.filter((one) => / IIC \d+$/.test(one.chassis))).toEqual([]);
  });
});

describe("the versions that a site filed under a name of their own", () => {
  it.each([
    ["Archer IIC", "70 t", ["solaris7-1512", "solaris7-11362", "solaris7-11363"], ["Feor", "Shuriken"]],
    ["Devastator IIC", "100 t", ["solaris7-2896", "solaris7-12154", "solaris7-12157"], ["Lars", "Havoc"]],
    ["Nachtjager", "100 t", ["solaris7-fighter-262", "solaris7-fighter-268"], ["Undertaker"]],
    ["Angel Flash", "100 t", ["bcg3025-angel-flash-type-1-afl-1", "bcg3025-angel-flash-type-2-afl-2"], ["Boomer"]],
    ["Atlas Killer", "100 t", ["pleiades-atlas-killer-ask-1", "pleiades-atlas-killer-2"], []],
    ["Ha Otoko", "65 t", ["solaris7-forum-ha-otoko-hko-1d", "solaris7-bay-nb-ha-otoko-2"], ["dethokay", "Nuts and Bolts catalog"]],
    ["Annihilator", "100 t", ["solaris7-13702", "solaris7-9138"], ["Feor"]],
    ["Quickdraw", "60 t", ["solaris7-2700", "tro42-dsca-is-quickdraw1-prime"], ["Warlock"]],
    ["Griffin", "55 t", ["bcg3025-griffin-type-12-grf-12", "solaris7-181"], ["Rifleman Taro"]],
    ["Devastator", "100 t", ["solaris7-452", "solaris7-17955"], ["Cypher Himura"]],
    ["Sagittaire", "95 t", ["solaris7-448", "solaris7-bay-sagittaire-refit"], ["Cypher Himura"]],
    ["Pillager", "100 t", ["solaris7-3137", "sampson-pillager-2"], ["Ek chuah"]],
    ["Supernova", "90 t", ["solaris7-3465", "solaris7-9100"], ["Ek chuah"]],
    ["King Crab", "100 t", ["solaris7-bay-nb-king-crab-x", "opentro-kgc-000v"], ["Ghost_Bear"]],
    ["Phoenix Hawk", "45 t", ["solaris7-5984", "solaris7-1307-erll"], ["Ironraven"]],
    ["Pathfinder", "70 t", ["solaris7-8848", "solaris7-5700"], ["Ironraven"]],
    ["Lamia", "35 t", ["solaris7-8618", "solaris7-8297"], ["Kit"]],
    ["Kanga", "50 t", ["clan2830-kanga-2", "solaris7-vehicle-forum-kanga-sow"], ["James Shirley", "User R.K. (2)"]],
    ["Behemoth CV", "100,000 t", ["solaris7-ship-1376", "solaris7-ship-1379", "solaris7-ship-1378"], ["serack"]],
    ["Shadow Hawk", "55 t", ["solaris7-1451", "solaris7-2258-standard", "solaris7-2258-2w3"], ["OdMagnus", "Warlock"]],
  ])("are in the entry of the %s", (chassis, mass, ids, designers) => {
    const [group, ...more] = GROUPS.filter((one) => one.chassis === chassis && one.mass === mass);
    expect(more).toEqual([]);
    expect(group?.models.map((unit) => unit.id)).toEqual(expect.arrayContaining(ids));
    expect(group === undefined ? [] : designersIn(group)).toEqual(expect.arrayContaining(designers));
  });

  it("say the tech base of each model where it differs", () => {
    const group = entry("solaris7-bay-nb-ha-otoko-2");
    expect(["solaris7-forum-ha-otoko-hko-1d", "solaris7-bay-nb-ha-otoko-2"].map((id) => techInEntry(id, group))).toEqual(["mixed tech", "Clan tech"]);
    render(<MemoryRouter initialEntries={["/battletech/fan-tros/units/unit?id=solaris7-bay-nb-ha-otoko-2"]}><UnitPage /></MemoryRouter>);
    expect(document.body.textContent).toContain("65 t, Clan tech");
    expect(techInEntry("solaris7-5119", entry("solaris7-5119"))).toBeUndefined();
  });

  it("leaves the pairs that only share a name apart", () => {
    for (const [one, other] of [["Cross Bow", "Crossbow"], ["Light Bringer", "Lightbringer"], ["Widow-Maker", "Widowmaker"]]) {
      expect(GROUPS.filter((group) => group.chassis === one || group.chassis === other).length, one).toBeGreaterThan(1);
    }
  });
});

describe("the versions the app does not hold", () => {
  it("are counted as the digests have them, and each has a place", () => {
    const held = Object.assign({}, ...Array.from({ length: OTHER_VERSION_PARTS }, (_, part) => (JSON.parse(readFileSync(resolve(process.cwd(), `digests/list/versions-${String(part)}.json`), "utf8")) as { data: VersionsDigest }).data)) as VersionsDigest;
    expect(Object.fromEntries(Object.entries(held).map(([key, rows]) => [key, rows.length]))).toEqual(Object.fromEntries(Object.entries(OTHER_VERSIONS).map(([key, [versions]]) => [key, versions])));
    for (const row of Object.values(held).flat()) {
      const { site, to, href } = versionPlace(row[2]);
      expect([row[0], site !== "", (to ?? href) !== undefined]).toEqual([row[0], true, true]);
    }
    // Two spellings of one name (Cross Bow, Crossbow) are two entries with one list.
    const keys = [...new Set(GROUPS.flatMap((group) => versionsKey(group) ?? []))];
    expect(keys.sort(), "run docs/archive-org-archaeology/build-versions.mjs again: the fan units changed").toEqual(Object.keys(OTHER_VERSIONS).sort());
    for (const key of keys) expect(versionsDigest(key)).toMatch(/^list\/versions-\d$/);
  });

  it("are listed with their designers", async () => {
    render(<MemoryRouter initialEntries={["/battletech/fan-tros/units/versions?id=solaris7-1682&q=Breetai"]}><VersionsPage /></MemoryRouter>);
    expect(await screen.findByText(/^1 version\b/)).toBeTruthy();
    const row = document.querySelector("a.sr-row");
    expect(row?.textContent).toBe('Urbanmech UM-80 Designer: Breetai · Solaris7 armory "Black Hawk Mechworks"');
    expect(row?.getAttribute("href")).toContain("author=Breetai#armory-new-787");
  });
});
