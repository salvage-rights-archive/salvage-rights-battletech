import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

/** The worker, at the root of the build. */
export const SERVICE_WORKER_FILE = "sw.js";
/**
 * Every cache of this app starts with this: `sr-app:`, the game's id and a colon, as the contract for a game's app asks (docs/game-app.md). Salvage
 * Rights removes the game by deleting them, and the caches of the other apps on the site start differently. src/pwa.ts has the same value.
 */
export const APP_CACHE_PREFIX = "sr-app:battletech:";
/** The caches of the app's own files. An update deletes the older ones, so the card reader's cache needs a prefix of its own. */
export const CACHE_PREFIX = `${APP_CACHE_PREFIX}shell-`;

/** Files that are never precached: the worker itself and the description that Salvage Rights reads. */
const NOT_PRECACHED = [SERVICE_WORKER_FILE, "module.json"];
/** The card reader's files (several megabytes) are kept only when a player asks, in a cache of their own (vite/ocr-plugin.ts). */
const OCR_FOLDER = "ocr/";
const OCR_CACHE_PREFIX = `${APP_CACHE_PREFIX}ocr-`;

/** A hidden file, or one in a hidden folder. GitHub Pages is not given these (its upload step leaves them out), and one missing file stops the whole download. */
const isHidden = (file: string): boolean => /(^|\/)\./.test(file);

/** Build files to precache: everything except the worker, the description, hidden files, maps and the card reader. Sorted, with `/` separators. */
export function precacheFiles(files: string[]): string[] {
  return files
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => !isHidden(file) && !file.endsWith(".map") && !NOT_PRECACHED.includes(file) && !file.startsWith(OCR_FOLDER))
    .sort();
}

/** The cache's version: the same files with the same bytes always give the same one; any change gives a new one. */
export function cacheVersion(entries: { file: string; content: Uint8Array | string }[]): string {
  const hash = createHash("sha256");
  for (const { file, content } of [...entries].sort((a, b) => a.file.localeCompare(b.file))) {
    hash.update(`${file}\0`).update(content).update("\0");
  }
  return hash.digest("hex").slice(0, 12);
}

/** What tells one content of a file from another: enough of its SHA-256 to compare a player's copy with. The worker works out the same. */
export const fileHash = (content: Uint8Array | string): string => createHash("sha256").update(content).digest("hex").slice(0, 20);

/** A file the worker keeps: its address and its fileHash. */
export type KeptFile = readonly [url: string, hash: string];

/**
 * The service worker, written out by hand (no library). The page URLs are absolute paths under the base. Behaviour:
 * install fills a cache named for the version, with the older version's copy of each file that has not changed and a fresh
 * download of the others; the new worker then waits until the page asks
 * it to take over; activation deletes the older caches; same-origin GETs come from the cache; a page navigation is
 * answered with the app shell (the SPA decides what to show), so deep links work offline. Everything else, including
 * every request to mordel.net and to the rest of the site, is left to the network untouched.
 */
