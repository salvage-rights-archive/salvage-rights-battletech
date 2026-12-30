// One entry for each chassis wherever fan units are listed (chassis-groups.ts), and the page that lists every maker's.
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { PLEIADES_WITHOUT_CARD } from "../../data/fan-tro-wiring";
import { loadDigest } from "@salvage-rights/shared";
import { SOLARIS7_BAYS } from "../../data/solaris7-bays";
import { SOLARIS7_FIGHTERS, SOLARIS7_OMNIS, SOLARIS7_UNITS, SOLARIS7_VEHICLES } from "../../data/solaris7-units";
import type { Solaris7BayDigest } from "../../data/solaris7-bays";
import AsFanMade from "../as/AsFanMade";
import ChassisList from "./ChassisList";
import { countText, groupByChassis } from "./chassis-groups";
import { FAN_UNITS, designerOf, SOLARIS7_MAKER, armoryUnits, choiceWord, groupFanUnits, optionLabel } from "./fan-units";
import type { FanUnit } from "./fan-units";
import { unitDrawing } from "./unit-drawings";
import UnitPage from "./UnitPage";
import { SAMPSON_INDEX } from "../../data/archaeology-sampson";
import { sampsonUnitsOf } from "./sampson-records";

afterEach(cleanup);

const GROUPS = groupFanUnits(FAN_UNITS);
/** The makers' units without the armories' hundreds. */
const MAKERS = groupFanUnits(FAN_UNITS.filter((one) => one.maker !== SOLARIS7_MAKER && one.mordel === undefined));
const unit = (over: Partial<FanUnit>): FanUnit => ({ chassis: "Atlas", type: "'Mech", mass: "100 t", id: "a", name: "Atlas A", model: "A", maker: "One", about: "/", editor: "/", wiring: [], ...over });

