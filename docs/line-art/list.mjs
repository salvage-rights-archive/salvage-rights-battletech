// After drawings were added to the repository salvage-rights-line-art: `node docs/line-art/list.mjs [its folder]`.
// Writes its LIST.md (every drawing, what it shows, whose design it is) and stops when a drawing lacks an entry in the app, or its small copy differs.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { createServer } from "vite";

const ROOT = resolve(import.meta.dirname, "../..");
const REPOSITORY = resolve(process.argv[2] ?? join(ROOT, "../salvage-rights-line-art"));
const ART = join(ROOT, "packages/family-battletech/src/artwork");

const server = await createServer({ mode: "dev", configFile: join(ROOT, "packages/host/vite.config.mts"), root: join(ROOT, "packages/host"), appType: "custom", logLevel: "error", server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const { BATTLETECH_IMAGES } = await server.ssrLoadModule(join(ART, "images.ts"));
  const drawings = new Map(BATTLETECH_IMAGES.filter(({ file }) => file.endsWith(".webp")).map((image) => [basename(image.file, ".webp"), image]));
  // Drawings the app no longer shows; their files stay, because older copies of the app still read them.
  const withdrawn = new Set(JSON.parse(readFileSync(join(import.meta.dirname, "withdrawn.json"), "utf8")));
  const names = readdirSync(join(REPOSITORY, "full")).map((name) => basename(name, ".png")).filter((name) => drawings.has(name) || !withdrawn.has(name));
  const wrong = [
    ...names.filter((name) => !drawings.has(name)).map((name) => `${name}: not in the app's list`),
    ...[...drawings.keys()].filter((name) => !names.includes(name)).map((name) => `${name}: no full-size drawing`),
    ...names.filter((name) => drawings.has(name) && !readFileSync(join(REPOSITORY, "thumb", `${name}.webp`)).equals(readFileSync(join(ART, drawings.get(name).file)))).map((name) => `${name}: the small copies differ`),
  ];
  const cell = (text) => text.replaceAll("|", "\\|").replaceAll("\n", " ");
  const rows = [...drawings].sort(([, a], [, b]) => a.title.localeCompare(b.title, "en"));
  writeFileSync(join(REPOSITORY, "LIST.md"), `${["# Every drawing", "", "| Drawing | Whose design, and how we drew it | Files |", "| --- | --- | --- |", ...rows.map(([name, { title, note }]) => `| ${cell(title.replace(/ drawing$/, ""))} | ${cell(note ?? "").replaceAll("..", ".")} | [Full](full/${name}.png), [small](thumb/${name}.webp) |`)].join("\n")}\n`);
  for (const line of wrong) console.error(line);
  console.log(`${String(names.length)} drawings, ${String(wrong.length)} wrong`);
  process.exitCode = wrong.length === 0 ? 0 : 1;
} finally {
  await server.close();
}
