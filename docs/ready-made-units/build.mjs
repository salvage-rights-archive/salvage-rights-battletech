// Writes the lists behind the Workshop's Ready-made part: every official unit, and the figures its filters read for the fan-made ones.
//   - digests/list/ready-made-<type>.json: the official units of one Classic type and the figures of the fan units of that type;
//   - digests/official/<type>-<n>.json: the unit files of the official units that mordel.net does not have.
// An official unit is one that mordel.net lists under Catalyst's name, or one whose MegaMek file carries a Master Unit List number (AGENTS.md, "Is it official?").
// "Mordel first": a unit found there is a line with its Mordel number and no file. The files, the years, the sources and the Master Unit List numbers are from MegaMek Data
// (https://github.com/MegaMek/mm-data, CC BY-NC-SA 4.0). A file is cut down to what builds the unit: no write-up, history or other text of a book is kept.
// Units checked against their book: books/<type>.json, by name, holds a file of our own written from the figures on that page (the app's writer made it), with
// the book, the page and a note where the book has a misprint. Such a file takes the place of MegaMek's, and the unit's line gives the page: no page, still MegaMek's file.
// The tech base, the rules level and the editions are worked out here by the app's own readers. No site is read by this script.
//
//   MM_DATA=<checkout of mm-data> node docs/ready-made-units/build.mjs [--report <file>]
// After it: `node check.mjs --write` in digests/.
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { gunzipSync } from "node:zlib";
import { build } from "rolldown";

const root = join(import.meta.dirname, "../..");
const source = join(root, "packages/family-battletech/src");
const mm = process.env.MM_DATA;
if (mm === undefined) throw new Error("set MM_DATA to a checkout of https://github.com/MegaMek/mm-data");
const files = join(mm, "data/mekfiles");
const reportTo = process.argv.includes("--report") ? process.argv[process.argv.indexOf("--report") + 1] : undefined;
const NOW = "2026-12-30T00:00:00.000Z";
const SHARD = 60;

const folder = mkdtempSync(join(tmpdir(), "ready-made-"));
const app = await (async () => {
  const entry = join(folder, "entry.ts");
  const from = (path) => JSON.stringify(join(source, path));
  const names = {
    "ui/fan-tro/fan-units.ts": "FAN_UNITS",
    "ui/ready-made/all-units.ts": "fanType",
    "data/fan-mech-facts.ts": "FAN_MECH_FACTS",
    "data/editions.ts": "offeredEditions, DEFAULT_EDITION",
    "data/aero.ts": "AERO_EDITIONS, DEFAULT_AERO_EDITION",
    "data/rulesets.ts": "familyOffered, listedUnits, rulesetOf",
    "rules/catalog.ts": "loadCatalog",
    "rules/levels.ts": "LEVEL_ORDER, lowestLevelFor",
    "rules/mech.ts": "mechTypeOf",
    "rules/mordel-files.ts": "fromMtf",
    "rules/copy-edition.ts": "lacksOf",
    "rules/vehicle/blk.ts": "fromBlk",
    "rules/vehicle/copy.ts": "vehicleLacks, vehicleLowestLevel",
    "rules/aero-blk.ts": "fromAeroBlk, isAeroBlk",
    "rules/aero-checks.ts": "aeroLowestLevel",
    "rules/aero-copy.ts": "aeroLacks",
    "rules/protomech/blk.ts": "fromProtoBlk, isProtoBlk",
    "rules/protomech/copy.ts": "protoLacks",
    "rules/protomech/checks.ts": "protoLowestLevel",
    "rules/battlearmor/blk.ts": "fromBaBlk, isBaBlk",
    "rules/infantry/blk.ts": "fromInfantryBlk, isInfantryBlk",
    "rules/support-vehicle/blk.ts": "fromSvBlk, isSvBlk",
    "rules/fan-mechs.ts": "fanMechOf",
    "rules/fan-vehicles.ts": "fanVehicleOf",
    "rules/fan-aero.ts": "fanAeroOf",
    "rules/fan-suits.ts": "fanSuitOf",
    "rules/fan-support.ts": "fanSupportOf",
    "rules/live-infantry.ts": "fanInfantryOf",
    "rules/live-protos.ts": "fanProtoOf",
    "rules/team-samples.ts": "teamSampleRecordOf",
    "rules/pleiades-designs.ts": "pleiadesDesignOf",
    "rules/pleiades-suits.ts": "pleiadesSuitOf",
    "rules/pleiades-aero.ts": "pleiadesAeroOf",
    "rules/sampson-designs.ts": "sampsonDesignOf",
    "rules/sampson-aero.ts": "sampsonAeroOf",
  };
  writeFileSync(entry, Object.entries(names).map(([path, what]) => `export { ${what} } from ${from(path)};`).join("\n"));
  await build({ input: entry, cwd: root, platform: "node", logLevel: "silent", output: { dir: folder, format: "esm", entryFileNames: "entry.mjs" } });
  return import(pathToFileURL(join(folder, "entry.mjs")).href);
})();
const catalog = await app.loadCatalog();
const digests = new Map();
const digest = async (id) => {
  if (!digests.has(id)) digests.set(id, JSON.parse(readFileSync(join(root, "digests", `${id}.json`), "utf8")).data);
  return digests.get(id);
};

