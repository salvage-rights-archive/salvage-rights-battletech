import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { DESCRIPTION, appVersion, describeBuild, standInPages } from "./game-folder";
import { validateModule } from "./module-description";

const BASE = "/salvage-rights/battletech/";
const picture = { src: "assets/tile.jpg", alt: "A tile.", credit: "Salvage Rights Team" };
const news = Array.from({ length: 12 }, (_, i) => ({ date: "2026-12-25", kind: "news" as const, title: `News ${String(i)}`, text: "Words." }));

describe("the description Salvage Rights reads", () => {
  const dir = mkdtempSync(join(tmpdir(), "game-folder-"));
  mkdirSync(join(dir, "ocr"));
  for (const [file, size] of [["index.html", 10], ["app.js", 30], ["app.js.map", 500], ["ocr/reader.js", 900]] as const) writeFileSync(join(dir, file), "x".repeat(size));
  const description = describeBuild(dir, { base: BASE, version: appVersion(resolve(import.meta.dirname, "../../..")), picture, dispatches: news });

  it("is one the contract accepts, counts what a player downloads and carries the ten latest dispatches", () => {
    expect(validateModule(description)).toEqual([]);
    expect(description.bytes).toBe(40);
    expect(description.dispatches?.map(({ title }) => title)).toEqual(news.slice(0, 10).map(({ title }) => title));
  });

  it("names no two starts of a storage key where one covers the other", () => {
    const keys = DESCRIPTION.storage.localKeys ?? [];
    for (const a of keys) for (const b of keys) expect(a !== b && b.startsWith(a), `${a} covers ${b}`).toBe(false);
  });
});

describe("the pages above the folder", () => {
  it("link to the app, and send a deep link there but not the app's own front page, so nothing loops", () => {
    const pages = standInPages(BASE, "BattleTech");
    expect(pages["index.html"]).toContain(`href="${BASE}"`);
    const script = /<script>([\s\S]*?)<\/script>/.exec(pages["404.html"] ?? "")?.[1] ?? "";
    const visit = (pathname: string) => {
      const went: string[] = [];
      const kept = new Map<string, string>();
      new Function("location", "sessionStorage", script)({ pathname, search: "?a=1", hash: "", replace: (to: string) => went.push(to) }, { setItem: (key: string, value: string) => kept.set(key, value) });
      return [went, kept.get("sr-redirect")];
    };
    expect(visit(`${BASE}classic/home`)).toEqual([[BASE], `${BASE}classic/home?a=1`]);
    expect(visit(BASE)).toEqual([[], undefined]);
    expect(visit("/salvage-rights/other")).toEqual([[], undefined]);
    // A host that answers unknown addresses with the front page gets the same.
    expect(pages["index.html"]).toBe(pages["404.html"]);
  });
});
