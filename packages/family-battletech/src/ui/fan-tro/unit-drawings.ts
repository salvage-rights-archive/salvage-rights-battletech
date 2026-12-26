// Our own drawings of fan units, by unit id. A drawing belongs to its design: never give one unit the picture of another.
import { battletechImage } from "../../artwork/images";

const DRAWINGS: ReadonlyMap<string, string> = new Map([
  ["tro42-l2is-gremlin1", "gremlin-gr1"],
  ["tro42-l2is-gremlin1-b", "gremlin-grb"],
]);

/** The drawing of a fan unit, from the image list; undefined when we have drawn none. */
export function unitDrawing(id: string): ReturnType<typeof battletechImage> | undefined {
  const image = DRAWINGS.get(id);
  return image === undefined ? undefined : battletechImage(image);
}
