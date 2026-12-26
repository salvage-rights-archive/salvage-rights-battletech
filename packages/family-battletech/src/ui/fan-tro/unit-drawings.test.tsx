import { afterEach, describe, expect, it, vi } from "vitest";
import { unitDrawing, withDrawing } from "./unit-drawings";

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
