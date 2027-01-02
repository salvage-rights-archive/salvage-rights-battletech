import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { addIfItWasHere, hasUnsavedEdits, resetAppCache, usePwa, watchRegistration } from "./pwa";

describe("hasUnsavedEdits", () => {
  it("is true only while some page has asked the browser to confirm leaving", () => {
    expect(hasUnsavedEdits()).toBe(false);
    const warn = (event: Event) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    expect(hasUnsavedEdits()).toBe(true);
    window.removeEventListener("beforeunload", warn);
    expect(hasUnsavedEdits()).toBe(false);
  });
});

interface FakeWorker extends EventTarget {
  state: string;
  postMessage: (message: string) => void;
}
interface FakeRegistration extends EventTarget {
  installing: FakeWorker | null;
  waiting: FakeWorker | null;
  active: FakeWorker | null;
}

/** Runs a worker through installing, installed (and activated) on a registration, as the browser would. */
function install(running: boolean, finish: string[]): void {
  const registration = Object.assign(new EventTarget(), { installing: null, waiting: null, active: running ? Object.assign(new EventTarget(), { state: "activated" }) : null }) as FakeRegistration;
  watchRegistration(registration as unknown as ServiceWorkerRegistration);
  const worker = Object.assign(new EventTarget(), { state: "installing", postMessage: () => undefined }) as FakeWorker;
  registration.installing = worker;
  registration.dispatchEvent(new Event("updatefound"));
  for (const state of finish) {
    worker.state = state;
    worker.dispatchEvent(new Event("statechange"));
  }
}

describe("watchRegistration", () => {
  it("the first install says offline ready and is not an update", () => {
    install(false, ["installed", "activated"]);
    const pwa = renderHook(() => usePwa()).result.current;
    expect(pwa.offlineReady).toBe(true);
    expect(pwa.updateReady).toBe(false);
    expect(pwa.copy).toBe("kept");
  });

  it("a worker installed while another one runs is an update", () => {
    install(true, ["installed"]);
    expect(renderHook(() => usePwa()).result.current.updateReady).toBe(true);
  });
});

describe("a version that was still waiting when the browser closed", () => {
  it("is told to start, for no older one runs", () => {
    const postMessage = vi.fn();
    const waiting = Object.assign(new EventTarget(), { state: "installed", postMessage });
    watchRegistration(Object.assign(new EventTarget(), { installing: null, waiting, active: null }) as unknown as ServiceWorkerRegistration);
    expect(postMessage).toHaveBeenCalledWith("SKIP_WAITING");
  });
});

describe("resetAppCache", () => {
  const caches = ["sr-shell-abc", "someone-elses", "sr-app:test-game:abc", "sr-app:battletech:ocr-abc", "sr-app:battletech:shell-old"];
  const reset = async (own: boolean) => {
    const scope = new URL(import.meta.env.BASE_URL, window.location.href).href;
    const fakes = { unregister: vi.fn(() => Promise.resolve(true)), others: vi.fn(() => Promise.resolve(true)), deleteCache: vi.fn((name: string) => Promise.resolve(name !== "")), addAgain: vi.fn(() => Promise.resolve(true)), reload: vi.fn() };
    await resetAppCache({
      registrations: () => Promise.resolve([...(own ? [{ scope, unregister: fakes.unregister }] : []), { scope: `${scope}test-game/`, unregister: fakes.others }]),
      cacheNames: () => Promise.resolve(caches),
      deleteCache: fakes.deleteCache,
      addAgain: fakes.addAgain,
      reload: fakes.reload,
    });
    expect(fakes.others).not.toHaveBeenCalled();
    expect(fakes.deleteCache.mock.calls.map(([name]) => name)).toEqual(["sr-app:battletech:ocr-abc", "sr-app:battletech:shell-old"]);
    expect(fakes.reload).toHaveBeenCalledOnce();
    return fakes;
  };

  it("deletes only this app's worker and caches, and downloads the app again", async () => {
    const { unregister, addAgain } = await reset(true);
    expect(unregister).toHaveBeenCalledOnce();
    expect(addAgain).toHaveBeenCalledOnce();
  });

  it("does not add the app when it was not on the device", async () => {
    expect((await reset(false)).addAgain).not.toHaveBeenCalled();
  });
});

describe("addIfItWasHere", () => {
  afterEach(() => {
    localStorage.clear();
  });
  const run = async (hidden: boolean, added = true) => {
    const add = vi.fn(() => Promise.resolve(added));
    await addIfItWasHere(() => Promise.resolve(hidden), add);
    return add;
  };

  it("adds BattleTech once on a device that kept the old app", async () => {
    localStorage.setItem("sr-offline-ready-announced", "1");
    expect(await run(false)).toHaveBeenCalledOnce();
    expect(await run(false)).not.toHaveBeenCalled();
  });

  it("tries again next time when the download failed", async () => {
    localStorage.setItem("sr-offline-ready-announced", "1");
    await run(false, false);
    expect(await run(false)).toHaveBeenCalledOnce();
  });

  it("leaves it out for a new visitor and for a player who had hidden it", async () => {
    expect(await run(false)).not.toHaveBeenCalled();
    localStorage.setItem("sr-offline-ready-announced", "1");
    expect(await run(true)).not.toHaveBeenCalled();
    expect(localStorage.getItem("sr-moved:battletech")).toBe("1");
  });
});
