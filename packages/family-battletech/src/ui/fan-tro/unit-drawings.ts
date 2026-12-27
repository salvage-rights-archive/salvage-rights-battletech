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

/** The fan units we have a printable model of, by unit id: the file's name, and how tall the two sizes stand in millimetres, base included. The files are in the digests repository (`model/`): too large to go offline with the app. */
const MODELS: ReadonlyMap<string, readonly [file: string, mini: number, display: number]> = new Map([
  ["tro42-l2is-gremlin1", ["gremlin-gr1", 40, 150]],
  ["tro42-l2is-gremlin1-a", ["gremlin-gr1a", 40, 150]],
  ["tro42-l2is-gremlin1-b", ["gremlin-grb", 40, 150]],
  ["tro42-l2is-hopper1", ["hopper", 34, 123]],
  ["tro42-l2is-cricket1", ["cricket", 34, 126]],
  ["tro42-l2is-65duster", ["duster", 36, 132]],
  ["tro42-l2is-50slingshot", ["slingshot", 40, 145]],
  ["tro42-l2is-basilisk1", ["basilisk", 36, 131]],
  ["tro42-l2is-chiron1", ["chiron", 37, 134]],
  ["tro42-l2is-outlander1", ["outlander", 40, 147]],
  ["tro42-vehicles-lns-1swlunis1", ["lunis", 21, 74]],
]);

/** The STL files of a fan unit, small first; empty when we have no model of it. */
export function unitModels(id: string): readonly { size: string; url: string }[] {
  const model = MODELS.get(id);
  if (model === undefined) return [];
  const [file, mini, display] = model;
  return [
    { size: `Mini, ${String(mini)} mm tall`, url: `${DIGESTS_URL}model/${file}-mini.stl` },
    { size: `Display, ${String(display)} mm tall`, url: `${DIGESTS_URL}model/${file}-display.stl` },
  ];
}

/** Every unit id with a model, for the test. */
export const MODEL_IDS: readonly string[] = [...MODELS.keys()];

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
