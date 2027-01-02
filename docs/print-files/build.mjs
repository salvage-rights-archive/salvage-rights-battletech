// After print files were added to the repository salvage-rights-print-files: `node docs/print-files/build.mjs [its folder]`.
// Writes its LIST.md (every unit, its designer and its files) and the sizes the app keeps, and stops when a model in the app has no file there.
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createServer } from "vite";

const ROOT = resolve(import.meta.dirname, "../..");
const REPOSITORY = resolve(process.argv[2] ?? join(ROOT, "../salvage-rights-print-files"));
const SIZES = join(ROOT, "packages/family-battletech/src/artwork/print-sizes.ts");

// Units whose model the app no longer offers (the same list as for the drawings), unless they have a new one; their files stay for older copies of the app.
const offered = new Set([...readFileSync(join(ROOT, "packages/family-battletech/src/artwork/looks-list.ts"), "utf8").matchAll(/^ {2}\{"id": "([^"]+)"/gm)].map(([, id]) => id));
const withdrawn = new Set(JSON.parse(readFileSync(join(ROOT, "docs/line-art/withdrawn.json"), "utf8")).filter((id) => !offered.has(id)));
const names = readdirSync(join(REPOSITORY, "stl")).filter((name) => name.endsWith(".zip") && !withdrawn.has(name.replace(/-(mini|display|battlemech)\.zip$/, ""))).sort();
const sizes = Object.fromEntries(names.map((name) => [name, statSync(join(REPOSITORY, "stl", name)).size]));
writeFileSync(SIZES, `// Written by docs/print-files/build.mjs: the size of each print file, in bytes.\nexport const PRINT_SIZES: Readonly<Record<string, number>> = ${JSON.stringify(sizes, null, 2)};\n`);

const server = await createServer({ mode: "dev", configFile: join(ROOT, "packages/host/vite.config.mts"), root: join(ROOT, "packages/host"), appType: "custom", logLevel: "error", server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const load = (file) => server.ssrLoadModule(join(ROOT, "packages/family-battletech/src/ui/fan-tro", file));
  const { PRINT_ROWS } = await load("print-files.ts");
  const { measure, printFile, sizeName } = await load("unit-drawings.ts");
  const missing = [];
  const cell = (text) => text.replaceAll("|", "\\|");
  const kinds = [...new Set(PRINT_ROWS.map((row) => row.values.kind[0]))];
  const lines = ["# Every unit", "", "Click a file, then its download button. The app's list has a search: [3D print files](https://salvage-rights-archive.github.io/salvage-rights/battletech/fan-tros/print).", ""];
  for (const kind of kinds) {
    lines.push(`## ${kind}`, "", "| Unit | Credit | Files |", "| --- | --- | --- |");
    for (const row of PRINT_ROWS.filter(({ values }) => values.kind[0] === kind)) {
      const files = ["mini", "display"].filter((size) => row.heights[size] !== undefined).map((size) => {
        const { name } = printFile(row.file, size, row.parts);
        if (!sizes[name]) missing.push(name);
        return `[${sizeName(size, row.parts, row.stands)}, ${measure(row.heights[size], size, row.parts, row.kit, row.stands)}](stl/${name})`;
      });
      lines.push(`| ${cell(row.name)} | ${cell(row.credit.replaceAll("..", "."))} | ${files.join("<br>")} |`);
    }
    lines.push("");
  }
  writeFileSync(join(REPOSITORY, "LIST.md"), `${lines.join("\n").trimEnd()}\n`);
  for (const name of missing) console.error(`missing: ${name}`);
  console.log(`${String(names.length)} files, ${String(PRINT_ROWS.length)} models, ${String(missing.length)} missing`);
  process.exitCode = missing.length === 0 ? 0 : 1;
} finally {
  await server.close();
}
