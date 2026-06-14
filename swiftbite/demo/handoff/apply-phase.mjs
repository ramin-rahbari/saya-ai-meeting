// Apply one phase of the handoff demo (see demo/handoff/manifest.json).
// Usage: node demo/handoff/apply-phase.mjs <phaseId>
//    or: npm run demo:handoff -- 6

import { readFileSync, existsSync, mkdirSync, copyFileSync, unlinkSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { execSync } from "node:child_process";
import {
  SWAP_FILES,
  AFTER_ONLY_FILES,
  TRACEABILITY_FILE,
} from "../files.mjs";
import { openFigmaPage } from "../figma.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const demoDir = join(here, "..");
const swiftbiteDir = join(demoDir, "..");
const repoRoot = join(swiftbiteDir, "..");
const srcDir = join(swiftbiteDir, "src");
const afterDir = join(demoDir, "after");

const phaseId = Number(process.argv[2]);
if (!Number.isInteger(phaseId) || phaseId < 0 || phaseId > 8) {
  console.error("Usage: node demo/handoff/apply-phase.mjs <0-8>");
  process.exit(1);
}

const manifest = JSON.parse(
  readFileSync(join(here, "manifest.json"), "utf8")
);
const phase = manifest.phases.find((p) => p.id === phaseId);
if (!phase) {
  console.error("[handoff] unknown phase:", phaseId);
  process.exit(1);
}

function copyPair({ from, to }) {
  const src = join(swiftbiteDir, from);
  const dest = join(repoRoot, to);
  if (!existsSync(src)) {
    console.warn("[handoff] missing:", src);
    return;
  }
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
  console.log("  copied:", to);
}

console.log(`\n[handoff] Phase ${phase.id}: ${phase.name}`);
console.log(`          ${phase.summary}`);
if (phase.agent) console.log(`          Agent: ${phase.agent}`);
if (phase.humanGate) console.log(`          Gate: ${phase.humanGate}`);
if (phase.handoffTo) console.log(`          Next: ${phase.handoffTo}`);
console.log("");

if (phase.id === 0 || phase.script === "demo:before") {
  execSync("node demo/apply-before.mjs", { cwd: swiftbiteDir, stdio: "inherit" });
  process.exit(0);
}

if (phase.copies?.length) {
  for (const pair of phase.copies) copyPair(pair);
}

if (phase.copiesFromAfter) {
  const all = [...SWAP_FILES, ...AFTER_ONLY_FILES];
  for (const rel of all) {
    const from = join(afterDir, rel);
    const to = join(srcDir, rel);
    if (!existsSync(from)) {
      console.warn("[handoff] missing after:", rel);
      continue;
    }
    mkdirSync(dirname(to), { recursive: true });
    copyFileSync(from, to);
    console.log("  changed:", rel);
  }
  if (!phase.excludeTraceability) {
    const trSrc = join(afterDir, TRACEABILITY_FILE);
    const trDest = join(repoRoot, TRACEABILITY_FILE);
    if (existsSync(trSrc)) {
      copyFileSync(trSrc, trDest);
      console.log("  changed:", TRACEABILITY_FILE);
    }
  }
}

if (phase.id === 4) {
  console.log("  (no files) Winston confirms ARCH-1..5 already support split charge.");
  console.log("  See specs/planning-artifacts/swiftbite-architecture.md — unchanged.");
}

if (phase.run) {
  execSync(phase.run, {
    cwd: join(repoRoot, phase.cwd ?? "."),
    stdio: "inherit",
  });
}

if (phase.figma === "after") openFigmaPage("after");
if (phase.figma === "before") openFigmaPage("before");

if (phase.id === 8) {
  console.log("\n[handoff] Ready to commit. Example:");
  console.log("  git add -A && git commit -m \"feat(swiftbite): tip after delivery (MRD-1)\"");
  console.log("  git push");
}

console.log(`\n[handoff] Phase ${phase.id} applied.`);
if (phase.handoffTo) {
  console.log(`[handoff] STOP — get Ramin approval, then invoke ${phase.handoffTo}.`);
}
