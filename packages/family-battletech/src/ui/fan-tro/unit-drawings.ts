// Our own drawings of fan units, by unit id. A drawing belongs to its design: never give one unit the picture of another.
import { DIGESTS_URL } from "@salvage-rights/shared";
import { battletechImage } from "../../artwork/images";

const DRAWINGS: ReadonlyMap<string, string> = new Map([
  ["tro42-l2is-gremlin1", "gremlin-gr1"],
  ["tro42-l2is-gremlin1-a", "gremlin-gr1a"],
  ["tro42-l2is-gremlin1-b", "gremlin-grb"],
]);

/** The drawing of a fan unit, from the image list; undefined when we have drawn none. */
export function unitDrawing(id: string): ReturnType<typeof battletechImage> | undefined {
  const image = DRAWINGS.get(id);
  return image === undefined ? undefined : battletechImage(image);
}

/** The fan units we have a printable model of, by unit id. The files are in the digests repository (`model/`), two sizes of each: too large to go offline with the app. */
const MODELS: ReadonlyMap<string, string> = new Map([
  ["tro42-l2is-gremlin1", "gremlin-gr1"],
  ["tro42-l2is-gremlin1-a", "gremlin-gr1a"],
  ["tro42-l2is-gremlin1-b", "gremlin-grb"],
]);

/** The STL files of a fan unit, small first; empty when we have no model of it. */
export function unitModels(id: string): readonly { size: string; url: string }[] {
  const file = MODELS.get(id);
  if (file === undefined) return [];
  return [
    { size: "Mini, 40 mm tall", url: `${DIGESTS_URL}model/${file}-mini.stl` },
    { size: "Display, 150 mm tall", url: `${DIGESTS_URL}model/${file}-display.stl` },
  ];
}

/** The picture as a data address, which a saved record can carry; undefined when it cannot be read. */
async function asDataUrl(src: string): Promise<string | undefined> {
  try {
    const answer = await fetch(src);
    if (!answer.ok) return undefined;
    const blob = await answer.blob();
    return await new Promise((done) => {
      const reader = new FileReader();
      reader.onload = () => { done(typeof reader.result === "string" && reader.result.startsWith("data:image/") ? reader.result : undefined); };
      reader.onerror = () => { done(undefined); };
      reader.readAsDataURL(blob);
    });
  } catch {
    return undefined;
  }
}

/** A fan unit with our drawing of it as its picture, for its sheet and its card; as it was when we have none, or it has a picture already. */
export async function withDrawing<T extends { picture?: { dataUrl: string } }>(id: string, unit: T): Promise<T> {
  const drawing = unit.picture === undefined ? unitDrawing(id) : undefined;
  const dataUrl = drawing === undefined ? undefined : await asDataUrl(drawing.src);
  return dataUrl === undefined ? unit : { ...unit, picture: { dataUrl } };
}
