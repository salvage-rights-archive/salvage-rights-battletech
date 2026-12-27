import { describe, expect, it } from "vitest";
import { OCR_CACHE_PREFIX } from "./ocr-plugin";
import { APP_CACHE_PREFIX, CACHE_PREFIX, cacheVersion, fileHash, precacheFiles, serviceWorkerSource, type KeptFile } from "./service-worker";

describe("precacheFiles", () => {
  it("keeps the app's files, in order with forward slashes, and leaves out the worker, maps and the description", () => {
    const files = precacheFiles([
      "sw.js",
      "module.json",
      "index.html",
      "assets\\app-1.js",
      "assets/app-1.js.map",
      "assets/font.woff2",
      "icon-512.png",
    ]);
    expect(files).toEqual(["assets/app-1.js", "assets/font.woff2", "icon-512.png", "index.html"]);
  });

  it("leaves out hidden files, which GitHub Pages does not publish", () => {
    expect(precacheFiles([".nojekyll", "assets/.keep", ".well-known/a.txt", "assets/a.b.js"])).toEqual(["assets/a.b.js"]);
  });
});

describe("cacheVersion", () => {
  const first = { file: "index.html", content: "a" };
  const second = { file: "assets/x.js", content: "b" };
  it("is the same for the same files in any order, and changes when a file's bytes or name change", () => {
    const same = cacheVersion([first, second]);
    expect(cacheVersion([second, first])).toBe(same);
    expect(same).toMatch(/^[0-9a-f]{12}$/);
    expect(cacheVersion([first, { file: "assets/x.js", content: "c" }])).not.toBe(same);
    expect(cacheVersion([first, { file: "assets/y.js", content: "b" }])).not.toBe(same);
  });
});

describe("serviceWorkerSource", () => {
  it("is valid script that names the versioned cache and lists every url under the base", () => {
    const source = serviceWorkerSource("abc123", "/salvage-rights/", [
      ["/salvage-rights/index.html", "aa"],
      ["/salvage-rights/assets/x.js", "bb"],
    ]);
    expect(() => new Function(source)).not.toThrow();
    expect(source).toContain('"sr-app:battletech:shell-abc123"');
    expect(source).toContain('"/salvage-rights/assets/x.js"');
    // mordel.net is another origin and is never answered by the worker.
    expect(source).toContain("url.origin !== self.location.origin");
  });
});

describe("beside the other apps of the site", () => {
  it("every cache name starts as the contract asks, and an update of the app's files cannot delete the card reader's", () => {
    for (const prefix of [CACHE_PREFIX, OCR_CACHE_PREFIX]) expect(prefix.startsWith(APP_CACHE_PREFIX)).toBe(true);
    expect(`${OCR_CACHE_PREFIX}abc`.startsWith(CACHE_PREFIX)).toBe(false);
    // Salvage Rights places no game whose worker names its own caches.
    expect(serviceWorkerSource("abc123", "/salvage-rights/battletech/", [])).not.toContain("sr-shell-");
  });
});

describe("the worker's fetch handler", () => {
  it("answers a load the network fails with a network error, never a rejection", async () => {
    // A page that navigates away cancels its own loads; Firefox reports the rejected handler as the worker's error, so the promise
    // handed to respondWith must resolve to a network error instead.
    type FetchEvent = { request: { method: string; url: string; mode: string }; respondWith: (answer: Promise<Response>) => void };
    const listeners = new Map<string, (event: FetchEvent) => void>();
    const worker = {
      addEventListener: (type: string, listener: (event: FetchEvent) => void) => listeners.set(type, listener),
      location: { origin: "https://example.test" },
      clients: { claim: () => Promise.resolve() },
      skipWaiting: () => Promise.resolve(),
    };
    const caches = { open: () => Promise.resolve({ match: () => Promise.resolve(undefined) }) };
    const failedNetwork = () => Promise.reject(new TypeError("NetworkError when attempting to fetch resource."));
    // The names the worker global gives a service worker are passed in, so the test stands in for them.
    const build = new Function("self", "caches", "fetch", "Response", serviceWorkerSource("abc123", "/salvage-rights/", []));
    build(worker, caches, failedNetwork, Response);
    let answer: Promise<Response> | undefined;
    listeners.get("fetch")?.({
      request: { method: "GET", url: "https://example.test/salvage-rights/assets/x.png", mode: "no-cors" },
      respondWith: (promise) => {
        answer = promise;
      },
    });
    expect(answer).toBeDefined();
    expect((await answer)?.type).toBe("error");
  });
});

