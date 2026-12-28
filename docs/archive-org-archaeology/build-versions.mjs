// Writes the other fan-made versions of an official chassis that the app's fan units share an entry with: who else designed one, and where it is.
//   - digests/list/versions-<part>.json: the versions of each chassis, fetched when somebody opens an entry's list of them;
//   - packages/family-battletech/src/data/other-versions.ts: the light index, how many there are and by how many people.
// An official chassis only: two creators' own designs that share a name are not versions of one 'Mech. A chassis is official when Mordel has it under Catalyst's name, in that tonnage.
// It reads the index of Mordel beside this file, the armories, the leads and the makers' lists in digests/ (run build-makers.mjs first), and the app's own units.
// Names, designers and places only. After it: `node check.mjs --write` in digests/.
//
//   node docs/archive-org-archaeology/build-versions.mjs
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { gunzipSync } from "node:zlib";
import { build } from "rolldown";

const root = join(import.meta.dirname, "../..");
const source = join(root, "packages/family-battletech/src");
const digest = (id) => JSON.parse(readFileSync(join(root, "digests", `${id}.json`), "utf8")).data;
/** The chassis are held in this many digests. */
const PARTS = 8;

/** The app's own units and lists, bundled for this script. */
const folder = mkdtempSync(join(tmpdir(), "versions-"));
const { groupFanUnits, FAN_UNITS, SOLARIS7_ARMORIES, ARCHAEOLOGY_LEADS, designerOf } = await (async () => {
  const entry = join(folder, "entry.ts");
  const from = (path) => JSON.stringify(join(source, path));
  writeFileSync(entry, `export { groupFanUnits, FAN_UNITS, designerOf } from ${from("ui/fan-tro/fan-units.ts")};\nexport { SOLARIS7_ARMORIES } from ${from("data/solaris7-armories.ts")};\nexport { ARCHAEOLOGY_LEADS } from ${from("data/archaeology-leads.ts")};\n`);
  const file = join(folder, "units.mjs");
  await build({ input: entry, cwd: root, platform: "node", logLevel: "silent", output: { file, format: "esm" } });
  return import(pathToFileURL(file).href);
})();
rmSync(folder, { recursive: true });

const plain = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "") || text;
const TYPE_OF = { bm: "'Mech", im: "'Mech", cv: "Vehicle", pm: "ProtoMech" };
/** Other names that players write for a chassis. */
const ALSO_CALLED = { urbanmech: ["urbie", "suburbanmech"] };
const keyOf = (chassis, type, tons) => `${plain(chassis)}|${type}|${String(tons)}`;

const mordel = gunzipSync(readFileSync(join(import.meta.dirname, "data/mordel-index.jsonl.gz"))).toString("utf8").split("\n").filter((line) => line.trim() !== "").map((line) => JSON.parse(line));
const isOfficial = (row) => row.designer === "Catalyst Game Labs";
const official = new Set(mordel.filter(isOfficial).map((row) => keyOf(row.name_parts.name, TYPE_OF[row.unit_type_short], row.tons)));
const officialTitles = new Set(mordel.filter(isOfficial).map((row) => plain(row.name)));

/** The entries that get a list: by chassis, type and tons. An entry kept apart by its creator gets none. */
const entries = new Map();
for (const group of groupFanUnits(FAN_UNITS)) {
  const key = keyOf(group.chassis, group.type, Number(group.mass.replace(/,| t$/g, "")));
  if (group.own !== undefined || !official.has(key)) continue;
  // Two spellings of one name are two entries with one list.
  entries.set(key, { chassis: plain(group.chassis), held: new Set([...(entries.get(key)?.held ?? []), ...group.models.flatMap((unit) => [plain(unit.name), `${plain(unit.name)} ${plain(designerOf(unit) ?? unit.maker)}`])]), rows: [], seen: new Set() });
}
const namesOf = (entry) => [entry.chassis, ...(ALSO_CALLED[entry.chassis] ?? [])];
const byName = new Map();
for (const [key, entry] of entries) for (const name of namesOf(entry)) byName.set(name, [...(byName.get(name) ?? []), key]);

/** One version: its title, its designer ("" where nobody is named) and where it is: a Mordel number, an armory's key, a lead's id or an address. */
function add(key, title, by, where) {
  const { held, rows, seen } = entries.get(key);
  const mark = `${plain(title)} ${plain(by)}`;
  if (seen.has(mark) || (by === "" ? held.has(plain(title)) : held.has(mark))) return;
  seen.add(mark);
  rows.push([title, by, where]);
}

/** The published design itself, typed in again by a player or named on a site: no version of theirs. The old armories held their owners' own designs, whatever the number. */
const isPublished = (title) => officialTitles.has(plain(title)) || officialTitles.has(plain(title.trim().split(/\s+/).reverse().join("")));

/** The old armories join a chassis and its model with a hyphen: "Urbanmech-UM-R90B". The one inside a model's code stays. */
const spaced = (title) => title.trim().replace(/^([\p{L} ]{3,})(?<! [A-Z]{1,5})-(?=\S)/u, "$1 ");
/** The app's own units by the words of their names, in any order: a site may print the model first. */
const wordsOf = (text) => text.toLowerCase().split(/[^\p{L}\p{N}-]+/u).sort().join(" ");
const inApp = new Set(FAN_UNITS.map((unit) => wordsOf(unit.name)));

