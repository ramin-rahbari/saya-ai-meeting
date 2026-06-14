---
name: swiftbite-figma-pages
description: SwiftBite Figma page model — Production (customer truth), Review (per-story approval), Exploration (options), merge after Ramin approves. Sally maintains pages and figma-config.json. Use for HD-W, HD-F, HD-M, VC, and any Figma structure work.
---

# SwiftBite Figma Page Model

Load `swiftbite/demo/figma-config.json` — canonical manifest for page roles, surfaces, and merge packages.

## Page roles

| Role | Figma page | Who edits | Ships to customer? |
|------|------------|-----------|-------------------|
| **Production** | `pages.production` | Sally on **HD-M** only | **Yes** — dev/QA truth |
| **Review** | `pages.review*` per story | Sally on **HD-F** | No — until merged |
| **Exploration** | `pages.exploration*` | Sally on **HD-W** / **VC** | No |
| **Archive** | `pages.archive*` | Sally on **HD-M** | No — history only |
| **Diagrams** | `pages.diagrams*` | Sally / demo | No |

## Story lifecycle

```
1. Exploration (optional)     →  HD-W or VC — options only
2. Review page for story      →  HD-F — delta frames + spec § proposal
3. Ramin approves Review      →  human gate
4. Merge to Production        →  HD-M — promote frames + spec + surfaces[]
5. Amelia implements          →  matches Production
6. Sally re-capture           →  Production pixelCaptures from localhost
7. Freeze Review page         →  mark status merged; optional move to Archive
```

## HD-F — Build Review package

1. Read `mergePackages` or create new `pages.review{StoryId}` entry in config.
2. On Figma: create/rename page `Review: [STORY] — [title]`.
3. Add **only affected frames** (not full app duplicate unless needed for context).
4. Include before/after context on the Review page when helpful (side-by-side).
5. Update **spec** with proposed section (e.g. `§2b` — not Production until merge).
6. Update `surfaces[]` with `status: "review"`, `storyId`, `pageType: "review"`.
7. **STOP** — Ramin approves Review page + spec proposal.

## HD-M — Merge to Production

**Requires:** Ramin explicit approval of Review package.

1. **Figma**
   - Duplicate current Production frames → `Archive: [release]` page (create if missing).
   - Copy/promote approved Review frames into **Production** page (replace affected screens).
   - Re-capture from `localhost` if Amelia already shipped; else use Review frames as target.
2. **Spec**
   - Promote proposed § (e.g. `§2b` → `§2`).
   - Move superseded Production § to `<details>` archive or `§2-archive`.
   - Bump version; set Status to Approved (merged).
3. **figma-config.json**
   - Update `surfaces[]` where `status: "production"` — new `nodeId`, `page: "production"`.
   - Set Review page `status: "merged"` (or remove from active surfaces).
   - Update `pixelCaptures.production*` keys.
   - Follow `mergePackages.{id}` checklist if defined.
4. **STOP** — emit handoff to next agent (Winston, Amelia, etc.).

## VC — Visual-only (small Review)

1. Options on **Exploration** page (e.g. `explorationVc`).
2. Ramin picks A/B/C.
3. Either:
   - **Small change:** HD-M directly to Production (tokens in spec §4), or
   - **Larger layout:** HD-F Review page → HD-M.

## Rules

| Rule | Detail |
|------|--------|
| One Production truth | Amelia and Sarah compare **Production** only |
| Review is temporary | Name `Review: US-101 — …` or `Review: MRD-1 — …` |
| No src/ in Sally phases | Code follows Production after merge + Amelia |
| Rename in Figma | `renameInFigma: true` entries in config — Sally renames legacy BEFORE/AFTER pages |

## Figma rename checklist (completed 2026-06-14)

| Legacy name | Current name |
|-------------|--------------|
| `BEFORE — Tip at Checkout` | **Production** |
| `AFTER — Tip After Delivery` | **Review: MRD-1 — Tip After Delivery** |
| `VC — Data-Red Options` | **Exploration: VC — Data-Red Options** |
| `MRD-1 Fan-out` | **Diagrams: MRD-1 Fan-out** |
| *(created)* | **Archive: Pre-MRD-1 (tip at checkout)** |

## Handoff block (after HD-M)

```markdown
## Handoff to [Next Agent]

**From:** Sally · **Phase:** merge (HD-M) · **Approved by:** Ramin

### Production updated
- Figma Production page: [link]
- Spec §2 (active): [summary]

### Archived
- [Archive page link]

### surfaces[] promoted
- UX-TIP → [nodeId]
- UX-SUMMARY → [nodeId]

### Next agent
- [Winston / Amelia / Sarah instructions]
```
