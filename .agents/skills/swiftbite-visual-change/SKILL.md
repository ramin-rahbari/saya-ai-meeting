---
name: swiftbite-visual-change
description: SwiftBite UX visual-change protocol with human approval before code. Use when Sally handles color, layout, or brand tweaks; when user wants spec + Figma before dev; or when handing off approved UX to Amelia.
---

# SwiftBite Visual Change Protocol

Canonical flow for **visual-only** changes (color, spacing, typography, layout). Product-rule changes (tip timing, new flows) go to John/PRD first — not this skill.

## Roles

| Role | May edit | Must not edit |
|------|----------|---------------|
| **Sally (UX)** | `specs/planning-artifacts/swiftbite-ux-spec.md`, Figma, `swiftbite/demo/figma-config.json` | `swiftbite/src/**` |
| **Ramin (stakeholder)** | Approves mockup | — |
| **Amelia (dev)** | `swiftbite/src/**` after approved handoff | Figma, UX spec (unless fixing drift noted in handoff) |

## Sally workflow (mandatory order)

1. **Classify** — visual-only vs product-rule. If product-rule → stop; tell user to invoke John (`bmad-agent-pm`).
2. **Read** — `swiftbite-ux-spec.md`, `figma-config.json`, skill `swiftbite-figma-pages`.
3. **Propose** — 2–3 options with token names and hex values (e.g. rose/coral palette).
4. **Update spec** — add or edit § Brand / Color; bump version; keep `UX-*` IDs unchanged unless behavior changes.
5. **Update Figma** — **Exploration** page for options (never Production directly). On approval, **HD-M** merges to Production.
6. **STOP** — present summary table + Figma links. Ask Ramin: *"Which option — A, B, or C?"* Do not proceed without explicit approval.
7. **Handoff** — on approval, output an `## Amelia handoff` block (template below). Tell user to invoke Amelia with *"implement the UX handoff"*.

## Amelia handoff template

Sally must emit this block after approval:

```markdown
## Amelia handoff

**Approved by:** Ramin
**Change type:** visual-only
**Option chosen:** [A/B/C name]

### Spec
- File: specs/planning-artifacts/swiftbite-ux-spec.md
- Section: [e.g. § Brand / Color]

### Tokens (implement in swiftbite/src/index.css)
| Token | Value | Notes |
|-------|-------|-------|
| --accent | #... | replaces --indigo usage |

### Files to touch
- swiftbite/src/index.css (primary)
- [others only if needed]

### Acceptance criteria
- [ ] Flows unchanged (checkout, tip, confirm)
- [ ] Amber tip highlights preserved
- [ ] localhost:5180 matches approved option
- [ ] Sally re-captures **Production** Figma after merge (HD-M pass)
```

## Amelia workflow

1. Require `## Amelia handoff` in the current thread OR user paste of approved tokens.
2. If missing → refuse implementation; ask user to complete Sally's approval step.
3. Implement only files listed in handoff; minimal diff.
4. Do not update Figma in the same pass unless user asks Sally for re-capture.

## Sync after implementation

1. Amelia finishes CSS
2. User runs `npm run dev` and verifies
3. Sally (new session): **HD-M** or re-capture **Production** from `localhost:5180` per `figma-config.json` → `pixelCaptures.production*`
