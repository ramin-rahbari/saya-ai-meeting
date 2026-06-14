---
name: swiftbite-handoff-demo
description: Staged MRD-1 change demo with human and agent handoffs — Ramin → John → Sally → Winston → Bob (stories) → Amelia → Sarah (QA) → ship. Use for stakeholder demos showing BMAD agent-in-the-loop workflow. Replaces one-shot demo:after for narrative demos.
---

# SwiftBite Handoff Demo (MRD-1 — tip after delivery)

**Not** `npm run demo:after` (one-shot). Use **phased handoffs** so each persona works, stops for Ramin, and passes a `## Handoff` block to the next agent.

Load `swiftbite/demo/handoff/manifest.json` for phase numbers and scripts.

## Cast

| Role | Agent | Invoke |
|------|-------|--------|
| **Ramin** | Stakeholder (you) | Approves at each gate |
| **John** | PM | `bmad-agent-pm` — menu **MR1** |
| **Sally** | UX | `bmad-agent-ux-designer` — **HD-W** → **HD-F** → **HD-M** (merge) |
| **Winston** | Architect | `bmad-agent-architect` — menu **HD** |
| **Bob** | Stories (John) | `bmad-agent-pm` — menu **CE** or alias "Bob, create stories" |
| **Amelia** | Dev | `bmad-agent-dev` — menu **HD** |
| **Sarah** | QA | skill `swiftbite-qa-sarah` |

## Phases (human gate after each)

| Phase | Who | Does | Human gate | Script |
|-------|-----|------|------------|--------|
| 0 | — | Baseline | — | `npm run demo:before` |
| 1 | John | Draft MRD-1 + PRD-1.x change | Ramin approves docs | `npm run demo:handoff -- 1` |
| 2 | Sally | Exploration wireframes in Figma | Ramin picks layout | *(Exploration page — no script)* |
| 3 | Sally | Review: MRD-1 + spec §2b | Ramin approves Review | `npm run demo:handoff -- 3` |
| 3b | Sally | **HD-M** merge Review → Production | Ramin confirms merge | *(Figma + spec — see swiftbite-figma-pages)* |
| 4 | Winston | Arch review — **no change** this scenario | Ramin ack | `npm run demo:handoff -- 4` |
| 5 | Bob/John | Update epics & stories | Ramin ack | `npm run demo:handoff -- 5` |
| 6 | Amelia | Implement code (app changes) | Ramin watches localhost | `npm run demo:handoff -- 6` |
| 7 | Sarah | QA pass | Ramin ack | `npm run demo:handoff -- 7` |
| 8 | Ship | Traceability + Production Figma + git | Ramin commits | `npm run demo:handoff -- 8` |

## Handoff block format (every agent emits before next)

```markdown
## Handoff to [Next Agent]

**From:** [Name] · **Phase:** [n] · **Approved by:** Ramin [date/time if known]

### What changed
- [bullets]

### Artifacts touched
- [paths]

### Next agent instructions
- [specific tasks]

### Out of scope for next agent
- [what they must NOT do]
```

**STOP** after emitting handoff. Do not invoke the next agent. Tell Ramin:

> "Handoff ready. Approve, then start a **new chat** (or clear invoke) as [Next Agent] and paste this handoff block."

## Agent rules (strict)

| Agent | May edit | Must NOT | Must STOP for |
|-------|----------|----------|---------------|
| John | `specs/.../swiftbite-mrd.md`, `swiftbite-prd.md` | UX, Figma, code, stories (phase 1) | Ramin before Sally |
| Sally (HD-W) | Figma **Exploration** page only | `src/`, Review, Production (phase 2) | Ramin before HD-F |
| Sally (HD-F) | `swiftbite-ux-spec.md` §2b, **Review** page, `figma-config.json` | `src/`, Production | Ramin before HD-M |
| Sally (HD-M) | **Production** page, spec § promote, `surfaces[]` | `src/` | Ramin before Winston |
| Winston | `swiftbite-architecture.md` only if change needed | Code, stories | Ramin — this demo: **no file edits**, handoff only |
| Bob/John CE | `swiftbite-epics-stories.md` | Code | Ramin before Amelia |
| Amelia | `swiftbite/src/**` | MRD/PRD/UX unless bug | Ramin before Sarah |
| Sarah | tests, QA report | Product docs | Ramin before ship |

## Ramin approval phrases

- `"Approved — hand to Sally"` / `"Approved — hand to Winston"` / etc.
- Or run `npm run demo:handoff -- N` after verbal approval to apply prepared artifacts for rehearsals

## Rehearsal vs live

- **Rehearsal:** John edits live OR `demo:handoff -- N` applies `demo/handoff/after-docs/` snapshots; agents narrate.
- **Live:** Agents edit files in chat; Ramin approves; optional script per phase to save time on stage.

## Full reset

```powershell
npm run demo:before
```