/** The entry that a printed title is a version of. Its first words are the chassis and its next one a model: "Atlas II" and "Atlas Killer" are others. */
function entryOf(title, type, tons) {
  // "UM-R88 UrbanMech" has its model first.
  const words = spaced(title).replace(/^([A-Z]{1,4}-\S*\d\S*)\s+(\p{L}{3,})/u, "$2 $1").split(/[\s_]+/);
  for (const size of [3, 2, 1]) {
    const keys = byName.get(plain(words.slice(0, size).join(""))) ?? [];
    const rest = words.slice(size);
    if (keys.length === 0 || rest.length === 0) continue;
    if (!/\d|-|^['"(]/.test(rest[0]) || rest.some((word) => /^(I{2,3}[A-Z]?|IV|LAM|Omni|Prime)(-|$)/i.test(word))) continue;
    const fit = keys.filter((key) => key.split("|")[1] === type && (tons === undefined || key.endsWith(`|${String(tons)}`)));
    if (fit.length === 1) return fit[0];
  }
  return undefined;
}

for (const { id, name, name_parts: parts, unit_type_short: type, tons, designer } of mordel) {
  if (designer === "Catalyst Game Labs" || designer === "SalvageRightsArchiveTeam" || isPublished(name)) continue;
  const key = (byName.get(plain(parts.name)) ?? []).find((one) => one.endsWith(`|${TYPE_OF[type]}|${String(tons)}`));
  if (key !== undefined) add(key, name, designer?.trim().replace(/^([^\s@]+)@[\w-]+(\.[\w-]+)+$/, "$1").replace(/^Anonymous$/, "") ?? "", `${type} ${String(id)}`);
}
for (const [id, , owner] of SOLARIS7_ARMORIES) {
  const file = join(root, "digests/armory", `${id}.json`);
  const { designs = [] } = JSON.parse(readFileSync(file, "utf8")).data;
  for (const [title, tons] of designs[0] ?? []) {
    const key = entryOf(title, "'Mech", Number(tons));
    if (key !== undefined) add(key, spaced(title), owner, id);
  }
}
const signed = new Set();
for (const name of readdirSync(join(root, "digests/list"))) {
  const site = /^makers-(.+)\.json$/.exec(name)?.[1];
  if (site === undefined || site.startsWith("mordel")) continue;
  signed.add(site);
  const lead = ARCHAEOLOGY_LEADS.find((one) => one.id.replaceAll("_", "-") === site);
  for (const [by, works] of Object.entries(digest(`list/makers-${site}`))) {
    for (const [title, kind = "Units", href] of works) {
      const key = kind === "Units" ? entryOf(title, "'Mech") : undefined;
      if (key !== undefined && !isPublished(title)) add(key, title, by, href ?? `lead ${lead.id}`);
    }
  }
}
for (const lead of ARCHAEOLOGY_LEADS) {
  const site = lead.id.replaceAll("_", "-");
  if (signed.has(site)) continue;
  for (const title of digest(`lead/${site}`).Units ?? []) {
    const key = entryOf(title, "'Mech");
    if (key !== undefined && !isPublished(title) && !inApp.has(wordsOf(title))) add(key, title, "", `lead ${lead.id}`);
  }
}

const order = new Intl.Collator("en", { numeric: true }).compare;
const listed = [...entries].filter(([, entry]) => entry.rows.length > 0).sort(([a], [b]) => (a < b ? -1 : 1));
const people = (rows) => new Set(rows.map((row) => plain(row[1])).filter((name) => name !== "")).size;
/** Which part a chassis is in: other-versions.ts reads it the same way. */
const partOf = (key) => [...key].reduce((sum, c) => sum + c.codePointAt(0), 0) % PARTS;
for (let part = 0; part < PARTS; part += 1) {
  const data = Object.fromEntries(listed.filter(([key]) => partOf(key) === part).map(([key, { rows }]) => [key, rows.sort((a, b) => order(a[0], b[0]) || order(a[1], b[1]))]));
  writeFileSync(join(root, "digests/list", `versions-${String(part)}.json`), `${JSON.stringify({ format: 1, id: `list/versions-${String(part)}`, title: `Other fan versions by chassis, part ${String(part + 1)} of ${String(PARTS)}`, data })}\n`);
}
writeFileSync(join(source, "data/other-versions.ts"), `// GENERATED by docs/archive-org-archaeology/build-versions.mjs: how many other fan-made versions of an official chassis we know of, beside those in the app, and by how many people.
// The versions are in the Dig Digests (list/versions-...).
export const OTHER_VERSION_PARTS = ${String(PARTS)};
/** By chassis, type and tons: [versions, people who are named for them]. */
export const OTHER_VERSIONS: Readonly<Record<string, readonly [versions: number, people: number]>> = {
${listed.map(([key, { rows }]) => `  ${JSON.stringify(key)}: [${String(rows.length)}, ${String(people(rows))}],`).join("\n")}
};
`);
console.log(listed.length, "chassis", listed.reduce((sum, [, { rows }]) => sum + rows.length, 0), "versions");
