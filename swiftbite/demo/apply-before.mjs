// Revert Amelia's change set: tip-after-delivery  →  tip-at-checkout.
// Restores demo/before/* into src/* and removes after-only files.

import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { existsSync, mkdirSync, copyFileSync, rmSync } from "node:fs";
import { SWAP_FILES, AFTER_ONLY_FILES, TRACEABILITY_FILE } from "./files.mjs";
import { openFigmaPage } from "./figma.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const srcDir = join(here, "..", "src");
const beforeDir = join(here, "before");
const repoRoot = join(here, "..", "..");
const traceabilityDest = join(repoRoot, TRACEABILITY_FILE);
const traceabilitySrc = join(beforeDir, TRACEABILITY_FILE);

if (!existsSync(beforeDir)) {
  console.error("[apply-before] no before snapshot. Run: npm run demo:snapshot");
  process.exit(1);
}

let n = 0;
for (const rel of SWAP_FILES) {
  const from = join(beforeDir, rel);
  const to = join(srcDir, rel);
  if (!existsSync(from)) {
    console.warn("[apply-before] missing before file:", rel);
    continue;
  }
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log("  restored:", rel);
  n++;
}

for (const rel of AFTER_ONLY_FILES) {
  const target = join(srcDir, rel);
  if (existsSync(target)) {
    rmSync(target);
    console.log("  removed:", rel);
  }
}

if (existsSync(traceabilitySrc)) {
  copyFileSync(traceabilitySrc, traceabilityDest);
  console.log("  restored:", TRACEABILITY_FILE, "(traceability visualizer)");
  n++;
} else {
  console.warn("[apply-before] missing:", TRACEABILITY_FILE, "— run npm run demo:snapshot");
}

console.log(`\n[apply-before] reverted ${n} files — tip is back AT checkout.`);
console.log("[apply-before] refresh swiftbite-traceability.html in browser + watch app hot-reload.");
openFigmaPage("production");
