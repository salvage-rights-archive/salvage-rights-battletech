// Writes the list of fan topics on the official BattleTech forums from data/forum-topics.tsv: number, title, who started it, what it is and its archived copy.
// Nothing is read from the forums themselves: their terms forbid crawling and scraping. A topic is in the table only when a web archive has a copy, which its row
// names, or in data/forum-read-by-hand.tsv, which has those the owner opened and read there in a browser, with the day, or in data/forum-from-index.tsv: topics that Daryk's index (topic
// 66244) names, which the owner read there by hand on 29 December 2026 and gave us. Those have no copy and no day in the list. Their starter is Daryk where the index has the topic as its own, else whom it names, else unknown. We keep no text of a post. A topic whose number is not known opens its archived copy.
//   - digests/list/makers-battletech-forum.json: each person's topics, as [title, kind, the topic, its archived copy], or [title, kind, the topic, null, the day it was read by hand]; "*" has those whose copy does not say who started them;
//   - digests/lead/battletech-forum.json: the titles, without the stories and books;
//   - the forum's part of packages/family-battletech/src/data/shared-site-people.ts, the light index of names and counts.
// Run it after build-makers.mjs, which writes an older forum list. After it: `node check.mjs --write` in digests/, and the counts it prints go in archaeology-leads.ts.
//
//   node docs/archive-org-archaeology/build-forum.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "../..");
const people = join(root, "packages/family-battletech/src/data/shared-site-people.ts");
const KINDS = ["Units", "Equipment", "Rules", "Scenarios", "Campaigns", "Factions", "Maps", "RPG", "Tools", "Fiction", "Books"];
const NOBODY = "*";
const COPY = /^https:\/\/(web\.archive\.org\/web\/\d{14}|data\.commoncrawl\.org)\//;
const plain = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "") || text;
const order = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const makers = new Map();
const titles = Object.fromEntries(KINDS.map((kind) => [kind, []]));
const table = (file) => readFileSync(join(import.meta.dirname, "data", file), "utf8").trimEnd().split("\n").slice(1);
const archived = table("forum-topics.tsv");
const numbers = new Set(archived.map((line) => line.split("\t")[0]));
// A topic that has an archived copy keeps that, also if it was read by hand.
const known = new Set([...numbers, ...table("forum-read-by-hand.tsv").map((line) => line.split("\t")[0])]);
const indexed = table("forum-from-index.tsv").filter((line) => !known.has(line.split("\t")[0])).map((line) => `${line}\tindex`);
for (const line of [...archived, ...table("forum-read-by-hand.tsv").filter((one) => !numbers.has(one.split("\t")[0])), ...indexed]) {
  const [topic, title, by, kind, copy] = line.split("\t");
  const isRead = /^20\d\d-\d\d-\d\d$/.test(copy ?? "") && topic !== "";
  const isIndexed = copy === "index";
  if (!KINDS.includes(kind) || !(isRead || isIndexed || COPY.test(copy ?? "")) || !(isIndexed ? /^\d+(\.msg\d+)?$/ : /^\d*$/).test(topic)) throw new Error(`forum topics: ${line}`);
  const name = by || NOBODY;
  const one = makers.get(plain(name)) ?? { name, works: [] };
  const [, thread, post] = /^(\d+)\.(msg\d+)$/.exec(topic) ?? [];
  if (isIndexed) one.works.push([title, kind, `https://www.battletech.com/forums/index.php/topic,${post === undefined ? `${topic}.0.html` : `${thread}.${post}.html#${post}`}`]);
  else one.works.push([title, kind, topic === "" ? copy : `https://www.battletech.com/forums/index.php/topic,${topic}.0.html`, ...(isRead ? [null, copy] : [copy])]);
  makers.set(plain(name), one);
  titles[kind].push(title);
}
const rows = [...makers.values()].sort((a, b) => order(a.name, b.name));
for (const one of rows) one.works.sort((a, b) => order(a[0], b[0]));
const write = (file, digest) => writeFileSync(join(root, "digests", file), `${JSON.stringify(digest)}\n`);
write("list/makers-battletech-forum.json", { format: 1, id: "list/makers-battletech-forum", title: "Designs by designer: battletech_forum", data: Object.fromEntries(rows.map((one) => [one.name, one.works])) });
const works = KINDS.filter((kind) => kind !== "Fiction" && kind !== "Books" && titles[kind].length > 0);
write("lead/battletech-forum.json", { format: 1, id: "lead/battletech-forum", title: "BattleTech official forum: fan boards", data: Object.fromEntries(works.map((kind) => [kind, titles[kind]])) });

const kinds = KINDS.filter((kind) => titles[kind].length > 0);
const named = rows.filter((one) => one.name !== NOBODY);
const part = `  "battletech_forum": {\n    parts: 1,\n    kinds: ${JSON.stringify(kinds)},\n    people: [\n${named.map((one) => `      ${JSON.stringify([one.name, ...kinds.map((kind) => one.works.filter((work) => work[1] === kind).length)])},`).join("\n")}\n    ],\n  },`;
const source = readFileSync(people, "utf8");
const next = source.replace(/ {2}"battletech_forum": \{\n[\s\S]*?\n {2}\},/, () => part);
if (next === source && !source.includes(part)) throw new Error("shared-site-people.ts has no part for the forum");
writeFileSync(people, next);
console.log(named.length, "people", rows.reduce((sum, one) => sum + one.works.length, 0), "topics");
console.log(`counts: { ${works.map((kind) => `${kind}: ${String(titles[kind].length)}`).join(", ")} }`);