// ---------------------------------------------------------------------------------------------------------------------
// What the filters read of one record
// ---------------------------------------------------------------------------------------------------------------------
const CLASSIC = app.offeredEditions().map((edition) => edition.id);
const AERO = app.AERO_EDITIONS.map((edition) => edition.id);
const TECH = { "inner-sphere": "i", clan: "c", mixed: "m" };
/** What a copy leaves off without losing a part: the year, the era, the level and a Battle Value the book does not print. */
const PAPER = /^(Year|Era|Year and era|Battle Value|A year|.+ level)$/;
const parts = (lacks) => lacks.filter(({ what }) => !PAPER.test(what));
/** Classic editions that build the family; one whose book lists fixed suits and platoons builds no design of another's. */
const plainEditions = (family) => CLASSIC.filter((id) => app.familyOffered(id, family) && app.listedUnits(app.rulesetOf(id)) === undefined);
const FAMILIES = {
  mech: { editions: CLASSIC, level: (r) => app.lowestLevelFor(r, catalog), fits: (r, id) => app.familyOffered(id, app.mechTypeOf(r).id) && parts(app.lacksOf(r, id, catalog)).length === 0 },
  vehicle: { editions: CLASSIC, level: (r) => app.vehicleLowestLevel(r, catalog), fits: (r, id) => app.familyOffered(id, "vehicle") && parts(app.vehicleLacks(r, id, catalog)).length === 0 },
  protomech: { editions: CLASSIC, level: (r) => app.protoLowestLevel(r, catalog), fits: (r, id) => app.familyOffered(id, "protomech") && parts(app.protoLacks(r, id, catalog)).length === 0 },
  aero: { editions: AERO, level: (r) => app.aeroLowestLevel(r, catalog) ?? r.rulesLevel, fits: (r, id) => parts(app.aeroLacks(r, id, catalog)).length === 0 },
  "battle-armor": { editions: CLASSIC, level: (r) => r.rulesLevel, fits: (_, id) => plainEditions("battlearmor").includes(id) },
  infantry: { editions: CLASSIC, level: (r) => r.rulesLevel, fits: (_, id) => plainEditions("infantry").includes(id) },
  "support-vehicle": { editions: CLASSIC, level: (r) => r.rulesLevel, fits: (_, id) => plainEditions("support-vehicle").includes(id) },
};
/** Year, tech base, level and the editions it fits, as bits in the order of the list's `editions`. */
function factsOf(type, record) {
  const { editions, level, fits } = FAMILIES[type];
  let mask = 0;
  editions.forEach((id, at) => {
    // Where it was built is an edition that has it.
    if (id === record.editionId || fits(record, id)) mask |= 1 << at;
  });
  return [record.year ?? null, TECH[record.techBase] ?? "", app.LEVEL_ORDER.indexOf(level(record)), mask];
}

