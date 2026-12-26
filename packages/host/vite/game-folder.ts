import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import type { Plugin } from "vite";
import type { Dispatch, ModuleDescription } from "@salvage-rights/shared";
import { builtFiles, writeServiceWorker } from "./service-worker.ts";

export const GAME_ID = "battletech";
/** What Salvage Rights reads to list, place and back up this game (docs/game-app.md). */
export const DESCRIPTION_FILE = "module.json";

/** The description, but for what only a build knows. game-folder.test.ts checks these words against the family's manifest, which holds pages and cannot be loaded here. */
export const DESCRIPTION: Omit<ModuleDescription, "version" | "base" | "bytes" | "picture" | "dispatches"> = {
  format: 1,
  id: GAME_ID,
  name: "BattleTech",
  blurb:
    "Unofficial tools for the BattleTech tabletop games. Build Classic and Alpha Strike units, print record sheets, and run AeroTech, Gothic and Aces at the table.",
  license: "GPL-3.0-or-later",
  pages: [
    { path: "home", label: "Games", section: "play" },
    { path: "workshop", label: "Workshop", section: "workshop" },
    { path: "role-playing", label: "Role-playing", section: "workshop" },
    { path: "fan-tros/home", label: "Fan TROs", section: "archive" },
    { path: "rules", label: "Rules", section: "archive" },
  ],
  about: "about",
  // These pages were part of Salvage Rights before BattleTech had an app of its own.
  oldPages: [
    { from: "about/host-a-table", to: "about/host-a-table" },
    { from: "about/rights", to: "about/rights" },
    { from: "settings/stored", to: "settings/stored" },
  ],
  storage: {
    name: "battletech",
    // The player's Mordel key.
    privateKeys: ["mordel-key"],
    // The kept copies of the Dig Digests: downloads, not the player's work.
    downloads: ["digests"],
    // Small choices and unfinished edits. The names are older than the rule that a game's keys carry its id, and are kept so that nothing is lost.
    localKeys: [
      "aces-edge-names",
      "aces-keep-awake",
      "as-table-keep-awake",
      "bt-",
      "gothic-condition",
      "salvage-rights:as-special-settings",
      "salvage-rights:star-map-makers",
      "sr-digests-keep",
      "sr-draft:",
      "sr-table",
    ],
  },
};

/** The most news a tile shows. */
const NEWS = 10;

export function describeBuild(dir: string, options: { base: string; version: string; picture: NonNullable<ModuleDescription["picture"]>; dispatches: Dispatch[] }): ModuleDescription {
  const { dispatches, ...facts } = options;
  const bytes = builtFiles(dir).reduce((sum, file) => sum + statSync(join(dir, file)).size, 0);
  return { ...DESCRIPTION, ...facts, bytes, dispatches: dispatches.slice(0, NEWS) };
}

/**
 * The pages above the game's folder when no Salvage Rights is there: a front page with one link, and the page that sends a deep link to the game. They
 * make the build a small site that works by itself, for the tests and for a table server that hands out the app. Salvage Rights does not copy them.
 */
export function standInPages(base: string, name: string): Record<string, string> {
  const page = (body: string) => `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>${name}</title>\n${body}\n</html>\n`;
  const link = `    <h1>${name}</h1>\n    <p><a href="${base}">Open ${name}</a></p>`;
  // Both send a page of the game to the game: some hosts answer an unknown address with the front page, others with 404.html.
  const sendOn = page(`    <script>
      if (location.pathname.indexOf("${base}") === 0 && location.pathname !== "${base}") {
        try {
          sessionStorage.setItem("sr-redirect", location.pathname + location.search + location.hash);
        } catch (e) {
          // Without session storage the visitor lands on the front page.
        }
        location.replace("${base}");
      }
    </script>\n  </head>\n  <body>\n${link}\n  </body>`);
  return { "index.html": sendOn, "404.html": sendOn };
}

/** Turns the finished build into a game's folder: the offline worker, the description, and the stand-in pages above it. It must be the last plugin. */
export function gameFolderPlugin(options: { base: string; version: string; picture: { file: string; alt: string; credit: string }; dispatches: Dispatch[] }): Plugin {
  let dir = "";
  let picture = "";
  return {
    name: "salvage-rights-game-folder",
    apply: "build",
    configResolved(config) {
      dir = resolve(config.root, config.build.outDir);
    },
    generateBundle(_output, bundle) {
      const found = Object.values(bundle).find((item) => item.type === "asset" && item.originalFileNames.some((name) => name.endsWith(options.picture.file)));
      if (found === undefined) this.error(`The build has no ${options.picture.file}, so the game's tile would have no picture`);
      picture = found.fileName;
    },
    closeBundle: {
      order: "post",
      handler() {
        writeServiceWorker(dir, options.base);
        const { base, version, dispatches } = options;
        const description = describeBuild(dir, { base, version, dispatches, picture: { src: picture, alt: options.picture.alt, credit: options.picture.credit } });
        writeFileSync(join(dir, DESCRIPTION_FILE), `${JSON.stringify(description, null, 2)}\n`);
        const above = dirname(dir);
        mkdirSync(above, { recursive: true });
        for (const [name, text] of Object.entries(standInPages(base, DESCRIPTION.name))) writeFileSync(join(above, name), text);
        // The list the table server reads to answer a deep link (deploy/sites/worker.js).
        writeFileSync(join(above, "modules.json"), `${JSON.stringify([description], null, 2)}\n`);
      },
    },
  };
}

/** This app's version: the family's, since a release is a release of the game. */
export const appVersion = (repoRoot: string): string =>
  (JSON.parse(readFileSync(join(repoRoot, "packages/family-battletech/package.json"), "utf8")) as { version: string }).version;
