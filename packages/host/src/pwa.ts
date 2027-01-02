// BattleTech on this device. A player adds it, here or on the Salvage Rights modules page: adding registers this app's own worker (sw.js), which
// downloads the app for use without a connection. A link still opens BattleTech from the site when it was never added.
//
// Salvage Rights runs a worker of its own above this folder, so everything here asks whether a registration, a worker or a cache is this app's.
import { useEffect, useState, useSyncExternalStore } from "react";
import { loadSettings, openStore } from "@salvage-rights/shared";
import { APP_BASE } from "./address";

/** Every cache of this app starts with this (vite/service-worker.ts): the app's files, and the card reader's. */
const CACHE_PREFIX = "sr-app:battletech:";
const CHECK_EVERY_MS = 60 * 60 * 1000;
/** How long the worker may take to fetch the app's files again. */
const REFILL_MS = 120_000;

/** How far the download that is going on has come, in files. */
export interface Progress {
  done: number;
  total: number;
}

export interface PwaState {
  /** Is the app kept on this device? "unknown" until the browser has said. */
  copy: "unknown" | "unavailable" | "none" | "adding" | "kept";
  /** A new version is installed and waiting. */
  updateReady: boolean;
  progress?: Progress;
  /** The app was added while this page was open, and that has not been announced for long. */
  offlineReady: boolean;
  online: boolean;
  /** The update was asked for while the editor had unsaved changes, so it did not go ahead. */
  updateBlocked: boolean;
}

/**
 * True when leaving the page now would lose work. It asks the same question the browser asks on reload: the editor
 * answers "beforeunload" with a prevented event while it holds changes that are not saved, so this reuses that
 * logic rather than keeping a second record of it.
 */
export function hasUnsavedEdits(): boolean {
  const probe = new Event("beforeunload", { cancelable: true });
  window.dispatchEvent(probe);
  return probe.defaultPrevented;
}

let state: PwaState = {
  copy: "unknown",
  updateReady: false,
  offlineReady: false,
  online: typeof navigator === "undefined" ? true : navigator.onLine,
  updateBlocked: false,
};
const listeners = new Set<() => void>();
let reloadOnTakeover = false;
let reloading = false;

function set(patch: Partial<PwaState>) {
  state = { ...state, ...patch };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePwa(): PwaState {
  return useSyncExternalStore(subscribe, () => state);
}

/** Where this app's own worker runs. */
const ownScope = (): string => new URL(APP_BASE, window.location.href).href;

/** This app's worker, never the one above it: the browser answers with the closest one, which may belong to Salvage Rights. */
async function ownRegistration(): Promise<ServiceWorkerRegistration | undefined> {
  const scope = ownScope();
  const registration = await navigator.serviceWorker.getRegistration(scope);
  return registration?.scope === scope ? registration : undefined;
}

/**
 * Starts the watch on a registration: says when the first install is done and when a newer version is waiting. A worker that installs while the
 * registration already has a running one is an update. (The worker in charge of the page says nothing about that: it may be the one of Salvage Rights.)
 */
export function watchRegistration(registration: ServiceWorkerRegistration): void {
  const follow = (worker: ServiceWorker) => {
    const firstInstall = registration.active === null;
    const check = () => {
      if (worker.state !== "installing") set({ progress: undefined });
      if (worker.state === "installed") {
        if (!firstInstall) set({ updateReady: true });
        // Nothing older runs, so there is nothing to wait for. A version that was waiting when the browser was closed does not always start by itself.
        else worker.postMessage("SKIP_WAITING");
      }
      if (worker.state === "activated" && firstInstall) announceOfflineReady();
    };
    worker.addEventListener("statechange", check);
    check();
  };
  if (registration.waiting && registration.active !== null) set({ updateReady: true });
  if (registration.waiting && registration.active === null) follow(registration.waiting);
  if (registration.installing) follow(registration.installing);
  registration.addEventListener("updatefound", () => {
    if (registration.installing) follow(registration.installing);
  });
}

/** A passing notice with no button to tab through: it goes by itself. */
function announceOfflineReady() {
  set({ copy: "kept", offlineReady: true });
  setTimeout(() => {
    set({ offlineReady: false });
  }, 10_000);
}

function keepUpToDate(registration: ServiceWorkerRegistration) {
  const check = () => {
    void registration.update().catch(() => undefined);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") check();
  });
  setInterval(check, CHECK_EVERY_MS);
  check();
}