export function serviceWorkerSource(version: string, base: string, files: readonly KeptFile[]): string {
  const cacheName = `${CACHE_PREFIX}${version}`;
  return `// The BattleTech app's service worker, written by the build (vite/service-worker.ts). Do not edit.
const VERSION = ${JSON.stringify(version)};
const CACHE = ${JSON.stringify(cacheName)};
const PREFIX = ${JSON.stringify(CACHE_PREFIX)};
const BASE = ${JSON.stringify(base)};
const SHELL = BASE + "index.html";
const FILES = ${JSON.stringify(files)};
const PROGRESS = ${JSON.stringify(`${APP_CACHE_PREFIX}progress`)};
/* How long a download may send nothing, and how many run at once. */
const STALL_MS = 30000;
const LANES = 24;
const OCR_PREFIX = ${JSON.stringify(OCR_CACHE_PREFIX)};
const OCR_FOLDER = BASE + ${JSON.stringify(OCR_FOLDER)};

// A page that navigates away cancels its own loads, and the browser then rejects the fetch this handler answers. Firefox reports the
// rejection as the worker's own error ("A ServiceWorker intercepted the request and encountered an unexpected error", its run of the
// Fourth Edition spec). A network error says what the rejection said, without turning a cancelled image into a worker failure.
function networkError() {
  return Response.error();
}

// The card reader's files: from the reader's own cache when the player has kept it, else from the network (never stored here).
async function fromReaderCache(request) {
  for (const name of await caches.keys()) {
    if (!name.startsWith(OCR_PREFIX)) continue;
    const hit = await (await caches.open(name)).match(request);
    if (hit) return hit;
  }
  return fetch(request);
}

// The caches of the version that is on this device now, from which an update takes every file that has not changed.
async function olderCaches() {
  const names = (await caches.keys()).filter((name) => name.startsWith(PREFIX));
  return Promise.all(names.map((name) => caches.open(name)));
}

// The same file as in this version, going by its bytes and not by its name: "hash" is what the build wrote down for it.
async function keptCopy(older, url, hash) {
  for (const cache of older) {
    const copy = await cache.match(url);
    if (!copy) continue;
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", await copy.clone().arrayBuffer()));
    const hex = Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
    if (hex.startsWith(hash)) return copy;
  }
  return undefined;
}

// Downloads one file into the cache, and gives up on a connection that has sent nothing for a while: without that, one lost answer holds up the
// whole app until the browser stops the worker, minutes later. Every piece that arrives starts the wait again, so a slow connection is no problem.
// "reload" skips the browser's own HTTP cache, so a half-finished deploy cannot fill the cache with old files.
async function download(cache, url) {
  const stop = new AbortController();
  let timer;
  const wait = () => {
    clearTimeout(timer);
    timer = setTimeout(() => stop.abort(), STALL_MS);
  };
  wait();
  try {
    const response = await fetch(new Request(url, { cache: "reload", signal: stop.signal }));
    if (!response.ok) throw new Error(url + " answered " + response.status);
    const body = response.body?.pipeThrough(
      new TransformStream({
        transform(piece, out) {
          wait();
          out.enqueue(piece);
        },
      }),
    );
    await cache.put(url, new Response(body, { status: response.status, headers: response.headers }));
  } finally {
    clearTimeout(timer);
  }
}

// Tells the open pages how far the download is, once for each percent, and null when it is over.
function tell(progress) {
  const channel = new BroadcastChannel(PROGRESS);
  channel.postMessage(progress);
  channel.close();
}

// A phone's connection drops a request now and then, so each file gets three tries.
async function keepFile(cache, older, [url, hash]) {
  // A copy that cannot be read is no reason to fail: the file is downloaded instead.
  const copy = await keptCopy(older, url, hash).catch(() => undefined);
  if (copy) return cache.put(url, copy);
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await download(cache, url);
    } catch (error) {
      if (attempt === 3) throw error;
      await new Promise((done) => setTimeout(done, attempt * 500));
    }
  }
}

async function keepFiles() {
  const cache = await caches.open(CACHE);
  try {
    const older = await olderCaches();
    const todo = [...FILES];
    let done = 0;
    const percent = () => Math.floor((done / FILES.length) * 100);
    // A few at a time, so that each of them keeps moving on a slow connection.
    const lane = async () => {
      for (let file = todo.shift(); file !== undefined; file = todo.shift()) {
        await keepFile(cache, older, file);
        const before = percent();
        done += 1;
        if (percent() !== before) tell({ done, total: FILES.length });
      }
    };
    await Promise.all(Array.from({ length: LANES }, lane)).finally(() => {
      todo.length = 0;
      tell(null);
    });
  } catch (error) {
    // All of it or none: half a copy would only take up room.
    await caches.delete(CACHE);
    throw error;
  }
  // Some hosts redirect index.html to its folder, and a browser refuses a redirected answer when it opens a page. A copy has no such mark.
  const shell = await cache.match(SHELL);
  if (shell?.redirected) await cache.put(SHELL, new Response(await shell.blob(), { headers: shell.headers }));
}

self.addEventListener("install", (event) => {
  // If any file fails, the install fails and the old worker stays in charge.
  event.waitUntil(keepFiles());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name.startsWith(PREFIX) && name !== CACHE).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") void self.skipWaiting();
  if (event.data === "GET_VERSION" && event.ports[0]) event.ports[0].postMessage(VERSION);
  // An app that is removed and added again while one of its pages is open gets this same worker back, without its files.
  if (event.data === "KEEP_FILES" && event.ports[0]) {
    const answer = (kept) => event.ports[0].postMessage(kept);
    event.waitUntil(keepFiles().then(() => answer(true), () => answer(false)));
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  if (url.pathname.startsWith(OCR_FOLDER)) {
    event.respondWith(fromReaderCache(request).catch(networkError));
    return;
  }
  event.respondWith(
    caches
      .open(CACHE)
      .then(async (cache) => {
        const exact = await cache.match(url.pathname === BASE ? SHELL : url.pathname);
        if (exact) return exact;
        if (request.mode === "navigate") return (await cache.match(SHELL)) || fetch(request);
        return fetch(request);
      })
      .catch(networkError),
  );
});
`;
}

/** The files of the finished build in `dir` that a player downloads. */
export function builtFiles(dir: string): string[] {
  const files = readdirSync(dir, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile());
  return precacheFiles(files.map((entry) => relative(dir, join(entry.parentPath, entry.name))));
}

/** Writes the worker of the finished build in `dir`, served at `base`. */
export function writeServiceWorker(dir: string, base: string): void {
  const files = builtFiles(dir);
  const entries = files.map((file) => ({ file, content: readFileSync(join(dir, file)) }));
  const kept = entries.map(({ file, content }): KeptFile => [`${base}${file}`, fileHash(content)]);
  writeFileSync(join(dir, SERVICE_WORKER_FILE), serviceWorkerSource(cacheVersion(entries), base, kept));
}
