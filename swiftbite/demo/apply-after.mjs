// Amelia's prepared change set: tip-at-checkout  →  tip-after-delivery.
// Copies demo/after/* over src/*. Vite hot-reloads instantly.

import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { existsSync, mkdirSync, copyFileSync } from "node:fs";
import { SWAP_FILES, AFTER_ONLY_FILES, TRACEABILITY_FILE } from "./files.mjs";
import { openFigmaPage } from "./figma.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const srcDir = join(here, "..", "src");
const afterDir = join(here, "after");
const repoRoot = join(here, "..", "..");
const traceabilityDest = join(repoRoot, TRACEABILITY_FILE);
const traceabilitySrc = join(afterDir, TRACEABILITY_FILE);

const all = [...SWAP_FILES, ...AFTER_ONLY_FILES];
let n = 0;
for (const rel of all) {
  const from = join(afterDir, rel);
  const to = join(srcDir, rel);
  if (!existsSync(from)) {
    console.warn("[apply-after] missing after file:", rel);
    continue;
  }
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log("  changed:", rel);
  n++;
}

if (existsSync(traceabilitySrc)) {
  copyFileSync(traceabilitySrc, traceabilityDest);
  console.log("  changed:", TRACEABILITY_FILE, "(traceability visualizer)");
  n++;
} else {
  console.warn("[apply-after] missing:", TRACEABILITY_FILE);
}

console.log(`\n[apply-after] applied ${n} files — tip is now AFTER delivery.`);
console.log("[apply-after] refresh swiftbite-traceability.html in browser + watch app hot-reload.");
openFigmaPage("reviewMrd1");
console.log("[apply-after] revert: npm run demo:before");
