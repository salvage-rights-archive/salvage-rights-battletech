// The Ready-made lists of the digests against the app that reads them, and the filters. The lists are written by docs/ready-made-units/build.mjs.
import { loadDigest } from "@salvage-rights/shared";
import { beforeAll, describe, expect, it } from "vitest";
import { AERO_EDITIONS } from "../../data/aero";
import { ERAS, offeredEditions } from "../../data/editions";
import { FAN_UNITS } from "../fan-tro/fan-units";
import { OFFICIAL_KINDS } from "./official-links";
import { MORDEL_TYPES, chassisCount, officialModels, fanType, findReady, readyEntries, readyMadeId } from "./all-units";
import type { ReadyEntry, ReadyMadeDigest } from "./all-units";
import type { ClassicType } from "../classicTypes";

const TYPES: ClassicType[] = ["mech", "vehicle", "support-vehicle", "aero", "protomech", "battle-armor", "infantry"];
const lists = new Map<ClassicType, ReadyMadeDigest>();
beforeAll(async () => {
  for (const type of TYPES) lists.set(type, await loadDigest<ReadyMadeDigest>(readyMadeId(type)));
});
const listOf = (type: ClassicType): ReadyMadeDigest => {
  const list = lists.get(type);
  if (list === undefined) throw new Error(`no list of ${type}`);
  return list;
};
const names = (entries: readonly ReadyEntry[]) => entries.flatMap((entry) => entry.models.map(({ name }) => name));

describe("the Ready-made lists", () => {
  it("hold as many official units as the front page and the Workshop say", () => {
    expect(OFFICIAL_KINDS.map(({ type }) => type).sort()).toEqual([...TYPES].sort());
    for (const { type, units } of OFFICIAL_KINDS) expect(officialModels(listOf(type)).length, type).toBe(units);
  });

  it("count an official chassis and the fan-made versions of it as one", () => {
    const atlas = readyEntries("mech", listOf("mech")).filter((entry) => /^atlas\|100 t/.test(entry.chassis));
    expect(atlas.length).toBeGreaterThan(1);
    expect(new Set(atlas.map((entry) => entry.official)).size).toBe(2);
    expect(chassisCount(atlas)).toBe(1);
  });

  it("name only editions the app has, so that a bit of a line means what it says", () => {
    const classic = offeredEditions().map(({ id }) => id);
    for (const type of TYPES) {
      const known = type === "aero" ? AERO_EDITIONS.map(({ id }) => id as string) : classic;
      expect(listOf(type).editions.filter((id) => !known.includes(id)), type).toEqual([]);
    }
  });

  it("hold a file for every official unit that is not on mordel.net", async () => {
    for (const type of TYPES) {
      const missing: string[] = [];
      for (const [name, , , , , , where] of listOf(type).official) {
        const mordel = /^([a-z]+) \d+$/.exec(where);
        if (mordel !== null) {
          if (MORDEL_TYPES[mordel[1] ?? ""] !== type) missing.push(name);
          continue;
        }
        const [digest = "", key = ""] = where.split("/");
        const files = await loadDigest<Record<string, string>>(`official/${digest}`);
        if ((files[key] ?? "") === "") missing.push(name);
      }
      expect(missing, type).toEqual([]);
    }
  }, 30_000);

  it("name the page of a unit whose file we wrote from its book, and hold that file", async () => {
    const elemental = readyEntries("battle-armor", listOf("battle-armor")).flatMap(({ models }) => models).find(({ name }) => name === "Elemental Battle Armor [Laser](Sqd5)");
    expect(elemental?.source).toMatchObject({ book: "Technical Readout: 3058 Upgrade", page: 45 });
    if (elemental?.source.official !== true || elemental.source.file === undefined) throw new Error("no file");
    const { digest, key } = elemental.source.file;
    // The book has the claw on the right arm.
    expect((await loadDigest<Record<string, string>>(digest))[key]).toContain("BABattleClaw:RA");
  });

  it("list every fan unit under one kind", () => {
    expect(FAN_UNITS.filter((unit) => fanType(unit) === undefined).map(({ id }) => id)).toEqual([]);
    const listed = TYPES.reduce((sum, type) => sum + readyEntries(type, listOf(type)).filter(({ official }) => !official).reduce((n, { models }) => n + models.length, 0), 0);
    expect(listed).toBe(FAN_UNITS.length);
  });
});

describe("finding units", () => {
  it("puts an Omni under one entry, its base first", () => {
    const [cat] = findReady(readyEntries("mech", listOf("mech")), { words: ["mad", "cat", "(timber"], edition: "total-warfare", made: "official" });
    expect(cat?.name).toBe("Mad Cat (Timber Wolf)");
    expect(cat?.word).toBe("configuration");
    expect(cat?.models[0]?.label).toBe("Base");
    expect(cat?.models.map(({ label }) => label)).toContain("PRIME");
  });

  it("keeps to the era, tech base, rules level and edition asked for", () => {
    const entries = readyEntries("mech", listOf("mech"));
    const find = (filter: Partial<Parameters<typeof findReady>[1]>) => names(findReady(entries, { words: ["atlas"], edition: "total-warfare", made: "official", ...filter }));
    expect(find({})).toEqual(expect.arrayContaining(["Atlas AS7-D", "Atlas AS7-K", "Atlas C"]));
    const early = find({ era: ERAS.find(({ id }) => id === "star-league") });
    expect(early).toContain("Atlas AS7-D");
    expect(early).not.toContain("Atlas AS7-K");
    expect(find({ tech: "clan" })).not.toContain("Atlas AS7-D");
    const plain = find({ level: "introductory" });
    expect(plain).toContain("Atlas AS7-D");
    expect(plain).not.toContain("Atlas AS7-K");
    const second = find({ edition: "second-edition" });
    expect(second).toContain("Atlas AS7-D");
    expect(second).not.toContain("Atlas AS7-K");
  });

  it("opens an entry on the model a search names", () => {
    const [atlas] = findReady(readyEntries("mech", listOf("mech")), { words: ["as7-k2"], edition: "total-warfare", made: "official" });
    expect(atlas?.models.find(({ key }) => key === atlas.first)?.name).toBe("Atlas AS7-K2");
    const [plain] = findReady(readyEntries("mech", listOf("mech")), { words: ["atlas"], edition: "total-warfare", made: "official" });
    expect(plain?.models.find(({ key }) => key === plain.first)?.name).toBe("Atlas AS7-D");
  });
});
