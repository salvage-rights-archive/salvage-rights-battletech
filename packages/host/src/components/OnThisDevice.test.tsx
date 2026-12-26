import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import type { PwaState } from "../pwa";
import { OnThisDevice } from "./OnThisDevice";

const pwa = vi.hoisted(() => ({ copy: "none" as PwaState["copy"], add: vi.fn(), remove: vi.fn() }));
vi.mock("../pwa", () => ({ usePwa: () => ({ copy: pwa.copy, online: true }), useAppSize: () => 11_000_000, addToDevice: pwa.add, removeFromDevice: pwa.remove }));

afterEach(cleanup);

it("offers Add while the app is not on the device, and says when adding fails", async () => {
  pwa.copy = "none";
  pwa.add.mockResolvedValueOnce(false);
  render(<OnThisDevice />);
  expect(screen.getByRole("status").textContent).toContain("It needs 11 MB of space.");
  expect(screen.queryByRole("button", { name: "Remove BattleTech" })).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "Add BattleTech" }));
  expect((await screen.findByRole("alert")).textContent).toContain("could not add BattleTech");
});

it("offers Remove once it is, and says that saved work stays", async () => {
  pwa.copy = "kept";
  pwa.remove.mockResolvedValueOnce(true);
  render(<OnThisDevice />);
  expect(screen.getByText(/Your saved ’Mechs and other work stay/)).toBeTruthy();
  await userEvent.click(screen.getByRole("button", { name: "Remove BattleTech" }));
  expect(pwa.remove).toHaveBeenCalledOnce();
  expect(screen.queryByRole("alert")).toBeNull();
});

it("offers neither where the browser cannot keep the app", () => {
  pwa.copy = "unavailable";
  render(<OnThisDevice />);
  expect(screen.queryByRole("button")).toBeNull();
});
