import { createHash } from "node:crypto";
import type { Plugin } from "vite";

/** The one outside service the app talks to (the Mordel import). Pictures of imported units come from it too. */
const MORDEL = "https://mordel.net";
const MORDEL_PICTURES = `${MORDEL} https://www.mordel.net`;
/**
 * Where a build with a shared table may send its requests. A player may run a table server of their own and name it in
 * the Table server box, and a static page cannot know that address when it is built, so the table client may reach any
 * secure (https) address. A server on the player's own computer is allowed over plain http, as the box allows. Nothing
 * else widens: no wss:, no ws:, no plain http elsewhere. The cost is that a script that ran in the page could send data to
 * any https address; scripts are limited to our own files (script-src 'self', and the build's own import map by its hash), and a build with no shared
 * table keeps the narrow list.
 */
const TABLE_CONNECT = "https: http://localhost:* http://127.0.0.1:*";

/**
 * Does a family's package.json say its games keep a shared table? (`salvageRights.sharedTables`; a test checks that this
 * flag agrees with the family's routes.) The build asks it of each family in the edition.
 */
export function familyKeepsTables(packageJson: unknown): boolean {
  if (typeof packageJson !== "object" || packageJson === null) return false;
  const rights = (packageJson as { salvageRights?: unknown }).salvageRights;
  return typeof rights === "object" && rights !== null && (rights as { sharedTables?: unknown }).sharedTables === true;
}

/**
 * The Content Security Policy of a built page. Static hosting sends no headers of ours, so it travels as a meta tag
 * (which cannot carry frame-ancestors, report-uri or sandbox). Everything is our own files except: styles set on
 * elements (the dolls and sheets size themselves that way), pictures the player loads (data and blob addresses) or
 * that an imported unit shows from mordel.net, and requests to the Mordel API. A build with a shared table (`tables`)
 * may also reach the table server a player names, whatever its address (see TABLE_CONNECT). The card reader, where an
 * edition ships it, compiles WebAssembly. `inline` is the text of each script in the page itself that may count, let in by its hash.
 */
export function contentSecurityPolicy(options: { ocr: boolean; tables: boolean; inline?: readonly string[] }): string {
  return [
    "default-src 'self'",
    ["script-src 'self'", ...(options.ocr ? ["'wasm-unsafe-eval'"] : []), ...(options.inline ?? []).map((text) => `'sha256-${createHash("sha256").update(text).digest("base64")}'`)].join(" "),
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${MORDEL_PICTURES}`,
    "font-src 'self'",
    options.tables ? `connect-src 'self' ${TABLE_CONNECT}` : `connect-src 'self' ${MORDEL}`,
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

const IMPORT_MAP = /<script type="importmap">([^]*?)<\/script>/;

/**
 * Puts the policy first in the head of the built index.html. Built sites only: the dev server reloads modules in ways the policy forbids.
 *
 * The build writes an import map into the page (`build.chunkImportMap`, vite.config.mts): the scripts name each other by lasting names, and
 * the map says which file each name is now. Without it one changed script renames nearly all of them, and an update downloads them all. Vite adds
 * the map after every `transformIndexHtml`, so the policy, which must name the map's hash, goes in once the page is finished.
 */
export function cspPlugin(options: { ocr: boolean; tables: boolean }): Plugin {
  return {
    name: "salvage-rights-csp",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_output, bundle) {
        const page = bundle["index.html"];
        if (page?.type !== "asset") return this.error("The build has no index.html to put the policy in");
        const html = String(page.source);
        const map = IMPORT_MAP.exec(html)?.[1];
        if (map === undefined) return this.error("index.html has no import map, so every update would download all scripts again (build.chunkImportMap)");
        page.source = html.replace(/<head>/, `<head>\n    <meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy({ ...options, inline: [map] })}" />`);
        // The page holds the map; the file of its own that Vite also writes is not asked for by anything.
        delete bundle["importmap.json"];
      },
    },
  };
}
