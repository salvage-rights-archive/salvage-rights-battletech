// The unit test files, found the way vitest.config.mts includes them: `packages/<name>/{src,vite}/**` and `tests/**`,
// `*.test.ts` and `*.test.tsx`, without `tests/live`. Used by the Vitest config and by scripts/check-quick.mjs.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/** Every TypeScript file there as a path from the repository root with forward slashes, sorted. */
function codeFiles(root) {
  const folders = ["tests", ...readdirSync(join(root, "packages")).flatMap((name) => ["src", "vite"].map((sub) => `packages/${name}/${sub}`))];
  const found = [];
  for (const folder of folders) {
    if (!existsSync(join(root, folder))) continue;
    for (const entry of readdirSync(join(root, folder), { recursive: true })) {
      const file = `${folder}/${String(entry)}`.replaceAll("\\", "/");
      if (/\.tsx?$/.test(file) && !file.startsWith("tests/live/")) found.push(file);
    }
  }
  return found.sort();
}

const TEST = /\.test\.tsx?$/;

/** Every unit test file. */
export const testFiles = (root = process.cwd()) => codeFiles(root).filter((file) => TEST.test(file));

/** The test files whose text matches, as paths from the repository root. */
export function testFilesMatching(pattern, root = process.cwd()) {
  return testFiles(root).filter((file) => pattern.test(readFileSync(join(root, file), "utf8")));
}

/** The files that are not tests whose text matches. */
export function sourceFilesMatching(pattern, root = process.cwd()) {
  return codeFiles(root).filter((file) => !TEST.test(file) && pattern.test(readFileSync(join(root, file), "utf8")));
}

/** A file that names one of the functions that load a Dig Digest, to call it or to hand it to a rule. Not setDigestSource: the test setup calls that for every test. */
export const DIGEST_LOADER = /\b(?:loadDigest|useDigest|readDigest)\b/;
/** The two files that only define those and pass them on. Nearly every page imports them, most without loading a digest. */
export const DIGEST_DEFINERS = ["packages/shared/src/digests.ts", "packages/shared/src/index.ts"];

/** Test files that import node:fs: they read the repository's own files, which no import graph can follow. */
export const DISK_READER = /from\s+["'](?:node:)?fs(?:\/promises)?["']/;

/**
 * Test files that replace a module (`vi.mock`, `vi.doMock`). A worker that keeps its modules between files (isolate: false)
 * has the real module cached from an earlier file, so a mock that file asks for is not applied to what it imports; such a
 * file needs a worker of its own.
 */
export const MOCKS_A_MODULE = /\bvi\.(?:mock|doMock)\(/;
