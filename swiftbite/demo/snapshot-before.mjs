// One-time setup: snapshot the current ("before") src files into demo/before/
// so the revert script has something to restore. Safe to re-run; it will refuse
// to overwrite an existing snapshot unless --force is passed.

import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { existsSync, mkdirSync, copyFileSync, readdirSync } from "node:fs";
import { SWAP_FILES, TRACEABILITY_FILE } from "./files.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const srcDir = join(here, "..", "src");
const beforeDir = join(here, "before");
const repoRoot = join(here, "..", "..");
const traceabilitySrc = join(repoRoot, TRACEABILITY_FILE);
const traceabilityDest = join(beforeDir, TRACEABILITY_FILE);
const force = process.argv.includes("--force");

if (existsSync(beforeDir) && readdirSync(beforeDir).length && !force) {
  console.log("[snapshot] demo/before already exists. Use --force to overwrite.");
  process.exit(0);
}

for (const rel of SWAP_FILES) {
  const from = join(srcDir, rel);
  const to = join(beforeDir, rel);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log("[snapshot] saved", rel);
}

if (existsSync(traceabilitySrc)) {
  mkdirSync(beforeDir, { recursive: true });
  copyFileSync(traceabilitySrc, traceabilityDest);
  console.log("[snapshot] saved", TRACEABILITY_FILE);
}

console.log("[snapshot] before-state captured in demo/before/");
