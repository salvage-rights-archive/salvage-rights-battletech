import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PRINT_SIZES } from "../../artwork/print-sizes";
import { PRINT_ROWS, filesOf, printNotes } from "./print-files";
import PrintPage from "./PrintPage";
import { MODEL_IDS, printFile, printModels } from "./unit-drawings";
import { packEntry, zipOf } from "./zip";

const saved: { name: string; blob: Blob }[] = [];
let blobs: Blob[] = [];

const oneModel = async () => new Response(await zipOf([await packEntry("a.stl", new TextEncoder().encode("solid"))]).arrayBuffer());

/** The site with the files; `stl` answers for a print file, which is a zip with one model in it. */
function site(stl: (signal: AbortSignal) => Promise<Response> = oneModel) {
  const asked: string[] = [];
  vi.stubGlobal("fetch", (url: string, { signal }: { signal: AbortSignal }) => {
    asked.push(url.split("/").at(-1) ?? "");
    return stl(signal);
  });
  blobs = [];
  saved.length = 0;
  vi.spyOn(URL, "createObjectURL").mockImplementation((blob) => { blobs.push(blob as Blob); return "blob:zip"; });
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) { saved.push({ name: this.download, blob: blobs.at(-1) ?? new Blob() }); });
  return asked;
}
const open = (at = "/") => render(<MemoryRouter initialEntries={[at]}><PrintPage /></MemoryRouter>);
const says = () => screen.getByRole("status").textContent;

afterEach(async () => {
  // The ticks outlive the page, so each test takes its own away.
  const clear = screen.queryByRole("button", { name: "Clear" });
  if (clear !== null) await userEvent.click(clear);
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("the list of print files", () => {
  it("has every model once, with its designer, and a size for both its files", () => {
    const files = new Set(MODEL_IDS.flatMap((id) => printModels(id).map(({ file }) => file)));
    expect(new Set(PRINT_ROWS.map((row) => row.file))).toEqual(files);
    expect(PRINT_ROWS).toHaveLength(files.size);
    for (const row of PRINT_ROWS) {
      expect(row.values?.["kind"]?.[0], row.file).toMatch(/^('Mechs|Vehicles|Fighters|Transforming units|Ships|Battle armor|ProtoMechs)$/);
      for (const { size } of filesOf(row, "both")) {
        const { name } = printFile(row.file, size, row.parts);
        expect(PRINT_SIZES[name], row.file).toBeGreaterThan(0);
      }
    }
  });

  it("says that a version of an official ship comes as parts for that ship's miniature", () => {
    const row = PRINT_ROWS.find(({ file }) => file === "solaris7-ship-533");
    expect(row).toMatchObject({ kit: "Leopard" });
    expect(printNotes(row === undefined ? [] : [row], "both")).toMatch(/solaris7-ship-533-mini\.zip: .* 10 parts for an official Leopard 22 mm from nose to tail\..*\r\nsolaris7-ship-533-battlemech\.zip: .* 10 parts for an official Leopard 232 mm from nose to tail\./);
  });

  it("gives a ship that can't land the AeroTech size only", async () => {
    const row = PRINT_ROWS.find(({ file }) => file === "solaris7-ship-1376");
    expect(row).toMatchObject({ kit: "Behemoth", heights: { mini: 48 } });
    expect(printNotes(row === undefined ? [] : [row], "both")).not.toContain("battlemech.zip");
    site();
    open("/?q=behemoth&size=display");
    expect(screen.queryByRole("link", { name: /BattleMech size/ })).toBeNull();
    await userEvent.click(screen.getByRole("checkbox", { name: "Behemoth CV" }));
    expect(says()).toBe("What you ticked has no file in this size.");
  });

  it("offers no full model of an official chassis: a version of one comes as parts or not at all", () => {
    const full = PRINT_ROWS.filter(({ kit, file }) => kit === undefined && /^(urban2|urbaniic|urbielite|uberurbie|racoflam|crockett)/.test(file));
    expect(full).toEqual([]);
  });

  it("names the designer of each file in the notes that go with them", () => {
    const row = PRINT_ROWS.filter(({ file }) => file === "cricket");
    expect(printNotes(row, "both")).toMatch(/cricket-mini\.stl: Cricket CRT-C4, \d+ mm tall\. Unit designer: Snow Cheetah\.\r\ncricket-display\.stl:/);
  });
});

describe("the print files page", () => {
  it("names a DropShip's two sizes after the games they are for, and keeps its parts in their own zip", () => {
    const rows = PRINT_ROWS.filter((row) => row.file === "cricket").map((row) => ({ ...row, parts: 8, heights: { mini: 20, display: 404 } }));
    expect(rows).toHaveLength(1);
    expect(printNotes(rows, "both")).toMatch(/cricket-mini\.stl: .*20 mm tall\..*\r\ncricket-battlemech\.zip: .*404 mm at its longest, in 8 parts\./);
  });

  it("puts the ticked models in one zip, and keeps the ticks when it is opened again", async () => {
    const asked = site();
    const user = userEvent.setup();
    const { unmount } = open("/?q=cricket");
    expect(screen.getByRole("button", { name: "Download zip" }).hasAttribute("disabled")).toBe(true);
    await user.click(screen.getByRole("checkbox", { name: "Cricket CRT-C4" }));
    await waitFor(() => { expect(says()).toMatch(/^1 file ticked, [\d.]+ MB to fetch\.$/); });
    unmount();
    open("/?q=cricket&size=both");
    expect(says()).toMatch(/^2 files ticked/);
    await user.click(screen.getByRole("button", { name: "Download zip" }));
    await waitFor(() => { expect(says()).toMatch(/^The zip is made, with 2 files/); });
    expect(asked.sort()).toEqual(["cricket-display.zip", "cricket-mini.zip"]);
    expect(saved.map(({ name }) => name)).toEqual(["salvage-rights-print-files.zip"]);
    const zip = Buffer.from(await (saved[0]?.blob ?? new Blob()).arrayBuffer()).toString("latin1");
    for (const name of ["READ ME.txt", "cricket-mini.stl", "cricket-display.stl"]) expect(zip).toContain(name);
  });

  it("ticks everything the search finds, on every page of it", async () => {
    site();
    open("/?kind=Vehicles");
    const vehicles = PRINT_ROWS.filter((row) => row.values?.["kind"]?.[0] === "Vehicles").length;
    await userEvent.click(screen.getByRole("button", { name: `Tick all ${String(vehicles)}` }));
    await waitFor(() => { expect(says()).toContain(`${String(vehicles)} files ticked`); });
    await userEvent.click(screen.getByRole("button", { name: `Untick these ${String(vehicles)}` }));
    expect(says()).toBe("Tick the models you want.");
  });

  it("makes no zip when a file cannot be fetched, and none when the reader cancels", async () => {
    site(() => Promise.resolve(new Response("", { status: 404 })));
    const first = open("/?q=cricket");
    await userEvent.click(screen.getByRole("checkbox", { name: "Cricket CRT-C4" }));
    await userEvent.click(screen.getByRole("button", { name: "Download zip" }));
    await waitFor(() => { expect(says()).toMatch(/could not be fetched/); });
    first.unmount();
    site((signal) => new Promise((_, no) => { signal.addEventListener("abort", () => { no(new Error("stopped")); }); }));
    open("/?q=cricket");
    await userEvent.click(screen.getByRole("button", { name: "Download zip" }));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(says()).toMatch(/^1 file ticked/);
    expect(saved).toEqual([]);
  });
});
