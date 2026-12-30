import "fake-indexeddb/auto";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IDBFactory } from "fake-indexeddb";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import { afterEach, beforeEach, expect, it } from "vitest";
import AeroHomePage from "../aero/AeroHomePage";
import { openAeroStorage } from "../aero/storage";
import { openBaStorage } from "../battlearmor/storage";
import HomePage from "../HomePage";
import { openVehicleStorage } from "../vehicle/storage";

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
});
afterEach(cleanup);

const Where = () => <p data-testid="where">{useLocation().pathname}</p>;
const show = (address: string) =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <Routes>
        <Route path="/battletech/classic/home" element={<HomePage />} />
        <Route path="/battletech/aerotech/home" element={<AeroHomePage />} />
        <Route path="*" element={<Where />} />
      </Routes>
    </MemoryRouter>,
  );
const LONG = { timeout: 15_000 };

it("opens an official battle armor unit from its file and saves it", async () => {
  const user = userEvent.setup();
  show("/battletech/classic/home?type=battle-armor&tab=ready");
  await user.type(await screen.findByRole("searchbox", { name: "Search every unit: battle armor" }, LONG), "elemental battle armor [laser]");
  const [open] = await screen.findAllByRole("button", { name: /^Open Elemental Battle Armor/ });
  if (open === undefined) throw new Error("no Elemental");
  await user.click(open);
  await waitFor(() => { expect(screen.getByTestId("where").textContent).toBe("/battletech/classic/battlearmor-editor"); }, LONG);
  const saved = await (await openBaStorage()).list();
  expect(saved).toHaveLength(1);
  expect(saved[0]?.record?.official).toMatchObject({ status: "official", book: expect.stringContaining("Technical Readout") as string });
}, 40_000);

it("sends a unit that mordel.net has to the import page, and a fan-made one to its editor", async () => {
  const user = userEvent.setup();
  show("/battletech/classic/home?type=vehicle&tab=ready");
  await user.type(await screen.findByRole("searchbox", { name: "Search every unit: combat vehicles" }, LONG), "manticore heavy tank");
  const list = screen.getByRole("list", { name: "Every unit: combat vehicles" });
  const link = await within(list).findByRole("link", { name: "Import from Mordel: Manticore Heavy Tank" });
  expect(link.getAttribute("href")).toBe("/battletech/classic/import?ref=cv%201238");
  await user.selectOptions(screen.getByLabelText("Made by"), "fan");
  await user.clear(screen.getByRole("searchbox", { name: "Search every unit: combat vehicles" }));
  await waitFor(() => { expect(within(list).getAllByRole("listitem")[0]?.textContent).toMatch(/Fan-made, not OFFICIAL/); });
  expect(await (await openVehicleStorage()).list()).toHaveLength(0);
}, 40_000);

it("takes an official fighter into an older AeroTech edition", async () => {
  const user = userEvent.setup();
  show("/battletech/aerotech/home?tab=ready");
  await user.selectOptions(await screen.findByLabelText("Designs printed for"), "aerotech2");
  await user.type(await screen.findByRole("searchbox", { name: "Search every unit: aerospace units" }, LONG), "sabre sb-27");
  const [open] = await screen.findAllByRole("button", { name: /^Open Sabre SB-27/ });
  if (open === undefined) throw new Error("no Sabre");
  await user.click(open);
  await waitFor(() => { expect(screen.getByTestId("where").textContent).toMatch(/\/aerotech\/editor$/); }, LONG);
  const [entry] = await (await openAeroStorage()).list();
  expect(entry?.record?.editionId).toBe("aerotech2");
  expect(entry?.record?.name.chassis).toBe("Sabre");
}, 40_000);
