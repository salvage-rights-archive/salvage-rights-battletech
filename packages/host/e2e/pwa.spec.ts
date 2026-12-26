import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { ACES, CLASSIC, FREE, addApp, expect, expectPage, saveAsUnit, test } from "./fixtures";

// Service workers and offline emulation behave the same way in Chromium only, so the other browsers skip these.
test.beforeEach(({ browserName }) => {
  test.skip(browserName !== "chromium", "the offline worker is checked in Chromium");
});

/** Every cache on the site whose name starts so. */
const caches = (page: Page, prefix: string) => page.evaluate(async (start) => (await window.caches.keys()).filter((name) => name.startsWith(start)), prefix);
const SHELL = "sr-app:battletech:shell-";
const checkForUpdate = (page: Page) =>
  page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration();
    await registration?.update();
  });

test("opening the app downloads nothing for offline use until the player adds it", async ({ page }) => {
  await page.goto(`${FREE}/battletech/home`);
  await expect(page.getByText(/BattleTech is not on this device yet\. It needs \d+ MB of space\./)).toBeVisible();
  expect(await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)).toBe(0);
  expect(await caches(page, "")).toEqual([]);
});

test("once added, a deep link reloads with no connection, and the offline notices show", async ({ page, context }) => {
  await addApp(page, FREE);
  await context.setOffline(true);
  await page.goto(`${FREE}${CLASSIC}/home`);
  await expectPage(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("You are offline.")).toBeVisible();
  await page.reload();
  await expectPage(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).not.toHaveText("Nothing here");

  for (const path of [`${CLASSIC}/import`, `${ACES}/home`, `${ACES}/new-game`, `${ACES}/game?id=none`]) {
    await page.goto(`${FREE}${path}`);
    await expectPage(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await expect(page.getByText("That game is not saved on this device.")).toBeVisible();
  await context.setOffline(false);
});

test("a download that fails leaves nothing behind and says so", async ({ page, context }) => {
  await page.goto(`${FREE}/battletech/home`);
  await context.route("**/sw.js", (route) => route.fulfill({ contentType: "text/javascript", body: "self.addEventListener('install', (e) => e.waitUntil(Promise.reject(new Error('no space'))));" }));
  await page.getByRole("button", { name: "Add BattleTech" }).click();
  await expect(page.getByText("We could not add BattleTech: part of the download did not arrive.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Add BattleTech" })).toBeEnabled();
  expect(await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)).toBe(0);
});

