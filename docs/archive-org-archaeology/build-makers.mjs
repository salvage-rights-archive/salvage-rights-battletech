// Writes who designed what on the sites that many people share, as Solaris7 has it: every design under its designer.
//   - digests/list/makers-<site>.json (Mordel, which is large, in parts): each designer's designs, fetched when somebody opens them;
//   - packages/family-battletech/src/data/shared-site-people.ts: the light index of names and counts.
// It reads the index of Mordel beside this file and, for the other sites, the list of titles and makers in the private text archive, looked for in a clone beside this one.
// Names, types and numbers only: no sheet, card or text of a site. After it: `node check.mjs --write` in digests/.
//
//   node docs/archive-org-archaeology/build-makers.mjs [the list of titles]
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

const root = join(import.meta.dirname, "../..");
const titles = process.argv[2] ?? join(root, "../salvage-rights-battletech-text-archive/library-lists/site-titles-2026-12-28.jsonl");
const out = join(root, "packages/family-battletech/src/data/shared-site-people.ts");
const data = join(root, "packages/family-battletech/src/data");

const KINDS = ["Units", "Equipment", "Rules", "Scenarios", "Campaigns", "Factions", "RPG", "Fiction", "Articles"];
/** Mordel's list comes in parts of this many designers' shares, so that nobody waits for all of it. */
const MORDEL_PARTS = 32;
const plain = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "") || text;
/** Which part a name is in: shared-sites.ts reads it the same way. */
const partOf = (name, parts) => [...plain(name)].reduce((sum, c) => sum + c.codePointAt(0), 0) % parts;
/** An e-mail address used as a name gives only what stands before the @. */
const handle = (name) => name.trim().replace(/^([^\s@]+)@[\w-]+(\.[\w-]+)+$/, "$1");

/** @type {{ id: string, people: Map<string, { name: string, works: unknown[][], counts: number[] }>, parts: number }[]} */
const sites = [];
const site = (id, parts = 1) => {
  const made = { id, people: new Map(), parts };
  sites.push(made);
  return (name, kind, work) => {
    const known = handle(name);
    const one = made.people.get(plain(known)) ?? { name: known, works: [], counts: KINDS.map(() => 0) };
    one.works.push(work);
    one.counts[KINDS.indexOf(kind)] += 1;
    made.people.set(plain(known), one);
  };
};

// Mordel. What it holds of the official game is under Catalyst's name; what our team
// posted there belongs to its designers and is counted where it came from, so none of it is counted here.
const source = (name) => readFileSync(join(data, name), "utf8");
const ours = new Set([
  ...[...source("solaris7-posted.ts").matchAll(/"(bm|cv|im|pm)", ?(\d+)/g)].map((m) => `${m[1]} ${m[2]}`),
  ...[...source("solaris7-mordel.ts").matchAll(/unitType: "(\w+)", id: (\d+)/g)].map((m) => `${m[1]} ${m[2]}`),
]);
const mordel = site("mordel", MORDEL_PARTS);
let unnamed = 0;
for (const line of gunzipSync(readFileSync(join(import.meta.dirname, "data/mordel-index.jsonl.gz"))).toString("utf8").split("\n")) {
  if (line.trim() === "") continue;
  const { id, name, unit_type_short: type, tons, designer } = JSON.parse(line);
  if (designer === "Catalyst Game Labs" || designer === "SalvageRightsArchiveTeam" || ours.has(`${type} ${id}`)) continue;
  if (!designer?.trim() || designer === "Anonymous") unnamed += 1;
  else mordel(designer, "Units", [name, type, tons, id]);
}

// The others: { makers: { name: [[title, kind], ...] } } on a site's line.
if (existsSync(titles)) {
  for (const line of readFileSync(titles, "utf8").split("\n").filter((one) => one.trim() !== "")) {
    const { id, makers } = JSON.parse(line);
    if (makers === undefined) continue;
    const add = site(id);
    for (const [name, works] of Object.entries(makers)) {
      for (const [title, kind = "Units"] of works) {
        if (!KINDS.includes(kind)) throw new Error(`${id}: no kind "${kind}"`);
        add(name, kind, kind === "Units" ? [title] : [title, kind]);
      }
    }
  }
}

const order = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const index = [];
for (const { id, people, parts } of sites) {
  const rows = [...people.values()].sort((a, b) => order(a.name, b.name));
  for (let part = 0; part < parts; part += 1) {
    const file = `makers-${id.replaceAll("_", "-")}${parts === 1 ? "" : `-${String(part)}`}`;
    const held = Object.fromEntries(rows.filter((one) => partOf(one.name, parts) === part).map((one) => [one.name, one.works.sort((a, b) => order(a[0], b[0]))]));
    writeFileSync(join(root, "digests/list", `${file}.json`), `${JSON.stringify({ format: 1, id: `list/${file}`, title: `Designs by designer: ${id}${parts === 1 ? "" : `, part ${String(part + 1)} of ${String(parts)}`}`, data: held })}\n`);
  }
  const kinds = KINDS.filter((_, k) => rows.some((one) => one.counts[k] > 0));
  index.push(`  ${JSON.stringify(id)}: {\n    parts: ${String(parts)},\n    kinds: ${JSON.stringify(kinds)},\n    people: [\n${rows.map((one) => `      ${JSON.stringify([one.name, ...kinds.map((kind) => one.counts[KINDS.indexOf(kind)])])},`).join("\n")}\n    ],\n  },`);
  console.log(id, rows.length, "people", rows.reduce((sum, one) => sum + one.works.length, 0), "works");
}
console.log("mordel without a name:", unnamed);
writeFileSync(out, `// GENERATED by docs/archive-org-archaeology/build-makers.mjs: how much each person made on the sites that many people share. The works are in the Dig Digests (list/makers-...).
export type SharedKind = ${KINDS.map((kind) => JSON.stringify(kind)).join(" | ")};
export interface SharedPeople {
  /** How many digests hold the works. */
  readonly parts: number;
  readonly kinds: readonly SharedKind[];
  /** [name, works of each kind above] */
  readonly people: readonly (readonly [name: string, ...counts: number[]])[];
}
export const SHARED_SITE_PEOPLE: Readonly<Record<string, SharedPeople>> = {
${index.join("\n")}
};
`);
