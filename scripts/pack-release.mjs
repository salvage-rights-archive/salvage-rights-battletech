// Builds the app for both of the sites that publish it and packs each build, for a release that Salvage Rights places on its site.
//
//   node scripts/pack-release.mjs      (npm run release:pack)
//
// It writes dist/release/battletech-<version>-<site>.tar.gz and prints the line that goes in the main app's site.config.json. The version is the one
// in packages/family-battletech/package.json: raise it first, because a version is packed once and never changed.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const { version } = JSON.parse(readFileSync(join(root, "packages/family-battletech/package.json"), "utf8"));
const { basePath } = JSON.parse(readFileSync(join(root, "site.config.json"), "utf8"));
const out = join(root, "dist/release");
mkdirSync(out, { recursive: true });

function run(command, args, env = {}) {
  const { status } = spawnSync(command, args, { cwd: root, stdio: "inherit", env: { ...process.env, ...env } });
  if (status !== 0) process.exit(status ?? 1);
}

const sha256 = {};
for (const [site, base] of [["root", "/"], ["pages", basePath]]) {
  run(process.execPath, ["node_modules/vite/bin/vite.js", "build", "packages/host", "--mode", "free", "--logLevel", "warn"], { SITE_BASE: base });
  const file = join(out, `battletech-${version}-${site}.tar.gz`);
  run("tar", ["-czf", file, "-C", join(root, "dist/free/battletech"), "."]);
  sha256[site] = createHash("sha256").update(readFileSync(file)).digest("hex");
}
console.log(`Packed in ${out}. For site.config.json in salvage-rights:\n`);
console.log(JSON.stringify({ id: "battletech", version, from: "games/battletech", wasBuiltIn: true, release: { repository: "salvage-rights-archive/salvage-rights-battletech", sha256 } }, null, 2));
