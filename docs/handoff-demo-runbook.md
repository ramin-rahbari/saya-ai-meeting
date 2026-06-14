# SwiftBite Handoff Demo — Staged Agent + Human-in-the-Loop

Use this runbook when the audience should see **each BMAD persona work, stop for Ramin, and hand off** — not the one-shot `npm run demo:after` flow.

For the fast 7-minute presentation, see [demo-runbook.md](./demo-runbook.md).

---

## Two demo modes

| Mode | Command | Story |
|------|---------|-------|
| **One-shot** (rehearsal / backup) | `npm run demo:after` | John narrates blast radius → Amelia applies everything |
| **Handoff** (stakeholder story) | New chat per agent + `npm run demo:handoff -- N` | Ramin → John → Sally → Winston → Bob → Amelia → Sarah → ship |

The handoff scripts apply **prepared snapshots** after Ramin approves verbally. Agents can also edit files live in chat; the script saves time on stage.

---

## Cast and how to invoke

| Phase | Persona | How to start in Cursor |
|-------|---------|------------------------|
| 0 | — | `cd swiftbite` → `npm run demo:before` |
| 1 | **John** (PM) | Talk to John → menu **MR1** — or paste: *"John, MRD-1: tip after delivery"* |
| 2 | **Sally** (exploration) | Talk to Sally → menu **HD-W** |
| 3 | **Sally** (Review package) | Talk to Sally → menu **HD-F** |
| 3b | **Sally** (merge) | Talk to Sally → menu **HD-M** — Review → **Production** |
| 4 | **Winston** (architect) | Talk to Winston → menu **HD** |
| 5 | **Bob** (stories) | Talk to John → menu **CE** — *"Bob, update stories for MRD-1"* |
| 6 | **Amelia** (dev) | Talk to Amelia → menu **HD** |
| 7 | **Sarah** (QA) | Invoke skill `swiftbite-qa-sarah` |
| 8 | **Ramin** (ship) | `npm run demo:handoff -- 8` → commit & push |

Skill reference: `.agents/skills/swiftbite-handoff-demo/SKILL.md`

---

## Pre-flight

```powershell
cd swiftbite
npm install
npm run demo:before
npm run dev
```

Open tabs: `http://localhost:5180/`, `swiftbite-traceability.html`, Figma **Production** page.

Figma page model: `.agents/skills/swiftbite-figma-pages/SKILL.md` · manifest: `swiftbite/demo/figma-config.json`

Confirm badge: **"Tipping: at checkout"** (amber).

---

## Staged beats (~15–20 min with gates)

### Phase 0 — Baseline

Ramin shows checkout with tip selector. No agent.

---

### Phase 1 — John (PM)

**Ramin says:**

> Customers should tip **after** delivery, based on service — not at checkout.

**John** drafts MRD-1 + PRD-1.x changes. John **STOPs** and asks Ramin to approve.

**Ramin:** *"Approved — hand to Sally."*

**Rehearsal apply:**

```powershell
npm run demo:handoff -- 1
```

John emits `## Handoff to Sally` with paths and scope.

> **New chat** as Sally. Paste the handoff block.

---

### Phase 2 — Sally (Exploration)

**Sally (HD-W)** works on the **Exploration** page — options only. No Review, Production, `src/`, or spec §2b.

**Ramin** picks a direction. *"Approved — build Review package."*

---

### Phase 3 — Sally (Review package)

**Sally (HD-F)** creates **Review: MRD-1** with affected frames only. Updates `swiftbite-ux-spec.md` **§2b (proposed)** and `figma-config.json` (`status: review`).

**Ramin** approves the **Review** package — not Production yet.

```powershell
npm run demo:handoff -- 3
```

Handoff to **Sally (HD-M)** or continue in Sally chat.

---

### Phase 3b — Sally (merge to Production)

**Sally (HD-M)** — after Ramin approves Review:

1. Archive pre-merge Production frames
2. Promote Review → **Production** in Figma
3. Promote spec §2b → §2
4. Update `surfaces[]` to `status: production`

**Ramin:** *"Approved — merge to Production. Hand to Winston."*

New chat as Winston.

---

### Phase 4 — Winston (architect)

**Winston (HD)** reviews ARCH-1..5. **This scenario: no architecture doc change** — split charge already modeled.

**Ramin** acknowledges.

```powershell
npm run demo:handoff -- 4
```

Handoff to **Bob**. New chat as John (CE).

---

### Phase 5 — Bob (stories)

**John / Bob (CE)** updates `swiftbite-epics-stories.md` for post-delivery tip.

**Ramin** approves story list.

```powershell
npm run demo:handoff -- 5
```

Handoff to **Amelia**.

---

### Phase 6 — Amelia (dev)

**Amelia (HD)** implements `swiftbite/src/` to match **Production** Figma (post-merge) or Review preview via `demo:after`.

**Ramin** watches localhost — checkout without tip, then post-delivery tip screen (`?demo=tip`).

```powershell
npm run demo:handoff -- 6
```

Handoff to **Sarah**.

---

### Phase 7 — Sarah (QA)

Invoke **swiftbite-qa-sarah**. Sarah runs build + flow checklist, emits QA report.

```powershell
npm run demo:handoff -- 7
```

**Ramin** approves QA.

---

### Phase 8 — Ship

```powershell
npm run demo:handoff -- 8
```

Updates traceability HTML, opens Figma **Production**. **Ramin** commits and pushes when ready.

---

## Handoff block (every agent emits this)

```markdown
## Handoff to [Next Agent]

**From:** [Name] · **Phase:** [n] · **Approved by:** Ramin

### What changed
- …

### Artifacts touched
- …

### Next agent instructions
- …

### Out of scope for next agent
- …
```

Agents must **STOP** after this block. Ramin approves, then starts the **next persona** in a fresh invoke.

---

## Why separate chats?

Each agent override enforces **scope** (John can't edit code; Sally can't touch `src/` until Amelia). A new chat:

1. Makes the handoff visible to the audience
2. Prevents the model from skipping gates
3. Mirrors how real teams pass work between roles

---

## Reset

```powershell
npm run demo:before
```

---

## Fallback

If a live agent step fails on stage, narrate the handoff and run `npm run demo:handoff -- N` for that phase. Full one-shot backup: `npm run demo:after`.
