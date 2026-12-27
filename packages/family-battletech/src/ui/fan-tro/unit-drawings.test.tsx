import { existsSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { UNIT_ROWS } from "./fan-lists";
import { MODEL_IDS, unitDrawing, unitModels, withDrawing } from "./unit-drawings";

afterEach(() => {
  vi.unstubAllGlobals();
});

const png = () => new Response(new Blob(["ink"], { type: "image/png" }));

describe("a drawn unit's picture", () => {
  it("goes on a unit we have drawn, as an address a saved record can carry", async () => {
    vi.stubGlobal("fetch", () => Promise.resolve(png()));
    expect((await withDrawing("tro42-l2is-gremlin1", {})) as unknown).toEqual({ picture: { dataUrl: `data:image/png;base64,${btoa("ink")}` } });
    expect(unitDrawing("tro42-l2is-gremlin1-a")?.file).toBe("gremlin-gr1a.png");
    expect(unitDrawing("tro42-l2is-gremlin1-b")?.file).toBe("gremlin-grb.png");
  });

  it("leaves a unit as it was when we have not drawn it, when it has a picture, and when the drawing cannot be read", async () => {
    const fetched = vi.fn(() => Promise.reject(new Error("offline")));
    vi.stubGlobal("fetch", fetched);
    const own = { picture: { dataUrl: "data:image/png;base64,AAAA" } };
    expect(await withDrawing("tro42-l2is-gremlin1", own)).toBe(own);
    expect(await withDrawing("tro42-l2is-hopper1", {})).toEqual({});
    expect(fetched).not.toHaveBeenCalled();
    expect(await withDrawing("tro42-l2is-gremlin1", {})).toEqual({});
  });
});

describe("a unit's printable models", () => {
  it("belong to units in the list, and both files of each are in the digests", () => {
    const listed = new Set(UNIT_ROWS.flatMap((row) => row.group.models.map((unit) => unit.id)));
    for (const id of MODEL_IDS) {
      expect(listed, id).toContain(id);
      const models = unitModels(id);
      expect(models).toHaveLength(2);
      for (const { url } of models) expect(existsSync(`digests/model/${url.split("/").at(-1) ?? ""}`), url).toBe(true);
    }
    expect(unitModels("tro42-l2is-hopper1").map((model) => model.size)).toEqual(["Mini, 34 mm tall", "Display, 123 mm tall"]);
    expect(unitModels("no-such-unit")).toEqual([]);
  });
});
