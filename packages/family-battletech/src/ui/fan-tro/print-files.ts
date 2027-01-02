// Every printable model of a fan unit, in one list, and the zip of the ones a reader ticks. The files are in the repository salvage-rights-print-files (unit-drawings.ts).
import type { ListRow } from "@salvage-rights/shared";
import { UNIT_ROWS } from "./fan-lists";
import { UNKNOWN_DESIGNER, designArtBy, designerOf } from "./fan-units";
import { unitHref } from "./archaeology";
import { teamIdeaOf } from "./team-ideas";
import { measure, printFile, printModels } from "./unit-drawings";
import type { PrintSize } from "./unit-drawings";

export interface PrintRow extends ListRow {
  /** The model's name in the folder of files. It is the row's id too: no two rows share a file. */
  readonly file: string;
  readonly to: string;
  /** Who the unit is credited to, in words. */
  readonly credit: string;
  /** The files there are, with their size in millimetres. A ship that can't land has no BattleMech size. */
  readonly heights: { readonly mini: number; readonly display?: number };
  /** For a DropShip: how many parts its BattleMech size comes in. */
  readonly parts?: number;
  /** The official ship that these files are only the changed parts for. */
  readonly kit?: string;
  /** For the changed parts of a 'Mech, a suit or a vehicle: whether the miniature's size is how tall or how long it is. */
  readonly stands?: "tall" | "long";
  /** How many parts its AeroTech size has, where that is not `parts`. */
  readonly miniParts?: number;
}

/** How many parts this size of a row comes in. */
export const partsOf = (row: PrintRow, size: PrintSize): number | undefined => (size === "mini" ? (row.miniParts ?? row.parts) : row.parts);

const KINDS: Readonly<Record<string, string>> = { "'Mech": "'Mechs", Vehicle: "Vehicles", "Support vehicle": "Vehicles", "Aerospace fighter": "Fighters", "Conventional fighter": "Fighters", "Small craft": "Ships", DropShip: "Ships", JumpShip: "Ships", WarShip: "Ships", "Space station": "Ships", "Battle armor": "Battle armor", ProtoMech: "ProtoMechs", "Transforming unit": "Transforming units" };

/** One row for each model, by name. */
export const PRINT_ROWS: readonly PrintRow[] = [
  ...new Map(
    UNIT_ROWS.flatMap((row) =>
      row.group.models.flatMap((unit) =>
        printModels(unit.id).map(({ file, mini, display, variant, parts, kit, miniParts, stands }): [string, PrintRow] => {
          // A unit of the team's own has no designer beside its maker.
          const designer = designerOf(unit) ?? unit.maker;
          const idea = teamIdeaOf(unit.id);
          const art = designArtBy(unit.id);
          return [
            file,
            {
              id: file,
              file,
              to: unitHref(unit.id),
              name: variant === undefined ? unit.name : `${unit.name}: ${variant.charAt(0).toLowerCase()}${variant.slice(1)}`,
              meta: designer !== UNKNOWN_DESIGNER ? `By ${designer}` : art === undefined ? "Designer unknown" : `Original design art: ${art}`,
              credit: `Unit designer: ${designer}.${art === undefined ? "" : ` Original design art: ${art}.`}${idea === undefined ? "" : ` From an idea by ${idea.designer}.`}`,
              heights: { mini, ...(display !== undefined && { display }) },
              ...(parts !== undefined && { parts }),
              ...(kit !== undefined && { kit }),
              ...(miniParts !== undefined && { miniParts }),
              ...(stands !== undefined && { stands }),
              values: { kind: [KINDS[row.group.type] ?? row.group.type] },
            },
          ];
        }),
      ),
    ),
  ).values(),
].sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));

/** Which files of a model to take. */
export type SizeChoice = PrintSize | "both";
export const sizesOf = (choice: SizeChoice): readonly PrintSize[] => (choice === "both" ? ["mini", "display"] : [choice]);
/** The files of one model at this choice, each with its size in millimetres. */
export const filesOf = (row: PrintRow, choice: SizeChoice): readonly { readonly size: PrintSize; readonly mm: number }[] =>
  sizesOf(choice).flatMap((size) => {
    const mm = row.heights[size];
    return mm === undefined ? [] : [{ size, mm }];
  });

/** The bytes of these rows' files; undefined where the list of sizes is not here, or misses one. */
export function bytesOf(rows: readonly PrintRow[], choice: SizeChoice, sizes: Readonly<Record<string, number>> | undefined): number | undefined {
  let sum = 0;
  for (const row of rows) {
    for (const { size } of filesOf(row, choice)) {
      const bytes = sizes?.[printFile(row.file, size, row.parts).name];
      if (bytes === undefined) return undefined;
      sum += bytes;
    }
  }
  return sum;
}

/** Whether this file is a zip of many parts, which goes in as it is. */
const inParts = (row: PrintRow, size: PrintSize): boolean => row.kit !== undefined || (row.parts !== undefined && size === "display");
/** The name of the model itself, which is published in a zip of its own. */
const nameIn = (row: PrintRow, size: PrintSize): string => {
  const { name } = printFile(row.file, size, row.parts);
  return inParts(row, size) ? name : name.replace(/\.zip$/, ".stl");
};

/** The text file that goes in the zip: what each file is and whose design it was. */
export function printNotes(rows: readonly PrintRow[], choice: SizeChoice): string {
  return [
    "Salvage Rights: 3D print files of fan-made BattleTech units",
    "",
    "The 3D models are by the Salvage Rights Archive Team. The units are the designs of the people named below.",
    "Nobody has test-printed the models yet. Print the minis in resin, and add supports under the parts that hang free.",
    "This is an unofficial fan project. BattleTech, BattleMech and 'Mech are trademarks of The Topps Company, Inc.",
    "",
    ...rows.flatMap((row) => filesOf(row, choice).map(({ size, mm }) => `${nameIn(row, size)}: ${row.name}, ${measure(mm, size, partsOf(row, size), row.kit, row.stands)}. ${row.credit}`)),
    "",
  ].join("\r\n");
}

const AT_ONCE = 4;
/** Fetches the files, a few at a time, and packs them. `stop` ends it, and the first file that fails ends the rest: a zip with a file missing would look whole. */
export async function zipPrintFiles(rows: readonly PrintRow[], choice: SizeChoice, stop: AbortController, onDone: (files: number) => void): Promise<Blob> {
  const { packEntry, unpackOne, zipOf } = await import("./zip");
  const wanted = rows.flatMap((row) => filesOf(row, choice).map(({ size }) => ({ url: printFile(row.file, size, row.parts).url, name: nameIn(row, size), whole: inParts(row, size) })));
  const packed: Awaited<ReturnType<typeof packEntry>>[] = [];
  let next = 0;
  let done = 0;
  const work = async (): Promise<void> => {
    for (let at = next++; at < wanted.length; at = next++) {
      const file = wanted[at];
      if (file === undefined) return;
      const answer = await fetch(file.url, { credentials: "omit", signal: stop.signal });
      if (!answer.ok) throw new Error(`${file.name}: ${String(answer.status)}`);
      const bytes = new Uint8Array(await answer.arrayBuffer());
      packed[at] = await packEntry(file.name, file.whole ? bytes : await unpackOne(bytes));
      stop.signal.throwIfAborted();
      done += 1;
      onDone(done);
    }
  };
  try {
    await Promise.all(Array.from({ length: Math.min(AT_ONCE, wanted.length) }, work));
  } catch (error) {
    stop.abort();
    throw error;
  }
  return zipOf([await packEntry("READ ME.txt", new TextEncoder().encode(printNotes(rows, choice))), ...packed]);
}
