import "fake-indexeddb/auto";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { IDBFactory } from "fake-indexeddb";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_SETTINGS, loadSettings, openStore, saveSettings } from "@salvage-rights/shared";
import type { FamilyManifest, Settings } from "@salvage-rights/shared";
import { SettingsProvider } from "../settings-context";
import { fixtureFamily, fixtureGame } from "../test-fixtures";
import { SettingsPage } from "./Settings";

const control = vi.hoisted(() => ({ failSaves: false }));

vi.mock("@salvage-rights/shared", async (importOriginal) => {
  const original = await importOriginal<typeof import("@salvage-rights/shared")>();
  return {
    ...original,
    saveSettings: (...args: Parameters<typeof original.saveSettings>) =>
      control.failSaves ? Promise.reject(new Error("disk full")) : original.saveSettings(...args),
  };
});

async function renderSettings(families: FamilyManifest[], settings: Partial<Settings> = {}) {
  const store = await openStore("host");
  await saveSettings(store, { ...DEFAULT_SETTINGS, ...settings });
  render(
    <MemoryRouter>
      <SettingsProvider>
        <SettingsPage families={families} />
      </SettingsProvider>
    </MemoryRouter>,
  );
  await screen.findByRole("group", { name: "Theme" });
}

async function storedSettings(): Promise<Settings> {
  return loadSettings(await openStore("host"));
}

const alpha = fixtureFamily("alpha", {
  games: [fixtureGame("one", "Alpha One"), fixtureGame("two", "Alpha Two"), fixtureGame("late", "Alpha Late", { ready: false })],
});
const beta = fixtureFamily("beta");

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
  control.failSaves = false;
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("settings page", () => {
  it("chooses the theme", async () => {
    await renderSettings([beta]);
    const theme = screen.getByRole("group", { name: "Theme" });
    expect(within(theme).getAllByRole("radio").map((radio) => radio.parentElement?.textContent)).toEqual([
      "Follow this device",
      "Light",
      "Dark",
    ]);
    await userEvent.click(within(theme).getByRole("radio", { name: "Dark" }));
    await waitFor(async () => {
      expect((await storedSettings()).theme).toBe("dark");
    });
  });

  it("lists a checkbox for each ready game of a family with several, and none for the family", async () => {
    await renderSettings([alpha, beta], { hiddenFamilies: ["alpha"], hiddenGames: ["alpha/two"] });
    const games = within(screen.getByRole("group", { name: "Show these Family alpha games" })).getAllByRole("checkbox") as HTMLInputElement[];
    expect(games.map((box) => [box.parentElement?.textContent, box.checked])).toEqual([["Alpha One", true], ["Alpha Two", false]]);
    expect(screen.queryByRole("group", { name: "Show these Family beta games" })).toBeNull();
  });

  it("hides and shows games, leaving what it does not know alone", async () => {
    await renderSettings([alpha], { hiddenFamilies: ["gone"], hiddenGames: ["gone/game"] });
    const box = screen.getByRole("checkbox", { name: "Alpha Two" });
    await userEvent.click(box);
    await waitFor(async () => {
      expect(await storedSettings()).toMatchObject({ hiddenFamilies: ["gone"], hiddenGames: ["gone/game", "alpha/two"] });
    });
    await userEvent.click(box);
    await waitFor(async () => {
      expect(await storedSettings()).toMatchObject({ hiddenFamilies: ["gone"], hiddenGames: ["gone/game"] });
    });
  });

  it("says so when the browser is not letting us save", async () => {
    vi.stubGlobal("indexedDB", undefined);
    await renderSettings([beta]);
    expect(
      screen.getByText("This browser is not letting us save. Your choices last until you close this tab."),
    ).toBeTruthy();
  });

  it("says so when a change could not be saved", async () => {
    await renderSettings([beta]);
    control.failSaves = true;
    await userEvent.click(screen.getByRole("radio", { name: "Light" }));
    expect(await screen.findByText("We could not save that change. It will last until you close this tab.")).toBeTruthy();
    // The choice stays as made, in memory.
    expect((screen.getByRole("radio", { name: "Light" }) as HTMLInputElement).checked).toBe(true);
  });

  it("explains that hiding deletes nothing, and says where backups are", async () => {
    await renderSettings([alpha]);
    expect(screen.getByText("Hiding a game takes it off the front page. Nothing you built is deleted.")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Salvage Rights settings" }).getAttribute("href")).toBe("/settings");
  });
});