describe("our drawings", () => {
  const page = (id: string) => render(<MemoryRouter initialEntries={[`/battletech/fan-tros/units/unit?id=${id}`]}><UnitPage /></MemoryRouter>);

  it("shows each Gremlin its own drawing, with the designer named, and none on a unit we have not drawn", () => {
    page("tro42-l2is-gremlin1");
    expect(screen.getByRole("img", { name: /large ringed laser/ })).toBeTruthy();
    expect(screen.getByText("Idea and original design: BeerRunner. New drawing: Salvage Rights Archive Team, made from our own 3D model of the unit in our own pose, not from the original picture. Inked with FLUX.2 klein 4B.")).toBeTruthy();
    expect(screen.getByText(/^Turn this picture into a black ink line drawing.* domed glass lens/)).toBeTruthy();
    expect(screen.getByText(/^Step 1: .* our own 3D model .* not the designer's artwork, and this prompt\./)).toBeTruthy();
    cleanup();
    page("tro42-l2is-gremlin1-b");
    expect(screen.getByRole("img", { name: /long particle cannon/ })).toBeTruthy();
    cleanup();
    const undrawn = GROUPS.find((group) => group.models.every(({ id }) => unitDrawing(id) === undefined))?.models[0];
    page(undrawn?.id ?? "");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(undrawn?.chassis);
    expect(document.querySelector("figure")).toBeNull();
    expect(screen.queryByText("Print it in 3D")).toBeNull();
  });
});

describe("a unit that changes shape", () => {
  const page = (id: string) => render(<MemoryRouter initialEntries={[`/battletech/fan-tros/units/unit?id=${id}`]}><UnitPage /></MemoryRouter>);
  const files = () => within(screen.getByRole("region", { name: "Print it in 3D", hidden: true })).getAllByRole("link", { hidden: true }).map((link) => (link.getAttribute("href") ?? "").split("/").at(-1));

  it("shows the drawing of the shape the reader picks, and has a print file for each", async () => {
    const user = userEvent.setup();
    page("team-perigrine-falcon-pgfl-1sr");
    const shapes = within(screen.getByRole("group", { name: "Shape shown" }));
    expect(shapes.getAllByRole("button").map((button) => button.textContent)).toEqual(["'Mech", "Fighter", "AirMech"]);
    await user.click(shapes.getByRole("button", { name: "Fighter" }));
    expect(screen.getByRole("img", { name: /PGFL-1SR fighter/ })).toBeTruthy();
    expect(files()).toEqual(["perigrine-mini.zip", "perigrine-display.zip", "perigrinef-mini.zip", "perigrinef-display.zip", "perigrinea-mini.zip", "perigrinea-display.zip", "print"]);
    expect(screen.getByText("Unit design: Salvage Rights Archive Team, from an idea by User B. New drawing: Salvage Rights Archive Team, made from our own 3D model of the unit in our own pose. Inked with FLUX.2 klein 4B.")).toBeTruthy();
  });

  it("offers the files of both modes on the page of either, its own first, and never another version's", () => {
    page("team-moat-dvb-1t-submarine");
    expect(screen.queryByRole("group", { name: "Shape shown" })).toBeNull();
    expect(files()).toEqual(["moatts-mini.zip", "moatts-display.zip", "moatt-mini.zip", "moatt-display.zip", "print"]);
    expect(screen.getAllByRole("heading", { level: 3, hidden: true }).map((one) => one.textContent)).toEqual(["Submarine mode", "Hydrofoil mode"]);
  });
});

describe("a version its page only describes", () => {
  it.each(["tro42-l2is-basilisk1-ii", "tro42-vehicles-otb-2swoutback", "tro42-aerotech-bloodhawk1-2su"])("says that %s is reconstructed, and does not call its figures the page's", (id) => {
    render(<MemoryRouter initialEntries={[`/battletech/fan-tros/units/unit?id=${id}`]}><UnitPage /></MemoryRouter>);
    expect(screen.getByText(/^Reconstructed: its page describes this v/)).toBeTruthy();
    expect(screen.queryByText(/We built it from the figures/)).toBeNull();
    cleanup();
    render(<MemoryRouter initialEntries={["/battletech/fan-tros/units/unit?id=tro42-l2is-basilisk1"]}><UnitPage /></MemoryRouter>);
    expect(screen.queryByText(/^Reconstructed/)).toBeNull();
    expect(screen.getByText(/We built it from the figures printed there/)).toBeTruthy();
  });
});

describe("a unit whose designer nobody names", () => {
  it("credits the artist who signed its drawing with the art alone", () => {
    render(<MemoryRouter initialEntries={["/battletech/fan-tros/units/unit?id=tro42-l2c-crockett2c"]}><UnitPage /></MemoryRouter>);
    expect(document.body.textContent).toContain("Designer: unknown. Original design art: Paul Pounds");
    expect(document.body.textContent).not.toMatch(/(Designed by|original design:) Paul Pounds/);
  });
});

describe("our printable models", () => {
  it.each([["tro42-l2is-gremlin1", "gremlin-gr1"], ["tro42-l2is-gremlin1-a", "gremlin-gr1a"], ["tro42-l2is-gremlin1-b", "gremlin-grb"], ["tro42-l2is-hopper1", "hopper"], ["tro42-vehicles-lns-1swlunis1", "lunis"]])("offers both sizes of %s, and the files are there", (id, file) => {
    render(<MemoryRouter initialEntries={[`/battletech/fan-tros/units/unit?id=${id}`]}><UnitPage /></MemoryRouter>);
    const links = within(screen.getByRole("region", { name: "Print it in 3D" })).getAllByRole("link").map((link) => link.getAttribute("href") ?? "");
    expect(links.map((href) => href.slice(href.lastIndexOf("/") + 1))).toEqual([`${file}-mini.zip`, `${file}-display.zip`, "print"]);
    for (const href of links.slice(0, 2)) expect(existsSync(resolve(process.cwd(), "digests/model", href.slice(href.lastIndexOf("/") + 1)))).toBe(true);
  });
});

describe("the chassis rule", () => {
  it("puts models under one chassis only where name, type and tonnage agree", () => {
    const items = [
      unit({ id: "a" }),
      unit({ id: "b", chassis: "atlas " }),
      unit({ id: "c", mass: "95 t" }),
      unit({ id: "d", type: "Vehicle" }),
      unit({ id: "e", chassis: "Atlas II" }),
    ];
    expect(groupByChassis(items, (one) => one).map((group) => group.models.map((one) => one.id))).toEqual([["a", "b"], ["c"], ["d"], ["e"]]);
    expect(countText(groupFanUnits(items))).toBe("4 chassis, 5 models");
  });

  it("puts every maker's models under the chassis, and names the maker in the choice only then", () => {
    const [mixed] = groupFanUnits([unit({ id: "a" }), unit({ id: "b", model: "B", maker: "Two" })]);
    expect(mixed?.models.map((one) => optionLabel(one, mixed))).toEqual(["A (One)", "B (Two)"]);
    const [own] = groupFanUnits([unit({ id: "a" }), unit({ id: "b", model: "B" })]);
    expect(own?.models.map((one) => optionLabel(one, own))).toEqual(["A", "B"]);
  });

  it.each([
    ["Cricket", "30 t", "solaris7-6686", "tro42-l2is-cricket1"],
    ["Aurora", "45 t", "solaris7-bay-nb-aurora-arr-83", "tro42-l2c-aurora1"],
    ["Mosquito", "20 t", "bcg3025-mosquito-msq-1s", "tro42-l2is-mosquito1"],
  ])("keeps the two creators' %s of %s apart", (chassis, mass, one, other) => {
    const groups = GROUPS.filter((group) => group.chassis === chassis && group.mass === mass);
    expect(groups.map((group) => group.models.map((unit) => unit.id)).sort()).toEqual([[one], [other]].sort());
    expect(new Set(groups.map((group) => group.key)).size).toBe(2);
  });

  it.each([
    ["sampson-sl-black-widow", "tro42-l2is-black-widow-bw-7a"],
    ["solaris7-10014", "pleiades-cavalier-cav-1"],
    ["solaris7-6653", "bcg3025-cheshire-cat-ccc-6t"],
    ["solaris7-file-dauntless6529", "solaris7-7932"],
    ["solaris7-1182", "solaris7-bay-defender-dfndr-1"],
    ["solaris7-7955", "mfuk-katyusha-1a"],
    ["solaris7-bay-nb-kshatriya-ksat-k1", "btbooks-ksh-t01"],
    ["solaris7-6208", "solaris7-1474-standard"],
    ["bcg3025-serpent-sur-4t", "tro42-l2is-serpent1-prime"],
    ["solaris7-bay-nb-sidewinder", "tro42-dsca-is-sidewinder1-prime"],
    ["mfuk-templar-crg-1g", "mfuk-templar-crd-6t"],
    ["tro42-l1-nx-1b-nyx", "solaris7-bay-prince-s-goofy-ideas-republic-of-the-sphere-mechs-2"],
    ["solaris7-8089", "solaris7-file-warhammer657"],
  ])("keeps %s apart from %s, another chassis of its name", (one, other) => {
    const holds = (id: string) => GROUPS.filter((group) => group.models.some((unit) => unit.id === id));
    expect(holds(one).map((group) => group.models.map((unit) => unit.id))).toEqual([[one]]);
    expect(holds(other)).toHaveLength(1);
  });

  it("lists a IIC of a canon chassis under a chassis of its own, never as a model of the Inner Sphere one", () => {
    // Queek One-Eye's Felis Domesticus, both models of it their own work, is one chassis.
    const stray = GROUPS.filter((group) => group.models.length > 1 && !/IIC/.test(group.chassis)).flatMap((group) => group.models.filter((unit) => /\bIIC\b/.test(unit.model)).map((unit) => unit.id));
    expect(stray).toEqual(["solaris7-9048"]);
    expect(GROUPS.find((group) => group.chassis === "Highlander IIC" && group.mass === "90 t")?.models.map((unit) => unit.id)).toContain("solaris7-1364");
  });

  it("gives the 50-ton Taskmasters an entry for each designer, the TSK models in one", () => {
    const groups = GROUPS.filter((group) => group.chassis === "Taskmaster" && group.mass === "50 t");
    expect(groups.map((group) => group.models.map((unit) => unit.model).sort()).sort()).toEqual([["TSEMP"], ["TSK-A1", "TSK-A1s", "TSK-A2"], ["TSM-5X"]]);
    expect(new Set(groups.map((group) => group.key)).size).toBe(3);
  });

  it("groups the app's fan units, and keeps chassis of another name or tonnage apart", () => {
    const several = MAKERS.filter((group) => group.models.length > 1);
    expect(several.map((group) => [group.chassis, group.type, group.models.length])).toEqual([
      ["Avenger", "Vehicle", 5],
      ["Arrow II", "Aerospace fighter", 2],
      ["Conqueror", "DropShip", 3],
      ["Bishop", "'Mech", 2],
      ["Cavalier", "'Mech", 2],
      ["Sparrow", "'Mech", 2],
      ["Atlas Killer", "'Mech", 2],
      ["Piranha IIC", "'Mech", 3],
      ["Hammerhands", "'Mech", 4],
      ["Huntsman", "'Mech", 3],
      ["Rifleman", "'Mech", 4],
      ["Blackjack", "'Mech", 3],
      ["Quarterback", "'Mech", 4],
      ["Dart", "Vehicle", 2],
      ["Hardsuit", "Battle armor", 2],
      ["Bastage", "'Mech", 3],
      ["Beowulf IIC", "'Mech", 2],
      ["Joker", "'Mech", 2],
      ["Knight", "'Mech", 2],
      ["Squee", "'Mech", 5],
      ["Tower", "'Mech", 4],
      ["Warhammer", "'Mech", 6],
      ["Werewolf (Tracker)", "'Mech", 2], ["Beagle", "Vehicle", 2],
      ["Goblin", "Vehicle", 32],
      ["Kanga", "Vehicle", 2],
      ["Tyr", "Aerospace fighter", 4],
      ["Vincent Mk 43", "WarShip", 2],
      ["JagerMech", "'Mech", 9],
      ["King Crab", "'Mech", 5],
      ["Shadow Hawk", "'Mech", 10],
      ["Hunchback", "'Mech", 6],
      ["Crab", "'Mech", 4],
      ["JagerMech IIC", "'Mech", 2],
      ["Katyusha", "'Mech", 2],
      ["Rifleman II", "'Mech", 2],
      ["Hades", "'Mech", 8],
      ["Iron Bear", "'Mech", 7],
      ["Lykophos", "'Mech", 5],
      ["Tree Frog", "'Mech", 6],
      ["Wind Coyote", "'Mech", 7],
      ["Wotan", "'Mech", 6],
      ["Timber Wolf", "'Mech", 9],
      ["Steam Hammer", "'Mech", 6],
      ["Zeus", "'Mech", 5],
      ["Taskmaster", "'Mech", 3],
      ["Archer", "'Mech", 6],
      ["Leshy", "'Mech", 2],
      ["Hailstorm II", "'Mech", 2],
      ["Hailstorm", "'Mech", 2],
      ["Lightbringer", "'Mech", 2],
      ["Screamer", "'Mech", 4],
      ["Screamer II", "'Mech", 4],
      ["Bumblebee", "'Mech", 4],
      ["Kshatriya", "'Mech", 4],
      ["Ramjet", "'Mech", 4],
      ["Epicyon", "'Mech", 7],
      ["Agamemnon", "'Mech", 6],
      ["Awesome", "'Mech", 6],
      ["Battle Fury", "'Mech", 7],
      ["Catapult", "'Mech", 8],
      ["Halberd", "'Mech", 7],
      ["Hunchback", "'Mech", 6],
      ["Quickdraw", "'Mech", 6],
      ["Shirotachi", "'Mech", 6],
      ["Shuriken", "'Mech", 5],
      ["SideWinder", "'Mech", 6],
      ["Skirmisher", "'Mech", 2],
      ["Thunderbolt", "'Mech", 8],
      ["Mongoose IIC", "'Mech", 5],
      ["Supernova II", "'Mech", 7],
      ["Super Phoenix Hawk", "'Mech", 4],
      ["Antipode", "'Mech", 2],
      ["Domino", "'Mech", 2],
      ["Crockett IIC", "'Mech", 3],
      ["Grey Wolf", "'Mech", 6],
      ["Mist Hunter", "'Mech", 7],
      ["Tigershark", "'Mech", 6],
      ["Tomahawk", "'Mech", 10],
      ["Veloceraptor", "'Mech", 3],
      ["Basilisk", "'Mech", 2],
      ["Black Widow", "'Mech", 2],
      ["Camelot", "'Mech", 4],
      ["Gecko", "'Mech", 3],
      ["Garnet", "'Mech", 5],
      ["Intruder", "'Mech", 3],
      ["Flanker", "'Mech", 8],
      ["Pagan", "'Mech", 3],
      ["Wolverine", "'Mech", 5],
      ["Mangonel", "'Mech", 2],
      ["RoadRunner", "'Mech", 3],
      ["Blitz", "'Mech", 2],
      ["Cetan", "'Mech", 2],
      ["Gremlin", "'Mech", 3],
      ["Outlander", "'Mech", 4],
      ["Ryksein", "'Mech", 3],
      ["Zealot", "'Mech", 3],
      ["IS-Loki", "'Mech", 6],
      ["Nova Wolf", "'Mech", 9],
      ["Clydesdale", "'Mech", 2],
      ["Cockroach", "'Mech", 3],
      ["Fly Swatter", "'Mech", 2],
      ["Omen", "'Mech", 2],
      ["Thunder Chief", "'Mech", 2],
      ["Serpent", "'Mech", 7],
      ["UberUrbie", "'Mech", 2],
      ["UrbanMech II", "'Mech", 6],
      ["UrbanMech IIC Omni Prototype", "'Mech", 6],
      ["UrbanMech", "'Mech", 3],
      ["Warbow", "'Mech", 5],
      ["Hellbringer", "'Mech", 3],
      ["Summoner", "'Mech", 2],
      ["Charger", "'Mech", 3],
      ["Raider", "'Mech", 2],
      ["Vitae", "'Mech", 2],
      ["Atlas", "'Mech", 4],
      ["Mountain Coyote", "'Mech", 6],
      ["Dowager", "'Mech", 3],
      ["Lancer", "'Mech", 8],
      ["Blackjack IIC", "'Mech", 5],
      ["Cryptid", "'Mech", 2],
      ["BattleMaster", "'Mech", 4],
      ["Frostbite", "'Mech", 7],
      ["Larian", "'Mech", 5],
      ["Black Scythe", "'Mech", 5],
      ["Samis", "'Mech", 3],
      ["Queen Spider", "'Mech", 7],
      ["Tonberry", "'Mech", 4],
      ["Minthara", "'Mech", 5],
      ["Canopy", "'Mech", 5],
      ["Artemyev", "'Mech", 2],
      ["Jackal", "'Mech", 2],
      ["Thunderfist", "'Mech", 8],
      ["Kestrel", "'Mech", 4],
      ["Blood Spirit", "'Mech", 8],
      ["Naginata", "'Mech", 3],
      ["Bucephalus", "'Mech", 7],
      ["Athena", "'Mech", 2],
      ["Victor IIC", "'Mech", 3],
      ["Bone Shark", "'Mech", 9],
      ["Longhorn", "'Mech", 5],
      ["Black Inferno", "'Mech", 2],
      ["Dutchman", "'Mech", 5],
      ["Siren", "'Mech", 2],
      ["Pythagoras", "'Mech", 2],
      ["Parakeet", "'Mech", 2],
      ["Quark", "'Mech", 8],
      ["Taipan", "'Mech", 3],
      ["Capra", "'Mech", 3],
      ["Haruna", "'Mech", 2],
      ["Magpie", "'Mech", 2],
      ["Fire Wasp", "'Mech", 2],
      ["Telesilla", "'Mech", 2],
      ["Dengier", "'Mech", 12],
      ["Lion", "'Mech", 5],
      ["Coriolis", "'Mech", 5],
      ["Megalodon", "'Mech", 9],
      ["Ranger", "'Mech", 4],
      ["New Dawn", "'Mech", 6],
      ["Fire Salamander", "'Mech", 2],
      ["Elemental", "'Mech", 2],
      ["Wasp LAM", "'Mech", 3],
      ["Phoenix Hawk LAM", "'Mech", 2],
      ["Crossbow", "'Mech", 5],
      ["Lightning", "'Mech", 3],
      ["Javelin", "'Mech", 2],
      ["Thunderbird", "'Mech", 2],
      ["Trebuchet IIC", "'Mech", 3],
      ["Dire Wolf", "'Mech", 2],
      ["Chu Ko Nu", "'Mech", 2],
      ["Grasshopper IIC", "'Mech", 2],
      ["Raven", "'Mech", 3],
      ["Head Hunter", "'Mech", 3],
      ["ManSlayer", "'Mech", 3],
      ["Tornado", "'Mech", 2],
      ["Ottawa", "'Mech", 6],
      ["Needler", "'Mech", 3],
      ["Chimera", "'Mech", 4],
      ["Monsoon", "'Mech", 2],
      ["Necromancer", "'Mech", 2],
      ["Spectre", "'Mech", 3],
      ["Stalwart", "'Mech", 2],
      ["Marauder", "'Mech", 3],
      ["Black Gorilla", "'Mech", 4],
      ["Labyrinth", "'Mech", 3],
      ["Slam Cat", "'Mech", 4],
      ["Hornet", "'Mech", 2],
      ["Blaster", "'Mech", 2],
      ["Stryker", "'Mech", 2],
      ["Fury", "'Mech", 3],
      ["Typhoon", "'Mech", 2],
      ["Elemental", "'Mech", 3],
      ["Spitfire", "'Mech", 2],
      ["Firebrand", "'Mech", 2],
      ["Flea", "'Mech", 4],
      ["San Andreas", "'Mech", 5],
      ["Mechanized Infantry Carrier (Hover)", "Vehicle", 2],
      ["Mechanized Infantry Carrier (Tracked)", "Vehicle", 7],
      ["Mechanized Infantry Carrier (VTOL)", "Vehicle", 2],
      ["Mechanized Infantry Carrier (Wheeled)", "Vehicle", 6],
      ["Schützenpanzerwagen", "Vehicle", 3],
      ["Lionheart", "Vehicle", 8],
      ["Armadillo Siege Tank", "Vehicle", 3],
      ["Hades", "Vehicle", 2],
      ["Kumo", "Vehicle", 3],
      ["Outback", "Vehicle", 2],
      ["Onager", "Vehicle", 2],
      ["Sabre", "Vehicle", 2],
      ["Switch Blade", "Vehicle", 2],
      ["Tracked Prime Mover", "Vehicle", 4],
      ["Sabre", "Vehicle", 5],
      ["Churchill Assault OmniTank", "Vehicle", 4],
      ["Kato Tank", "Vehicle", 7], ["Interdictor VTOL", "Vehicle", 2],
      ["Clearview", "Vehicle", 3], ["Eventide", "Vehicle", 2],
      ["Morning Glory Heavy Tank", "Vehicle", 5],
      ["Groove Weapons Carrier", "Vehicle", 5],
      ["Canyon Truck", "Vehicle", 7],
      ["Stonefish Hovertank", "Vehicle", 4],
      ["Lu Lei Attack Helicopter", "Vehicle", 3],
      ["Sturgeon Assault Craft", "Vehicle", 2],
      ["Delenn Medium Tank", "Vehicle", 2],
      ["Orestes Attack Helicopter", "Vehicle", 2],
      ["SLDF Medium Drone", "Vehicle", 2],
      ["SLDF Heavy Drone", "Vehicle", 2],
      ["Trask Helicopter", "Vehicle", 2],
      ["Ashigaru", "Vehicle", 2],
      ["Hellfire", "Vehicle", 2],
      ["Firebird", "Vehicle", 2],
      ["Gazelle Transport", "Vehicle", 3],
      ["Katzchen", "Vehicle", 2],
      ["Missile Launcher", "Vehicle", 4],
      ["Zeda", "Vehicle", 2],
      ["Fast Attack Transport", "Vehicle", 2],
      ["Ferret Light Scout VTOL", "Vehicle", 2],
      ["Typhon Heavy OmniTank", "Vehicle", 4],
      ["Yuxa Heavy Hover Tank", "Vehicle", 5],
      ["Zebu", "Support vehicle", 2],
      ["Protector", "Support vehicle", 2],
      ["Ruslan", "Support vehicle", 2],
      ["ISP Spill Response Vessel", "Support vehicle", 2],
      ["Hulk Class Riverine Support Barge", "Support vehicle", 2],
      ["Esquire", "Battle armor", 5],
      ["Rooster", "Battle armor", 2],
      ["Void Walker", "Battle armor", 2],
      ["Shadow", "Battle armor", 2],
      ["Barbary", "Battle armor", 3],
      ["Piranha", "Aerospace fighter", 3],
      ["Theia II", "Aerospace fighter", 2],
      ["Bloodhawk", "Aerospace fighter", 3],
      ["Spectre II", "Conventional fighter", 2],
      ["Viper", "Aerospace fighter", 2],
      ["StarFire", "Aerospace fighter", 2],
      ["Tigershark", "Aerospace fighter", 2],
      ["Pugilist", "Aerospace fighter", 2],
      ["Slasher", "Aerospace fighter", 2],
      ["Ghoul", "ProtoMech", 3],
      ["Naga", "WarShip", 2],
      ["Half Cross", "'Mech", 2],
      ["Machine Gun Joe", "'Mech", 2],
      ["Casa Grande", "'Mech", 2],
      ["Warmaster", "'Mech", 2],
      ["Barracuda", "'Mech", 2],
      ["Braveheart", "'Mech", 2],
      ["Angel Flash", "'Mech", 2],
      ["T10 Main Battle Tank", "Vehicle", 2],
      ["Carrion Medium Tank", "Vehicle", 2],
      ["Dollhouse Heavy Support Vehicle", "Vehicle", 2],
      ["Ravelin", "Transforming unit", 4],
      ["Redoubt", "Transforming unit", 2],
      ["Palisade", "Transforming unit", 2],
      ["Bartizan", "Transforming unit", 4],
      ["Glacis", "Transforming unit", 2],
      ["Buttress", "Transforming unit", 4],
      ["Moat", "Transforming unit", 4],
    ]);
    expect(MAKERS.filter((group) => group.chassis === "Black Widow").map((group) => group.mass)).toEqual(["75 t", "50 t", "50 t", "65 t"]);
    expect(new Set(FAN_UNITS.map((one) => one.id)).size).toBe(FAN_UNITS.length);
    for (const group of GROUPS) expect([group.chassis, new Set(group.models.map((one) => optionLabel(one, group))).size]).toEqual([group.chassis, group.models.length]);
  });

  it("gives every Omni one entry, its base and all its configurations, in an armory's list and in the list of all", () => {
    const rows = [...SOLARIS7_UNITS, ...SOLARIS7_VEHICLES, ...SOLARIS7_FIGHTERS];
    const lists = new Map<string, ReturnType<typeof groupFanUnits>>();
    const listOf = (key: string) => {
      const list = lists.get(key) ?? groupFanUnits(armoryUnits(key));
      lists.set(key, list);
      return list;
    };
    for (const [omni, , layouts] of SOLARIS7_OMNIS) {
      const armories = new Set(rows.filter((row) => layouts.includes(row[0])).flatMap((row) => row[5]));
      for (const list of [GROUPS, ...[...armories].map(listOf)]) {
        const entries = list.filter((group) => group.models.some((one) => one.omni === omni));
        expect([omni, entries.length]).toEqual([omni, 1]);
        expect(entries[0]?.models.filter((one) => one.omni === omni).map((one) => one.id)).toEqual([`${omni}:base`, ...layouts]);
      }
    }
    const base = FAN_UNITS.find((one) => one.base === true && one.chassis === "Ute");
    expect([base?.name, base?.sheet?.endsWith("&c=base"), base?.card]).toEqual(["Ute Base", true, undefined]);
  });

  it("does not count an Omni's base as a model of its own", () => {
    const omni = [unit({ id: "x:base", model: "Base", omni: "x", base: true }), unit({ id: "a", omni: "x" }), unit({ id: "b", model: "B", omni: "x" })];
    expect(countText(groupFanUnits(omni))).toBe("1 chassis, 2 models");
    expect(groupFanUnits(omni).map(choiceWord)).toEqual(["configuration"]);
  });

  it("gives no chassis two entries on the Sampson site page", () => {
    const entries = new Map<string, Set<string>>();
    for (const design of SAMPSON_INDEX) {
      for (const one of sampsonUnitsOf(design.id)) {
        const key = [one.chassis, one.type, one.mass].join("|");
        entries.set(key, (entries.get(key) ?? new Set()).add(design.id));
      }
    }
    expect([...entries].filter(([, ids]) => ids.size > 1)).toEqual([]);
  });

  it("gives no bay of Solaris7 two threads titled for one chassis without saying so", async () => {
    // "Atlas AS7-D3": a chassis name, then a model with a hyphen in it. A new pair must be given its `unit`, or a reason here.
    for (const { digest } of SOLARIS7_BAYS) {
      const { bay } = await loadDigest<Solaris7BayDigest>(digest);
      const chassis = bay.works.filter((work) => work.unit === undefined).flatMap((work) => /^([A-Z][A-Za-z ]*?) [A-Z0-9]+-[A-Z0-9]+$/.exec(work.title)?.[1] ?? []);
      expect([bay.author, chassis.length]).toEqual([bay.author, new Set(chassis).size]);
    }
  });
});

describe("the chassis list", () => {
  it("shows every chassis, a page at a time", () => {
    render(<MemoryRouter><ChassisList groups={MAKERS} noun="chassis" /></MemoryRouter>);
    // By its text: a look by role works out the role and name of everything on the page, and near the end that is every chassis we have, at each press.
    const moreButton = () => [...document.querySelectorAll("button")].find((one) => one.textContent.startsWith("Show more"));
    expect(moreButton()).toBeDefined();
    for (let more = moreButton(); more !== undefined; more = moreButton()) fireEvent.click(more);
    const labels = new Set([...document.querySelectorAll("select")].map((one) => one.getAttribute("aria-label") ?? one.labels[0]?.textContent));
    expect(MAKERS.filter((one) => one.models.length > 1 && !labels.has(`${one.chassis} ${choiceWord(one)}`)).map((one) => one.chassis)).toEqual([]);
  });

  it("names and links both sites of a design that two of them show, in the list and on its page", () => {
    const whiplash = GROUPS.filter((group) => group.models.some((one) => one.also !== undefined));
    expect(whiplash.map((group) => group.models.map((one) => one.id))).toEqual([["solaris7-file-whiplash3317-omni"]]);
    const own = whiplash[0]?.models[0];
    render(
      <MemoryRouter>
        <ChassisList groups={whiplash} noun="chassis" />
      </MemoryRouter>,
    );
    const hrefOf = (name: string): string | null => screen.getAllByRole("link", { name })[0]?.getAttribute("href") ?? null;
    expect([hrefOf(SOLARIS7_MAKER), hrefOf("DropShipCommand Tech Readout")]).toEqual([own?.about, "/battletech/fan-tros/archaeology/site?id=tro42"]);
    cleanup();
    render(
      <MemoryRouter initialEntries={["/battletech/fan-tros/units/unit?id=solaris7-file-whiplash3317-omni"]}>
        <UnitPage />
      </MemoryRouter>,
    );
    expect([hrefOf(SOLARIS7_MAKER), hrefOf("DropShipCommand Tech Readout"), hrefOf("Its page in the DropShipCommand Tech Readout")]).toEqual([own?.about, "/battletech/fan-tros/archaeology/site?id=tro42", "http://www.tro42.com/DSCA/IS/whiplash1.html"]);
  });

  it("opens every model of a chassis", () => {
    // One chassis at a time: every choice draws the list again, and with the whole list that took 20 seconds.
    for (const group of MAKERS.filter((one) => one.models.length > 1)) {
      const { unmount } = render(<MemoryRouter><ChassisList groups={[group]} noun="chassis" /></MemoryRouter>);
      const choice = screen.getByLabelText<HTMLSelectElement>(`${group.chassis} ${choiceWord(group)}`);
      for (const one of group.models) {
        fireEvent.change(choice, { target: { value: one.id } });
        expect(screen.getByRole("link", { name: `${one.name}: Open` }).getAttribute("href")).toBe(one.editor);
        expect(screen.queryByRole("link", { name: `${one.name}: Alpha Strike card` })?.getAttribute("href")).toBe(one.card);
      }
      unmount();
    }
  });
});

describe("the Alpha Strike home's fan-made list", () => {
  it("has one row for each chassis, and leaves out the designs without a complete card", async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><AsFanMade /></MemoryRouter>);
    await user.click(screen.getByText(/^Pleiades Mechworks \(/));
    const row = screen.getByText("Quarterback", { selector: ".bt-row__text" }).closest("li");
    if (row === null) throw new Error("no row");
    expect(within(row).getAllByRole("link")).toHaveLength(1);
    await user.selectOptions(within(row).getByRole("combobox", { name: "Quarterback model" }), "QBK-3");
    expect(within(row).getByRole("link", { name: "Quarterback QBK-3: open the card" }).getAttribute("href")).toContain("qbk-3");
    for (const name of PLEIADES_WITHOUT_CARD) expect(screen.queryByText(name, { selector: ".bt-row__text" })).toBeNull();
    expect(screen.queryByText("Hardsuit", { selector: ".bt-row__text" })).toBeNull();
  });
});

describe("the designer of a fan unit", () => {
  it("is unknown where its page names nobody, and is left out where its maker made it", () => {
    const designer = (id: string) => {
      const unit = FAN_UNITS.find((one) => one.id === id);
      return unit === undefined ? "no unit" : designerOf(unit);
    };
    expect([designer("tro42-aerotech-sabre"), designer("comstar-122nd-militia"), designer("tro42-dsca-is-seeker2")]).toEqual(["unknown", "unknown", "Dave"]);
    expect(FAN_UNITS.filter((unit) => unit.origin !== undefined && designerOf(unit) === undefined)).toEqual([]);
    expect(FAN_UNITS.some((unit) => designerOf(unit) === undefined)).toBe(true);
  });
});
