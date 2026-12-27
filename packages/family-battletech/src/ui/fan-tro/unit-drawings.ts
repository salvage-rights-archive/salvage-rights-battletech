// Our own drawings of fan units, by unit id. A drawing belongs to its design: never give one unit the picture of another.
import { DIGESTS_URL } from "@salvage-rights/shared";
import { battletechImage } from "../../artwork/images";

const DRAWINGS: ReadonlyMap<string, string> = new Map([
  ["tro42-l2is-gremlin1", "gremlin-gr1"],
  ["tro42-l2is-gremlin1-a", "gremlin-gr1a"],
  ["tro42-l2is-gremlin1-b", "gremlin-grb"],
  ["tro42-l2is-hopper1", "hopper"],
  ["tro42-l2is-cricket1", "cricket"],
  ["tro42-l2is-65duster", "duster"],
  ["tro42-l2is-50slingshot", "slingshot"],
  ["tro42-l2is-basilisk1", "basilisk"],
  ["tro42-l2is-chiron1", "chiron"],
  ["tro42-l2is-outlander1", "outlander"],
  ["tro42-vehicles-lns-1swlunis1", "lunis"],
  ["tro42-l1-half-cat1", "half-cat"],
  ["tro42-l2c-roadrunner1", "roadrunner"],
  ["tro42-l3-cockroach1", "cockroach"],
  ["tro42-vehicles-switch-blade1", "switch-blade"],
  ["tro42-l3-omen1", "omen"],
  ["tro42-l2is-cetan1", "cetan"],
  ["tro42-l1-hotei1", "hotei"],
  ["tro42-l1-vanth1", "vanth"],
  ["tro42-l2is-35sidekick", "sidekick"],
  ["tro42-l2is-25scythe", "scythe"],
  ["tro42-vehicles-stn-1swsustinere1", "sustinere"],
]);

/** The drawing of a fan unit, from the image list; undefined when we have drawn none. */
export function unitDrawing(id: string): ReturnType<typeof battletechImage> | undefined {
  const image = DRAWINGS.get(id);
  return image === undefined ? undefined : battletechImage(image);
}

/** One printable model: the file's name, how tall the two sizes stand in millimetres, base included, and what it is when it is a variant that only the write-up describes. */
interface PrintModel {
  file: string;
  mini: number;
  display: number;
  variant?: string;
}

/** The fan units we have printable models of, by unit id, the unit as listed first. The files are in the digests repository (`model/`): too large to go offline with the app. */
const MODELS: ReadonlyMap<string, readonly PrintModel[]> = new Map([
  ["tro42-l2is-gremlin1", [{ file: "gremlin-gr1", mini: 40, display: 150 }]],
  ["tro42-l2is-gremlin1-a", [{ file: "gremlin-gr1a", mini: 40, display: 150 }]],
  ["tro42-l2is-gremlin1-b", [{ file: "gremlin-grb", mini: 40, display: 150 }]],
  ["tro42-l2is-hopper1", [{ file: "hopper", mini: 34, display: 123 }]],
  ["tro42-l2is-cricket1", [{ file: "cricket", mini: 34, display: 126 }]],
  ["tro42-l2is-65duster", [{ file: "duster", mini: 36, display: 132 }]],
  ["tro42-l2is-50slingshot", [{ file: "slingshot", mini: 40, display: 145 }]],
  ["tro42-l2is-basilisk1", [
    { file: "basilisk", mini: 36, display: 131 },
    { file: "basilisk2", mini: 36, display: 131, variant: "Basilisk II: a medium laser under each arm" },
  ]],
  ["tro42-l2is-chiron1", [{ file: "chiron", mini: 37, display: 134 }]],
  ["tro42-l2is-outlander1", [
    { file: "outlander", mini: 42, display: 154 },
    { file: "outlanderb", mini: 42, display: 154, variant: "OL-3067b: four extended-range medium lasers" },
  ]],
  ["tro42-l1-half-cat1", [
    { file: "halfcat", mini: 33, display: 119 },
    { file: "croatan", mini: 33, display: 119, variant: "40-ton Croatan: two medium pulse lasers" },
  ]],
  ["tro42-l2c-roadrunner1", [
    { file: "roadrunner", mini: 30, display: 109 },
    { file: "roadrunnerp", mini: 30, display: 109, variant: "Prototype: four small lasers" },
    { file: "roadrunnersl", mini: 30, display: 109, variant: "Star League model: two medium lasers" },
  ]],
  ["tro42-l3-cockroach1", [
    { file: "cockroach", mini: 17, display: 63 },
    { file: "cockroachr", mini: 17, display: 63, variant: "Field refit: a second heavy medium laser, no grenade launchers" },
  ]],
  ["tro42-vehicles-switch-blade1", [
    { file: "switchblade", mini: 21, display: 77 },
    { file: "switchblade2", mini: 21, display: 77, variant: "ARMW_SW2: two standard medium lasers" },
  ]],
  ["tro42-vehicles-lns-1swlunis1", [{ file: "lunis", mini: 21, display: 74 }]],
  ["tro42-l3-omen1", [
    { file: "omen", mini: 46, display: 166 },
    { file: "omenb", mini: 46, display: 166, variant: "O1b: a Bloodhound active probe" },
  ]],
  ["tro42-l2is-cetan1", [
    { file: "cetan", mini: 37, display: 134 },
    { file: "cetan2", mini: 37, display: 134, variant: "Pilots' refit: a second large pulse laser in place of the particle cannon" },
  ]],
  ["tro42-l1-hotei1", [{ file: "hotei", mini: 29, display: 106 }]],
  ["tro42-l1-vanth1", [{ file: "vanth", mini: 41, display: 148 }]],
  ["tro42-l2is-35sidekick", [{ file: "sidekick", mini: 39, display: 142 }]],
  ["tro42-l2is-25scythe", [{ file: "scythe", mini: 38, display: 137 }]],
  ["tro42-vehicles-stn-1swsustinere1", [{ file: "sustinere", mini: 19, display: 67 }]],
]);

/** The printable models of a fan unit with both STL files of each, small first; empty when we have none. */
export function unitModels(id: string): readonly { variant?: string; files: readonly { size: string; url: string }[] }[] {
  return (MODELS.get(id) ?? []).map(({ file, mini, display, variant }) => ({
    ...(variant !== undefined && { variant }),
    files: [
      { size: `Mini, ${String(mini)} mm tall`, url: `${DIGESTS_URL}model/${file}-mini.stl` },
      { size: `Display, ${String(display)} mm tall`, url: `${DIGESTS_URL}model/${file}-display.stl` },
    ],
  }));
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