test("a new version waits, asks before it reloads, passes the axe scan in both themes, and applies on request", async ({ page, context }) => {
  // The page registers a changed copy of the worker's file. The browser's own check for an update reads the real one, and so finds an update.
  await context.route("**/sw.js", async (route) => {
    const original = await route.fetch();
    await route.fulfill({ response: original, body: `${await original.text()}\n// a newer version\n` });
  });
  await addApp(page, FREE, "/battletech/settings");
  await page.reload();
  await expectPage(page.getByRole("radio", { name: "Dark" })).toBeVisible();
  await checkForUpdate(page);
  await expect(page.getByText("A new version is ready.")).toBeVisible();

  for (const theme of ["Dark", "Light"]) {
    await page.getByRole("radio", { name: theme }).check();
    await expect(page.locator("body")).toHaveClass(theme.toLowerCase());
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations, `${theme} theme with the update bar`).toEqual([]);
  }

  // Unsaved changes: the page says so and stays where it is.
  await page.evaluate(() => {
    const hold = (event: Event) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", hold);
    window.addEventListener("changes-saved", () => {
      window.removeEventListener("beforeunload", hold);
    });
  });
  await page.getByRole("button", { name: "Reload" }).click();
  await expect(page.getByText("You have changes that are not saved: save them, then reload.")).toBeVisible();

  await page.evaluate(() => window.dispatchEvent(new Event("changes-saved")));
  await Promise.all([page.waitForEvent("load"), page.getByRole("button", { name: "Reload" }).click()]);
  await expect(page.getByText("A new version is ready.")).toHaveCount(0);
  await expectPage(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("resetting the app cache downloads the app again and keeps the saved data and the other apps' caches", async ({ page }) => {
  await addApp(page, FREE, "/battletech/settings");
  const databases = () => page.evaluate(async () => (await indexedDB.databases()).map((db) => db.name));
  await page.getByRole("radio", { name: "Dark" }).check();
  await expect.poll(databases).toContain("salvage-rights:host");
  await page.evaluate(async (stale) => {
    for (const name of [stale, "sr-shell-of-salvage-rights", "sr-app:other:abc"]) await window.caches.open(name);
  }, `${SHELL}stale`);

  await page.goto(`${FREE}/battletech/about`);
  await expectPage(page.getByText(/Offline copy version: [0-9a-f]{12}\./)).toBeVisible();
  await Promise.all([page.waitForEvent("load"), page.getByRole("button", { name: "Reset the app cache" }).click()]);
  await expectPage(page.getByText(/Offline copy version: [0-9a-f]{12}\./)).toBeVisible();
  const own = await caches(page, SHELL);
  expect(own).toHaveLength(1);
  expect(own).not.toContain(`${SHELL}stale`);
  expect((await caches(page, "sr-shell-")).length + (await caches(page, "sr-app:other:")).length).toBe(2);
  expect(await databases()).toContain("salvage-rights:host");
  await expect(page.locator("body")).toHaveClass("dark");
});

test("removing the app deletes its files and keeps the saved work", async ({ page }) => {
  await saveAsUnit(page, FREE, "Keeper", 30);
  await addApp(page, FREE, "/battletech/settings");
  await page.getByRole("button", { name: "Remove BattleTech" }).click();
  await expect(page.getByText("BattleTech is not on this device yet. It opens from the site, and needs a connection.")).toBeVisible();
  expect(await caches(page, "sr-app:")).toEqual([]);
  expect(await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)).toBe(0);
  await page.goto(`${FREE}/battletech/alpha-strike/home`);
  await expectPage(page.getByText("Keeper").first()).toBeVisible();
});

test("the app can be removed and added again on the same page, and then opens offline", async ({ page, context }) => {
  await addApp(page, FREE, "/battletech/settings");
  await page.getByRole("button", { name: "Remove BattleTech" }).click();
  await page.getByRole("button", { name: "Add BattleTech" }).first().click();
  await expectPage(page.getByRole("button", { name: "Remove BattleTech" })).toBeVisible();
  await context.setOffline(true);
  await page.goto(`${FREE}/battletech/classic/home`);
  await expectPage(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("a device that kept the app while it was part of Salvage Rights gets it added, unless the player had hidden it", async ({ page, context }) => {
  const registrations = () => page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map((one) => new URL(one.scope).pathname));
  await page.goto(`${FREE}/battletech/settings`);
  await page.evaluate(() => {
    localStorage.setItem("sr-offline-ready-announced", "1");
  });
  await page.reload();
  await expect.poll(registrations).toHaveLength(1);
  await expect.poll(() => page.evaluate(() => localStorage.getItem("sr-moved:battletech"))).not.toBeNull();

  const other = await context.browser()?.newContext();
  if (!other) throw new Error("no browser");
  const hidden = await other.newPage();
  await hidden.goto(`${FREE}/battletech/settings`);
  await hidden.getByRole("radio", { name: "Dark" }).check();
  await expect
    .poll(() =>
      hidden.evaluate(
        () =>
          new Promise((done) => {
            const open = indexedDB.open("salvage-rights:host");
            open.onsuccess = () => {
              const store = open.result.transaction("kv", "readwrite").objectStore("kv");
              const read = store.get("settings");
              read.onsuccess = () => {
                if (read.result === undefined) return done(false);
                store.put({ ...(read.result as object), hiddenFamilies: ["battletech"] }, "settings");
                done(true);
              };
            };
          }),
      ),
    )
    .toBe(true);
  await hidden.evaluate(() => {
    localStorage.setItem("sr-offline-ready-announced", "1");
  });
  await hidden.reload();
  await expect.poll(() => hidden.evaluate(() => localStorage.getItem("sr-moved:battletech"))).not.toBeNull();
  expect(await hidden.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)).toBe(0);
  await other.close();
});