// ---------------------------------------------------------------------------------------------------------------------
// MegaMek's files
// ---------------------------------------------------------------------------------------------------------------------
const under = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? under(join(dir, e.name)) : /\.(mtf|blk)$/i.test(e.name) ? [join(dir, e.name)] : []));
/** The blocks of a .blk that tell of the unit's story or MegaMek's own bookkeeping; every other block builds the unit. */
const STORY = /^(overview|capabilities|deployment|history|manufacturer|primaryfactory|systemmanufacturers|systemmodels|notes|uuid|mul2_id|published|icon|availability)$/i;
const trimBlk = (text) => [...text.replace(/\r/g, "").matchAll(/^<([^>/][^>]*)>\n([\s\S]*?)\n?<\/\1>/gm)].filter(([, tag]) => !STORY.test(tag)).map(([, tag, body]) => `<${tag}>\n${body.trim()}\n</${tag}>`).join("\n");
const STORY_KEY = /^(overview|capabilities|deployment|history|manufacturer|primaryfactory|systemmanufacturer|systemmode|systemmodel|notes|uuid|mul2_id|published|imagefile|generator|nocrit):/i;
const trimMtf = (text) => text.replace(/\r/g, "").split("\n").filter((line) => !line.startsWith("#") && !STORY_KEY.test(line)).join("\n").replace(/\n{3,}/g, "\n\n").trim();
const BOOKS = new Map();
for (const name of readdirSync(join(mm, "data/sourcebooks"))) {
  const text = readFileSync(join(mm, "data/sourcebooks", name), "utf8");
  const read = (key) => new RegExp(`^${key}:\\s*(.+)$`, "m").exec(text)?.[1].trim().replace(/^(['"])(.*)\1$/, "$2");
  if (read("abbrev") !== undefined && read("title") !== undefined) BOOKS.set(read("abbrev"), read("title"));
}
const missingBooks = new Set();
const bookOf = (code) => {
  const first = code.split(",")[0].trim();
  if (first !== "" && !BOOKS.has(first)) missingBooks.add(first);
  return BOOKS.get(first) ?? first;
};
const READERS = {
  mech: (text) => app.fromMtf(text, catalog, app.DEFAULT_EDITION, NOW, ids()),
  vehicle: (text) => app.fromBlk(text, catalog, app.DEFAULT_EDITION, NOW, ids()),
  aero: (text) => app.fromAeroBlk(text, catalog, app.DEFAULT_AERO_EDITION, NOW, ids()),
  protomech: (text) => app.fromProtoBlk(text, catalog, app.DEFAULT_EDITION, NOW, ids()),
  "battle-armor": (text) => app.fromBaBlk(text, catalog, app.DEFAULT_EDITION, NOW, ids()),
  infantry: (text) => app.fromInfantryBlk(text, catalog, app.DEFAULT_EDITION, NOW, ids()),
  "support-vehicle": (text) => app.fromSvBlk(text, catalog, app.DEFAULT_EDITION, NOW, ids()),
};
function ids() {
  let n = 0;
  return () => `id${String((n += 1))}`;
}
const typeOfBlk = (text) => (app.isSvBlk(text) ? "support-vehicle" : app.isAeroBlk(text) ? "aero" : app.isProtoBlk(text) ? "protomech" : app.isBaBlk(text) ? "battle-armor" : app.isInfantryBlk(text) ? "infantry" : /<unittype>\s*(tank|vtol)\s*</i.test(text) ? "vehicle" : undefined);
const report = { unread: [], unmatchedItems: [], noFacts: 0, hosted: {}, onMordel: {} };
const units = [];
for (const path of under(files)) {
  const text = readFileSync(path, "utf8");
  const mtf = /\.mtf$/i.test(path);
  const type = mtf ? "mech" : typeOfBlk(text);
  if (type === undefined) continue;
  const get = mtf ? (key) => new RegExp(`^${key}:(.*)$`, "im").exec(text)?.[1].trim() ?? "" : (key) => new RegExp(`<${key}>\\s*([\\s\\S]*?)\\s*</`, "i").exec(text)?.[1].trim() ?? "";
  const mul = Number(get(mtf ? "mul id" : "mul id:"));
  const chassis = get(mtf ? "chassis" : "Name");
  const model = get(mtf ? "model" : "Model");
  units.push({ path: relative(files, path).replaceAll("\\", "/"), text, mtf, type, chassis, model, clan: mtf ? get("clanname") : "", tons: Number(get(mtf ? "mass" : "tonnage")) || undefined, kind: mtf ? "" : get("UnitType"), mul: Number.isFinite(mul) && mul > 0 ? mul : 0, year: Number(get(mtf ? "era" : "year")) || null, book: get("source") });
}

// ---------------------------------------------------------------------------------------------------------------------
// The official designs of mordel.net, and which of MegaMek's files is which
// ---------------------------------------------------------------------------------------------------------------------
const TYPE_OF = { bm: "mech", im: "mech", cv: "vehicle", pm: "protomech" };
const mordel = gunzipSync(readFileSync(join(root, "docs/archive-org-archaeology/data/mordel-index.jsonl.gz"))).toString("utf8").split("\n").filter((line) => line.trim() !== "").map((line) => JSON.parse(line))
  .filter((row) => row.designer === "Catalyst Game Labs");
const words = (text) => text.normalize("NFKD").replace(/\p{M}/gu, "").replace(/đ/g, "d").toLowerCase().replace(/['’]/g, "").match(/[a-z0-9]+/g) ?? [];
const flat = (text) => words(text).join("");
const FILLER = new Set("protomech battlemech mech tank vehicle combat heavy light medium assault standard prime primary the a of mk mark omnimech omnivehicle ultraheavy scout car".split(" "));
const loose = (text, tons) => `${[...new Set(words(text).filter((word) => !FILLER.has(word)))].sort().join(" ")}|${String(tons)}`;
/** The same unit under two spellings, checked by hand: MegaMek's file name, then Mordel's. */
const SAME = JSON.parse(readFileSync(join(import.meta.dirname, "same-units.json"), "utf8"));
const exact = new Map();
const near = new Map();
const put = (map, key, row) => map.set(key, [...(map.get(key) ?? []), row]);
/** The bare base of an Omni: listed first in its entry, and never one of MegaMek's files. */
const isBase = (row) => row.name.includes("[BASE]");
for (const row of mordel) {
  if (isBase(row)) continue;
  const { name, alternate_name: other, model } = row.name_parts;
  const type = TYPE_OF[row.unit_type_short];
  for (const one of [row.name, ...[name, other].filter(Boolean).map((n) => `${n} ${model ?? ""}`)]) put(exact, `${type}|${flat(one)}`, row);
  for (const one of [name, other].filter(Boolean)) put(near, `${type}|${loose(`${one} ${model ?? ""}`, row.tons)}`, row);
}
const byRow = new Map();
const keyOf = (row) => row.id + row.unit_type_short;
const tried = units.filter((unit) => ["mech", "vehicle", "protomech"].includes(unit.type)).map((unit) => {
  const names = [unit.chassis, unit.clan].filter(Boolean).flatMap((n) => [`${n} ${unit.model}`, `${n} ${unit.model.replace(/\bPrime\b/, "")}`]);
  const same = SAME[`${unit.chassis} ${unit.model}`.trim()];
  if (same !== undefined) names.unshift(same);
  return { unit, names };
});
const claim = (unit, rows) => {
  unit.mordel = true;
  for (const row of rows) if (!byRow.has(keyOf(row))) byRow.set(keyOf(row), unit);
};
const tonsFit = (unit, rows) => rows?.filter((row) => unit.tons === undefined || Math.abs(row.tons - unit.tons) < 0.6);
// The units of the very name first: a unit whose name is only alike takes no design that another unit has.
for (const { unit, names } of tried) {
  const found = names.map((n) => tonsFit(unit, exact.get(`${unit.type}|${flat(n)}`))).find((rows) => rows?.length);
  if (found !== undefined) claim(unit, found);
}
report.shared = [];
for (const { unit, names } of tried) {
  if (unit.mordel === true) continue;
  const found = names.map((n) => near.get(`${unit.type}|${loose(n, unit.tons)}`)).find((rows) => rows?.length);
  if (found === undefined) continue;
  const free = found.filter((row) => !byRow.has(keyOf(row)) || byRow.get(keyOf(row)).mul === unit.mul);
  if (free.length > 0) claim(unit, free);
  else report.shared.push(`${unit.chassis} ${unit.model} (${String(unit.mul)}) is not ${byRow.get(keyOf(found[0])).chassis} ${byRow.get(keyOf(found[0])).model} (${String(byRow.get(keyOf(found[0])).mul)}), ${found[0].name}`);
}

// ---------------------------------------------------------------------------------------------------------------------
// The lines
// ---------------------------------------------------------------------------------------------------------------------
const lists = Object.fromEntries(Object.keys(FAMILIES).map((type) => [type, { editions: FAMILIES[type].editions, official: [], fan: {} }]));
/** The unit read by the app's own reader; undefined for a file it cannot read. */
function recordOf(unit, text) {
  const result = READERS[unit.type](text);
  if (result.ok) return result.record;
  report.unread.push(`${unit.path}: ${result.message}`);
  return undefined;
}
/** How many letters at the start of a name are its chassis: units of one chassis and tonnage are one entry in the app's list. */
const chassisIn = (name, model) => (model !== "" && name.endsWith(` ${model}`) ? name.length - model.length - 1 : name.replace(/ \[BASE\].*$/, "").length);
/** An empty pintle mount weighs nothing and is no item of ours: it is not a part we lack (rules/support-vehicle/blk.ts). */
const unmatched = (record) => (record.mounts ?? record.weapons ?? []).filter((mount) => mount.equipmentId === null && mount.part === undefined && !/^pintleturret$/i.test(mount.name)).map((mount) => mount.name);
for (const row of mordel) {
  const type = TYPE_OF[row.unit_type_short];
  const unit = byRow.get(row.id + row.unit_type_short);
  const record = unit === undefined ? undefined : recordOf(unit, unit.text);
  if (record === undefined && !isBase(row)) report.noFacts += 1;
  const [year, tech, level, mask] = record === undefined ? [unit?.year ?? null, "", -1, -1] : factsOf(type, record);
  lists[type].official.push([row.name, row.tons, year, tech, level, mask, `${row.unit_type_short} ${String(row.id)}`, unit?.mul ? 1 : 0, bookOf(unit?.book ?? ""), chassisIn(row.name, row.name_parts.model ?? "")]);
  report.onMordel[type] = (report.onMordel[type] ?? 0) + 1;
}
const KINDS = { aerospacefighter: "Aerospace fighter", convfighter: "Conventional fighter", dropship: "DropShip", jumpship: "JumpShip", warship: "WarShip", smallcraft: "Small craft", spacestation: "Space station" };
const order = new Intl.Collator("en", { numeric: true }).compare;
const hosted = units.filter((unit) => unit.mul > 0 && unit.mordel !== true && !unit.path.startsWith("meks/unofficial/")).sort((a, b) => order(`${a.chassis} ${a.model}`, `${b.chassis} ${b.model}`));
const shards = {};
/** Our own files, written from the books. */
const BOOK_FILES = Object.fromEntries(readdirSync(join(import.meta.dirname, "books")).map((name) => [name.replace(".json", ""), JSON.parse(readFileSync(join(import.meta.dirname, "books", name), "utf8"))]));
report.fromBook = {};
/** The units mordel.net has beside its own Catalyst list: those we posted, each read back there, and those other players had posted with the same layout: the Master Unit List number, then Mordel's. They are lines like any other design of Mordel's, with no file here. */
const POSTED = JSON.parse(readFileSync(join(import.meta.dirname, "posted.json"), "utf8"));
report.posted = 0;
for (const unit of hosted) {
  const own = BOOK_FILES[unit.type]?.[`${unit.chassis} ${unit.model}`.trim()];
  const text = own !== undefined ? own.text.replace(/^#.*\n+/, "").trim() : unit.mtf ? trimMtf(unit.text) : trimBlk(unit.text);
  const record = recordOf(unit, text);
  if (record === undefined) continue;
  // The file cut down reads as the whole one does, but for its write-up.
  const whole = READERS[unit.type](unit.text);
  if (own === undefined && JSON.stringify({ ...whole.record, notes: {} }) !== JSON.stringify({ ...record, notes: {} })) throw new Error(`${unit.path}: the cut-down file reads differently`);
  const lost = unmatched(record);
  if (lost.length > 0) report.unmatchedItems.push(`${unit.path}: ${[...new Set(lost)].join(", ")}`);
  const posted = POSTED[String(unit.mul)];
  if (posted !== undefined) {
    if (TYPE_OF[posted.split(" ")[0]] !== unit.type) throw new Error(`posted.json: ${posted} is no ${unit.type}`);
    lists[unit.type].official.push([`${unit.chassis} ${unit.model}`.trim(), record.tons, ...factsOf(unit.type, record), posted, 1, bookOf(unit.book), unit.chassis.length]);
    report.posted += 1;
    continue;
  }
  const pages = (shards[unit.type] ??= [{}]);
  if (Object.keys(pages.at(-1)).length >= SHARD) pages.push({});
  const page = pages.at(-1);
  const key = String(unit.mul) in page ? `${String(unit.mul)}-2` : String(unit.mul);
  page[key] = text;
  const [year, tech, level, mask] = factsOf(unit.type, record);
  const tons = unit.type === "battle-armor" || unit.type === "infantry" ? null : (record.tons ?? unit.tons ?? null);
  const kind = KINDS[unit.kind.toLowerCase()];
  lists[unit.type].official.push([`${unit.chassis} ${unit.model}`.trim(), tons, year, tech, level, mask, `${unit.type}-${String(pages.length)}/${key}`, 1, own?.book ?? bookOf(unit.book), unit.chassis.length, ...(own === undefined ? (kind === undefined ? [] : [kind]) : [kind ?? null, own.page, ...(own.note === undefined ? [] : [own.note])])]);
  if (own !== undefined) report.fromBook[unit.type] = (report.fromBook[unit.type] ?? 0) + 1;
  report.hosted[unit.type] = (report.hosted[unit.type] ?? 0) + 1;
}

// ---------------------------------------------------------------------------------------------------------------------
// The fan units' figures
// ---------------------------------------------------------------------------------------------------------------------
async function fanRecord(id, type) {
  if (id.startsWith("team-")) return app.teamSampleRecordOf(id, app.DEFAULT_EDITION, catalog);
  if (id.startsWith("pleiades-")) return type === "aero" ? app.pleiadesAeroOf(id, catalog) : type === "battle-armor" ? app.pleiadesSuitOf(id, app.DEFAULT_EDITION, catalog) : app.pleiadesDesignOf(id, app.DEFAULT_EDITION, catalog);
  if (id.startsWith("sampson-")) return type === "aero" ? app.sampsonAeroOf(id, catalog) : app.sampsonDesignOf(id, app.DEFAULT_EDITION, catalog);
  if (type === "mech") return app.fanMechOf(id, catalog, digest);
  if (type === "vehicle") return app.fanVehicleOf(id, catalog, digest);
  if (type === "aero") return app.fanAeroOf(id, digest);
  if (type === "battle-armor") return app.fanSuitOf(id, digest);
  if (type === "support-vehicle") return app.fanSupportOf(id, catalog);
  if (type === "infantry") return app.fanInfantryOf(id);
  return app.fanProtoOf(id, digest);
}
const without = [];
for (const unit of app.FAN_UNITS) {
  if (unit.base === true || unit.mordel !== undefined) continue;
  const type = app.fanType(unit);
  if (type === undefined) throw new Error(`${unit.id}: no type for ${unit.editor}`);
  let record;
  try {
    record = await fanRecord(unit.id, type);
  } catch (error) {
    without.push(`${unit.id}: ${error.message}`);
    continue;
  }
  if (record === undefined) without.push(unit.id);
  else lists[type].fan[unit.id] = factsOf(type, record);
}
// A design that mordel.net serves has no record here; data/fan-mech-facts.ts keeps the figures of the 'Mechs.
for (const line of app.FAN_MECH_FACTS.split("\n")) {
  const [id, tech, year, level] = line.split(",");
  if (id in lists.mech.fan) continue;
  lists.mech.fan[id] = [year === "" || year === undefined ? null : Number(year), tech ?? "", level === "" || level === undefined ? -1 : Number(level), -1];
}

const write = (id, title, data) => writeFileSync(join(root, "digests", `${id}.json`), `${JSON.stringify({ format: 1, id, title, data })}\n`);
rmSync(join(root, "digests/official"), { recursive: true, force: true });
mkdirSync(join(root, "digests/official"));
for (const [type, pages] of Object.entries(shards)) pages.forEach((data, at) => write(`official/${type}-${String(at + 1)}`, `Official units, ${type}, part ${String(at + 1)} of ${String(pages.length)}`, data));
for (const [type, data] of Object.entries(lists)) {
  data.official.sort((a, b) => order(a[0], b[0]));
  write(`list/ready-made-${type}`, `Ready-made units: ${type}`, data);
}
rmSync(folder, { recursive: true });
console.log(JSON.stringify({ onMordel: report.onMordel, hosted: report.hosted, fromBook: report.fromBook, noFacts: report.noFacts, unread: report.unread.length, unmatchedItems: report.unmatchedItems.length, fan: Object.fromEntries(Object.entries(lists).map(([type, { fan }]) => [type, Object.keys(fan).length])), fanWithout: without.length, missingBooks: [...missingBooks] }, null, 1));
if (reportTo !== undefined) writeFileSync(reportTo, `${JSON.stringify({ ...report, without }, null, 1)}\n`);
