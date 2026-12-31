// Ink drawings of fan units. For most the designers never pictured them, and the look is the team's own, worked out from the build; for those with `after` it follows an earlier picture; ./looks/ has one picture for each unit, named by the unit's id, and
// looks-list.ts says what each one shows. The list is made by a script of the team's: add a unit there, not here.
import type { ImageCredit } from "@salvage-rights/shared";
import { LOOKS } from "./looks-list";

export interface Look {
  /** The unit's id in the list of fan units; the picture and the print files are named after it. */
  readonly id: string;
  readonly name: string;
  /** Who designed the unit; left out where nobody knows. */
  readonly by?: string;
  /** The picture or model that our look follows, where somebody made one before us: "the drawing in ...". Left out where the unit had no picture. */
  readonly after?: string;
  /** What the picture shows, after the unit's name. */
  readonly shows: string;
  /** The sentence of the prompt that says what the machine is. */
  readonly machine: string;
  /** How tall the two print files stand, in millimetres; left out where there are none yet, and `display` alone for a ship that can't land. */
  readonly mini?: number;
  readonly display?: number;
  /** For a DropShip: `display` is then its longest side at BattleMech scale, and this is how many parts it comes in. */
  readonly parts?: number;
  /** For a version of an official ship: that ship. The print files are then only the parts that differ, to put on an official miniature, `parts` of them, and `mini` and `display` are the ship's length, nose to tail, they are made for. */
  readonly kit?: string;
  /** How many of those parts the AeroTech size has, where the large one has more because some are cut for the printer. */
  readonly miniParts?: number;
  readonly made: string;
}

const SOURCES = import.meta.glob<string>("./looks/*.webp", { eager: true, query: "?url", import: "default" });

const OUR_LOOK =
  "Step 1: this unit had no picture. We worked out a look for it ourselves from its tonnage, its movement and the place and size of its weapons, and built it as our own 3D model in code (three.js). Step 2: we gave the tool a picture of our model and this prompt. \"This picture\" in it means the picture of our model.";
const lookAfter = (after: string): string =>
  `Step 1: our look follows ${after}, but that is not the picture we gave the tool. We built our own 3D model in code (three.js) that keeps what the unit is known by, with its weapons where its record sheet has them, and set its pose and angle ourselves. Step 2: we gave the tool a picture of our model and this prompt. "This picture" in it means the picture of our model.`;
const PROMPT_START =
  "Turn this picture into a black ink line drawing on plain white paper, in the style of a 1980s military technical manual. Keep the machine's design exactly: same number and shape of guns, same head, arms, legs and feet, nothing added or removed. Clean outlines, heavier outer contour, sparse parallel hatching, panel lines. Pure black and white, no color, no background, no text. Trace the picture line for line: same outline, same pose, same size, same place on the page.";
const PROMPT_END =
  "Every gun barrel and every round tube is drawn exactly where the picture has it, and none is added. Black windows and deep gaps are solid black. Every panel, vent slat, seam and bolt of the picture is drawn as a fine clean line. Around the machine there is only empty white paper. Keep every rivet, vent slat and access hatch that is in the picture. No ground, no shadow on the ground.";

/** The list's entries of these drawings. */
export const LOOK_IMAGES: readonly ImageCredit[] = LOOKS.map(({ id, name, by, after, shows, machine, made }) => ({
  id,
  title: `${name} drawing`,
  file: `looks/${id}.webp`,
  src: SOURCES[`./looks/${id}.webp`],
  alt: `An ink drawing of the ${name}: ${shows}.`,
  appears: `The page of the ${name} among the fan units.`,
  madeBy: "Salvage Rights Archive Team",
  tool: "FLUX.2 klein 4B",
  made,
  prompt: `${PROMPT_START} ${machine} ${PROMPT_END}`,
  promptPicture: after === undefined ? OUR_LOOK : lookAfter(after),
  note: `${by === undefined ? "The unit's designer is unknown" : `Unit design: ${by}`}. ${after === undefined ? "The look is the Salvage Rights Archive Team's own idea of it, not the designer's." : `Drawn by the Salvage Rights Archive Team from its own model, after ${after}.`}`,
}));
