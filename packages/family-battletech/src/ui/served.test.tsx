// The units that Mordel serves in our place: each has one entry, no sheet of ours, and old links to it open the import.
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { expect, it } from "vitest";
import { SITE_POSTED } from "../data/site-posted";
import { mordelRefImport, mordelRefOf, servedOf, SOLARIS7_SERVED } from "../data/solaris7-mordel";
import { LIVE_MECHS } from "../data/live-mechs";
import { SOLARIS7_PROTOS, SOLARIS7_UNITS, SOLARIS7_VEHICLES } from "../data/solaris7-units";
import { orServed } from "./served";

it("are in one list only, and each has a page of its own on Mordel", () => {
  const ids = SOLARIS7_SERVED.flatMap((one) => [one.row[0], ...(one.layouts ?? [])]);
  expect(new Set(ids).size).toBe(ids.length);
  expect(new Set(SOLARIS7_SERVED.map((one) => `${one.ref.unitType} ${String(one.ref.id)}`)).size).toBe(SOLARIS7_SERVED.length);
  const ours = new Set([...SOLARIS7_UNITS, ...SOLARIS7_VEHICLES, ...SOLARIS7_PROTOS].map((row) => row[0]));
  expect(ids.filter((id) => ours.has(id))).toEqual([]);
});

it("hold those of the other old sites too, under ids that nothing of ours has", () => {
  const rows = Object.values(SITE_POSTED).flat();
  const ids = rows.flatMap((row) => [row[0], ...(row[9] ?? [])]);
  expect(new Set(ids).size).toBe(ids.length);
  expect(new Set(rows.map((row) => `${row[5]} ${String(row[6])}`)).size).toBe(rows.length);
  const taken = new Set([...LIVE_MECHS.map((row) => row[0]), ...SOLARIS7_SERVED.map((one) => one.row[0])]);
  expect(ids.filter((id) => taken.has(id))).toEqual([]);
  // A layout that was here before opens its Omni.
  expect(mordelRefOf("rgm-hrm-3a-large-laser")?.id).toBe(104612);
});

const at = async (url: string) => {
  const page = await orServed(() => Promise.resolve({ default: () => <p>our own page</p> }))();
  const router = createMemoryRouter([{ path: "/battletech/classic/import", element: <p>the import</p> }, { path: "*", Component: page.default }], { initialEntries: [url] });
  render(<RouterProvider router={router} />);
  return router;
};

it("open the import from an old link, by the unit's id or by a layout's", async () => {
  const omni = SOLARIS7_SERVED.find((one) => one.layouts !== undefined);
  const layout = omni?.layouts?.at(-1) ?? "";
  expect(servedOf(layout)).toBe(omni);
  const router = await at(`/battletech/classic/editor?id=${layout}`);
  expect(await screen.findByText("the import")).toBeTruthy();
  expect(router.state.location.pathname + router.state.location.search).toBe(omni === undefined ? "" : mordelRefImport(omni.ref));
});

it("leave every other link alone", async () => {
  await at("/battletech/classic/editor?id=solaris7-8997");
  expect(screen.getByText("our own page")).toBeTruthy();
});
