import { describe, expect, it } from "vitest";
import { OCR_CACHE_PREFIX } from "./ocr-plugin";
import { APP_CACHE_PREFIX, CACHE_PREFIX, cacheVersion, precacheFiles, serviceWorkerSource } from "./service-worker";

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
      "/salvage-rights/index.html",
      "/salvage-rights/assets/x.js",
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