describe("an update", () => {
  /** Installs a worker for `files` on a device whose caches hold `before`, by cache name; says what it downloaded and what each cache holds after. */
  async function install(before: Record<string, Record<string, string>>, files: Record<string, string>, fetch = (url: string) => Promise.resolve(new Response(files[url]))) {
    const held = new Map(Object.entries(before).map(([name, copies]) => [name, new Map(Object.entries(copies).map(([url, text]) => [url, new Response(text)]))]));
    const caches = {
      keys: () => Promise.resolve([...held.keys()]),
      delete: (name: string) => Promise.resolve(held.delete(name)),
      open: (name: string) => {
        const copies = held.get(name) ?? new Map<string, Response>();
        held.set(name, copies);
        return Promise.resolve({
          match: (url: string) => Promise.resolve(copies.get(url)?.clone()),
          put: (url: string, answer: Response) => Promise.resolve(void copies.set(url, answer)),
        });
      },
    };
    let work: Promise<unknown> = Promise.resolve();
    const worker = {
      addEventListener: (type: string, listener: (event: { waitUntil: (promise: Promise<unknown>) => void }) => void) => {
        if (type === "install") listener({ waitUntil: (promise) => (work = promise) });
      },
    };
    const downloaded: string[] = [];
    const Asked = function (this: { url: string }, url: string) {
      this.url = url;
    };
    const list = Object.entries(files).map(([url, text]): KeptFile => [url, fileHash(text)]);
    new Function("self", "caches", "fetch", "Request", serviceWorkerSource("new", "/", list))(worker, caches, ({ url }: { url: string }) => (downloaded.push(url), fetch(url)), Asked);
    const outcome = await work.then(
      () => "installed",
      () => "failed",
    );
    const after = async (name: string) => Object.fromEntries(await Promise.all([...(held.get(name) ?? [])].map(async ([url, answer]) => [url, await answer.clone().text()] as const)));
    return { outcome, downloaded: downloaded.sort(), after };
  }
  const OLD = `${CACHE_PREFIX}old`;
  const NEW = `${CACHE_PREFIX}new`;

  it("downloads only the files that changed and takes the others from the version on the device", async () => {
    const files = { "/index.html": "page 2", "/a.js": "same", "/new.js": "n" };
    const { outcome, downloaded, after } = await install({ [OLD]: { "/index.html": "page 1", "/a.js": "same", "/gone.js": "g" } }, files);
    expect(outcome).toBe("installed");
    expect(downloaded).toEqual(["/index.html", "/new.js"]);
    expect(await after(NEW)).toEqual(files);
    expect(Object.keys(await after(OLD))).toContain("/gone.js"); // the running version keeps all of its files until the new one takes over
  });

  it("goes by a file's bytes, not its name, so a damaged copy is downloaded again", async () => {
    const { downloaded, after } = await install({ [OLD]: { "/a.js": "sam" } }, { "/index.html": "p", "/a.js": "same" });
    expect(downloaded).toEqual(["/a.js", "/index.html"]);
    expect((await after(NEW))["/a.js"]).toBe("same");
  });

  it("takes nothing from another app's cache", async () => {
    const { downloaded } = await install({ "sr-app:other:shell-1": { "/index.html": "p" } }, { "/index.html": "p" });
    expect(downloaded).toEqual(["/index.html"]);
  });

  it("leaves the version on the device as it was when a changed file cannot be had", async () => {
    const { outcome, after } = await install({ [OLD]: { "/index.html": "page 1", "/a.js": "same" } }, { "/index.html": "page 2", "/a.js": "same" }, () => Promise.resolve(new Response("", { status: 404 })));
    expect(outcome).toBe("failed");
    expect(await after(OLD)).toEqual({ "/index.html": "page 1", "/a.js": "same" });
    expect(await after(NEW)).toEqual({});
  });
});
