import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import type { Dispatch } from "@salvage-rights/shared";
import { cspPlugin, familyKeepsTables } from "./vite/csp-plugin.ts";
import { familiesPlugin, familyNoticeFiles, readEdition } from "./vite/families-plugin.ts";
import { GAME_ID, appVersion, gameFolderPlugin } from "./vite/game-folder.ts";
import { ocrNotice, ocrPlugin } from "./vite/ocr-plugin.ts";

const repoRoot = resolve(import.meta.dirname, "../..");

// The mode names the edition: free (what players get) or dev (with the small test family and the card reader's test page).
export default defineConfig(async ({ mode }) => {
  const editionPath = join(repoRoot, "editions", `edition.${mode}.json`);
  const edition = readEdition(editionPath);
  // The card reader's files ship only in the dev edition for now (its scan test page); the Alpha Strike scan page widens this.
  const ocr = edition.id === "dev";
  // A build whose families keep a shared table lets the page reach the table server a player names (the policy below).
  const tables = edition.families.some((id) =>
    familyKeepsTables(JSON.parse(readFileSync(join(repoRoot, "packages", `family-${id}`, "package.json"), "utf8"))),
  );
  const nodeModules = join(repoRoot, "node_modules");
  const { basePath } = JSON.parse(readFileSync(join(repoRoot, "site.config.json"), "utf8")) as { basePath: string };
  // GitHub Pages serves the site from a subfolder (site.config.json). A host that serves it from the root, such as FreeBuff Sites, sets SITE_BASE=/
  // instead. BattleTech has a folder of its own on either.
  const siteBase = process.env.SITE_BASE ?? basePath;
  const base = `${siteBase}${GAME_ID}/`;
  // Loaded by its address: an import would make the family part of this package, and packages stay apart.
  const news = (await import(pathToFileURL(join(repoRoot, "packages/family-battletech/src/dispatches.ts")).href)) as { BATTLETECH_DISPATCHES: Dispatch[] };
  return {
    base,
    define: { "import.meta.env.SITE_BASE": JSON.stringify(siteBase) },
    plugins: [
      react(),
      // The app frame's own credits (fonts and pictures) and the two font licenses go into the build's notices file:
      // the Open Font License for Stardos Stencil, the Apache License for Special Elite. Each family of the edition adds
      // its own notices (salvageRights.noticeFiles in its package.json).
      familiesPlugin(
        editionPath,
        [
          join(import.meta.dirname, "CREDITS.md"),
          join(import.meta.dirname, "src/fonts/OFL.txt"),
          ...familyNoticeFiles(edition.families, join(repoRoot, "packages")),
          join(import.meta.dirname, "LICENSE"),
        ],
        ocr ? [ocrNotice(nodeModules)] : [],
      ),
      ...(ocr ? [ocrPlugin(nodeModules, base)] : []),
      cspPlugin({ ocr, tables }),
      gameFolderPlugin({
        base,
        version: appVersion(repoRoot),
        dispatches: news.BATTLETECH_DISPATCHES,
        picture: {
          file: "flatbed-salvage-tile.jpg",
          alt: "A huge battered walking war machine riding a flatbed trailer through red desert dust, a crew member beside it and a truck behind. (AI-generated)",
          credit: "Salvage Rights Archive Team (DeviantArt DreamUp)",
        },
      }),
    ],
    // chunkImportMap: a changed script no longer renames the scripts that import it, so an update downloads only what changed (vite/csp-plugin.ts).
    build: { outDir: join(repoRoot, "dist", edition.id, GAME_ID), emptyOutDir: true, chunkImportMap: true },
  };
});