/** Resolves once the worker runs; false when the browser gave up on it (a file that could not be fetched, or no space). */
function started(worker: ServiceWorker): Promise<boolean> {
  return new Promise((done) => {
    const check = () => {
      if (worker.state === "activated") done(true);
      if (worker.state === "redundant") done(false);
    };
    worker.addEventListener("statechange", check);
    check();
  });
}

const ownCaches = async (): Promise<string[]> => (await caches.keys()).filter((name) => name.startsWith(CACHE_PREFIX));

async function clearCopy(): Promise<void> {
  await (await ownRegistration())?.unregister();
  await Promise.all((await ownCaches()).map((name) => caches.delete(name)));
}

/** Has the worker fetch its files again; false when it could not. */
function refill(worker: ServiceWorker): Promise<boolean> {
  return new Promise((done) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = (event: MessageEvent<unknown>) => {
      done(event.data === true);
    };
    worker.postMessage("KEEP_FILES", [channel.port2]);
    setTimeout(done, REFILL_MS, false);
  });
}

/** Downloads the app to this device. False when it could not be: then nothing of it is left behind. */
export async function addToDevice(): Promise<boolean> {
  set({ copy: "adding" });
  try {
    const registration = await navigator.serviceWorker.register(`${APP_BASE}sw.js`, { scope: APP_BASE });
    watchRegistration(registration);
    const worker = registration.installing ?? registration.waiting ?? registration.active;
    if (worker === null || !(await started(worker))) throw new Error("the worker did not start");
    // While a page of the app is open, as this one is, a worker that was just removed comes back, without its files.
    if ((await ownCaches()).length === 0 && !(await refill(worker))) throw new Error("the worker kept no files");
    set({ copy: "kept" });
    keepUpToDate(registration);
    void requestPersistence();
    return true;
  } catch (error) {
    console.warn("BattleTech could not be set up for offline use.", error);
    await clearCopy().catch(() => undefined);
    set({ copy: "none", progress: undefined });
    return false;
  }
}

/** Deletes the downloaded app. The saved 'Mechs, the settings and the kept Dig Digests are in IndexedDB and are not touched. */
export async function removeFromDevice(): Promise<boolean> {
  try {
    await clearCopy();
    set({ copy: "none", updateReady: false, offlineReady: false });
    return true;
  } catch {
    return false;
  }
}

/** What the app takes on the device, in bytes, from the description the build wrote. Undefined when it cannot be read. */
export async function appSize(): Promise<number | undefined> {
  try {
    const { bytes } = (await (await fetch(`${APP_BASE}module.json`)).json()) as { bytes?: unknown };
    return typeof bytes === "number" ? bytes : undefined;
  } catch {
    return undefined;
  }
}

/** The size, asked for only while the app is not on this device. */
export function useAppSize(copy: PwaState["copy"]): number | undefined {
  const [size, setSize] = useState<number>();
  const wanted = copy === "none" && size === undefined;
  useEffect(() => {
    if (wanted) void appSize().then(setSize);
  }, [wanted]);
  return size;
}

/** Asks the waiting worker to take over, then reloads once it has. Does nothing while there are unsaved changes. */
export async function applyUpdate(): Promise<"applied" | "unsaved"> {
  if (hasUnsavedEdits()) {
    set({ updateBlocked: true });
    return "unsaved";
  }
  set({ updateBlocked: false });
  const waiting = (await ownRegistration())?.waiting;
  reloadOnTakeover = true;
  if (waiting) waiting.postMessage("SKIP_WAITING");
  // Another page has already changed to the new version, so there is nothing to wait for.
  else window.location.reload();
  return "applied";
}

/** Asks the running worker for its version, or null when none runs. */
export async function workerVersion(): Promise<string | null> {
  const worker = (await ownRegistration())?.active;
  if (!worker) return null;
  return new Promise((done) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = (event: MessageEvent<unknown>) => {
      done(typeof event.data === "string" ? event.data : null);
    };
    worker.postMessage("GET_VERSION", [channel.port2]);
    setTimeout(() => {
      done(null);
    }, 2000);
  });
}

