import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { execSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const configPath = join(here, "figma-config.json");

export function loadFigmaConfig() {
  return JSON.parse(readFileSync(configPath, "utf8"));
}

/** Resolve page key through aliasOf chains (e.g. before → production). */
export function resolvePageKey(cfg, key) {
  const pages = cfg.pages ?? {};
  let current = key;
  const seen = new Set();
  while (pages[current]?.aliasOf) {
    if (seen.has(current)) break;
    seen.add(current);
    current = pages[current].aliasOf;
  }
  return current;
}

export function getPage(cfg, key) {
  const resolved = resolvePageKey(cfg, key);
  const page = cfg.pages?.[resolved];
  if (!page || page.aliasOf) return null;
  return { key: resolved, ...page };
}

/** Open Figma page in default browser. Accepts production, reviewMrd1, before, after, etc. */
export function openFigmaPage(state) {
  const cfg = loadFigmaConfig();
  const page = getPage(cfg, state);
  if (!page?.url) {
    console.warn(`[figma] no URL for state: ${state}`);
    return;
  }
  const typeLabel = page.type ? ` [${page.type}]` : "";
  console.log(`\n[figma] Open ${page.name}${typeLabel}:`);
  console.log(`       ${page.url}`);
  try {
    if (process.platform === "win32") {
      execSync(`start "" "${page.url}"`, { stdio: "ignore", shell: true });
    } else if (process.platform === "darwin") {
      execSync(`open "${page.url}"`, { stdio: "ignore" });
    } else {
      execSync(`xdg-open "${page.url}"`, { stdio: "ignore" });
    }
  } catch {
    console.log("[figma] could not auto-open browser — use URL above");
  }
}