export interface ResetDeps {
  registrations(): Promise<readonly { readonly scope: string; unregister(): Promise<boolean> }[]>;
  cacheNames(): Promise<string[]>;
  deleteCache(name: string): Promise<boolean>;
  addAgain(): Promise<unknown>;
  reload(): void;
}

/**
 * Deletes this app's worker and caches, downloads the app afresh if it was on the device, and reloads. Salvage Rights and the other games keep theirs. The saved 'Mechs, the
 * settings and the kept copies of the Dig Digests are in IndexedDB and are not touched.
 */
export async function resetAppCache(
  deps: ResetDeps = {
    registrations: () => navigator.serviceWorker.getRegistrations(),
    cacheNames: () => caches.keys(),
    deleteCache: (name) => caches.delete(name),
    addAgain: addToDevice,
    reload: () => {
      window.location.reload();
    },
  },
): Promise<void> {
  try {
    const scope = ownScope();
    const mine = (await deps.registrations()).filter((registration) => registration.scope === scope);
    await Promise.all(mine.map((registration) => registration.unregister()));
    await Promise.all((await deps.cacheNames()).filter((name) => name.startsWith(CACHE_PREFIX)).map(deps.deleteCache));
    if (mine.length > 0) await deps.addAgain();
  } finally {
    deps.reload();
  }
}

/** Asks the browser to keep the saved data. Safe to call often: it asks only when not already granted. */
export async function requestPersistence(): Promise<boolean> {
  try {
    if (!("storage" in navigator) || typeof navigator.storage.persist !== "function") return false;
    return (await navigator.storage.persisted()) || (await navigator.storage.persist());
  } catch {
    return false;
  }
}

/** What the app wrote, up to 26 December 2026, once it was on the device with BattleTech built in. Salvage Rights still writes it. */
const OLD_COPY_KEY = "sr-offline-ready-announced";
/** Set, by this app or by Salvage Rights, once BattleTech has been dealt with on a device that had the old copy. */
const MOVED_KEY = "sr-moved:battletech";

/**
 * A device that kept Salvage Rights for offline use kept BattleTech with it, when the two were one app. Then BattleTech is added once without asking,
 * unless the player had hidden it. A visitor who opens a link here first never meets the page of Salvage Rights that does the same.
 */
export async function addIfItWasHere(hidden: () => Promise<boolean>, add: () => Promise<boolean> = addToDevice): Promise<void> {
  try {
    if (localStorage.getItem(OLD_COPY_KEY) !== "1" || localStorage.getItem(MOVED_KEY) !== null) return;
    if ((await hidden()) || (await add())) localStorage.setItem(MOVED_KEY, "1");
  } catch {
    // Without storage there was no copy to carry over.
  }
}

const hiddenBefore = async (): Promise<boolean> => (await loadSettings(await openStore("host"))).hiddenFamilies.includes("battletech");

/** Finds out whether the app is on this device, and starts the listeners. Production builds only (the dev server has no worker). */
export function startPwa(): void {
  window.addEventListener("online", () => {
    set({ online: true });
  });
  window.addEventListener("offline", () => {
    set({ online: false });
  });
  if (!("serviceWorker" in navigator)) {
    set({ copy: "unavailable" });
    return;
  }
  // The worker tells how far its download is (vite/service-worker.ts).
  if (typeof BroadcastChannel !== "undefined") {
    new BroadcastChannel(`${CACHE_PREFIX}progress`).onmessage = (event: MessageEvent<Progress | null>) => {
      set({ progress: event.data ?? undefined });
    };
  }
  // Reload only after the person asked for the update; a worker taking over at first install changes nothing.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!reloadOnTakeover || reloading) return;
    reloading = true;
    window.location.reload();
  });
  ownRegistration()
    .then((registration) => {
      set({ copy: registration === undefined ? "none" : registration.active === null ? "adding" : "kept" });
      if (registration === undefined) {
        void addIfItWasHere(hiddenBefore);
        return;
      }
      watchRegistration(registration);
      keepUpToDate(registration);
    })
    .catch(() => {
      set({ copy: "unavailable" });
    });
}
