# SwiftBite — UX Specification

**Owner:** Sally (UX Designer) · **Version:** 1.4 · **Status:** Approved (VC — revert to indigo)
**Figma:** [SwiftBite UX — BMAD Traceability Demo](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g/SwiftBite-UX-BMAD-Traceability-Demo)
**Feeds:** architecture (`ARCH-x`) and implementation (`US-x`). Traces up to PRD.

---

## 0. Sally owns UX — spec + Figma

| Artifact | Owner | Role |
|----------|-------|------|
| `swiftbite-ux-spec.md` (this file) | **Sally** | **Semantic source of truth** — behavior, copy, states, traceability IDs (`UX-TIP`, …) |
| [Figma file](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g) | **Sally** | **Visual source of truth** — organized by **page role** (Production / Review / Exploration), not competing specs |
| `swiftbite/demo/figma-config.json` | Sally (maintains) | **Sync manifest** — page roles, `surfaces[]` status (`production` \| `review`), merge packages |
| `.agents/skills/swiftbite-figma-pages/` | Sally protocol | **Page model:** Exploration → Review → merge to Production |
| `.agents/skills/swiftbite-visual-change/` | Team protocol | **Visual changes:** Exploration → approve → HD-M or Amelia handoff |

### Figma page model (industry-standard)

| Page role | Purpose | Customer sees? | When it changes |
|-----------|---------|----------------|-----------------|
| **Production** | Full product as shipped **today** | Yes (via app) | Only after Ramin approves + **HD-M merge** |
| **Review: [story]** | Delta frames for one story/epic awaiting approval | No | Sally **HD-F**; frozen after merge |
| **Exploration** | A/B/C options before a Review exists | No | Sally **HD-W** or **VC** |
| **Archive** | Superseded Production snapshots | No | Sally **HD-M** (duplicate before merge) |
| **Diagrams** | Traceability fan-out visuals | No | Demo/docs only |

Skill: `.agents/skills/swiftbite-figma-pages/SKILL.md`

### Source of truth — one spec, role-based Figma pages

| Question | Source of truth |
|----------|-----------------|
| What does **UX-TIP** mean? Copy? Flow? | **This spec** (`§2` = Production, `§2b` = proposed until merge) |
| What does the **customer** see in Figma? | **Production page** + `surfaces[]` where `status: "production"` |
| What is **pending approval** for MRD-1? | **Review: MRD-1** page + `surfaces[]` where `status: "review"` |
| What **ships** in the running app? | **Code** — `demo:before` = pre-merge Production; `demo:after` = Review/MRD-1 state |
| Do spec, Figma, and app agree? | **`figma-config.json` → `surfaces[]`** + Sally checklist |

**Legacy demo names:** Figma pages may still show `BEFORE` / `AFTER` until Sally renames per `figma-config.json` → `renameInFigma`. Config keys: `production` (was BEFORE), `reviewMrd1` (was AFTER).

**Conflict resolution**

| Disagreement | Winner | Action |
|--------------|--------|--------|
| Spec copy vs Figma text | **Spec** | Update Figma or re-capture from app |
| Spec flow vs app behavior | **Spec** (if PRD-aligned) | Amelia fixes code |
| Figma Production vs app pixels | **Production Figma** (if merged) | Amelia aligns CSS |
| Unapproved Review / Exploration | **Not shipped** | Archive in spec `<details>` only |

### Keeping spec and Figma in sync (Sally checklist)

After every UX change:

1. Update **this spec** — Production § vs proposed §; bump version.
2. Update **`figma-config.json`** — `pages`, `surfaces[]`, `mergePackages`, `pixelCaptures`.
3. Update **Figma** — correct page role (Exploration / Review / Production).
4. Verify: Production `surfaces[].figma.url` ↔ `surfaces[].app.url` side by side.

**Merge ceremony (HD-M):** Ramin approves Review → Sally promotes frames to Production → archives old Production → promotes spec §2b → §2 → updates `surfaces[]` to `status: "production"`.

**Rule:** Spec and Figma are **paired artifacts**. Drift is fixed in the **same Sally session** on the correct page role.


**Visual-only changes (color, layout):** Sally must **not** edit `swiftbite/src/` until Ramin approves a mockup. Use menu code **VC** or skill `swiftbite-visual-change`, then Amelia menu **UX** after handoff.

### When a change comes in — what moves first?

Depends on *who* asked and *what* kind of change:

```
Business / product rule change     →  DOWN from MRD/PRD
  John edits MRD or PRD first
  → Sally updates this UX spec (IDs, copy, flow)
  → Sally updates Figma (screens)
  → Winston updates ARCH → stories → Amelia updates code

Pure UI change (layout, visual polish)  →  Sally leads, rarely goes UP
  Sally explores in Figma OR drafts in this spec
  → lock decision in this spec
  → update Figma to match
  → stories/code only if behavior or copy changed

UI change that implies a new product rule  →  UP first, then DOWN
  Example: "tip after delivery" is NOT a Figma tweak — it's MRD-1
  → John/PRD must change before Sally touches Figma
```

**Demo narrative (MRD-1):** Business owner changes one line → fan-out **down** through PRD → **UX spec + Figma** → ARCH → code. Sally does not originate that requirement; she **implements and visualizes** the blast radius.

**Day-to-day UI request:** Sally changes **this spec first** (or in the same session as Figma) so traceability IDs stay accurate, then Figma, then downstream only if ARCH/stories need it. She does **not** propagate pure visual tweaks up to MRD.

---

## 1. Experience Principles

- **No surprises at the total.** The number the customer agrees to is the number charged.
- **Tipping should feel generous, not extractive.** Presets nudge, never trap.
- **One confident moment of commitment** — the "Place order" tap is the contract.

## 2. Checkout Flow (Production — tip at checkout)

*Figma: [Production](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=0-1). App: `npm run demo:before`.*

```
Menu → Cart → Checkout ─┬─ Delivery address
                        ├─ Tip selector  (UX-TIP)
                        ├─ Payment method
                        └─ [ Place order ] → Confirmation + Receipt
```

### UX-TIP — Tip selector (traces to PRD-1.1)
- Three preset chips (15/20/25%) + custom field, horizontally laid out.
- Default selection: **20%**, pre-highlighted (drives average tip up).
- Live amount under each preset, e.g. "20% · $4.80".
- Microcopy: *"100% of your tip goes to your driver. You're tipping before your order is prepared."*
- Placement: **above** payment, **above** the Place Order button.

### UX-SUMMARY — Order summary (traces to PRD-1.1, PRD-1.3)
- Persistent right rail: Subtotal, Delivery fee, Tax, **Driver tip**, **Total due now**.
- Tip row uses the accent (amber) color to draw the eye.

### UX-CONFIRM — Confirmation & receipt (traces to PRD-1.3, PRD-3.1)
- Green success state, order ID, ETA.
- Itemized receipt including the **Driver Tip** line.
- Reassurance note: *"Your driver's tip was charged with this order, before delivery."*

## 2b. Checkout Flow (Review: MRD-1 — proposed, not Production until HD-M)

*Figma: [Review: MRD-1](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=4-27). App preview: `npm run demo:after`. **Status:** pending Ramin approval → merge to Production (HD-M).*

```
Menu → Cart → Checkout (no tip) → Confirm → Delivered → Post-delivery tip (UX-TIP) → Receipt
```

### UX-TIP — Tip selector (moved; traces to PRD-1.1′)
- **Not** on checkout. Shown after order status = delivered.
- Same presets (15/20/25% + custom); microcopy references service quality, not pre-preparation.
- **Figma:** [Review checkout 65:2](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=65-2) · [Review tip 66:2](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=66-2)

### UX-SUMMARY — Order summary (checkout; traces to PRD-1.1′)
- No driver tip row at checkout. Total due excludes tip.
- Note: *"You'll add a tip after your order is delivered."*
- **Figma:** [Review checkout 65:2](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=65-2)

### UX-CONFIRM — Confirmation (traces to PRD-1.3′)
- No tip on checkout receipt. Final receipt after post-delivery tip includes tip line.

---

## 3. States & Edge Cases

| State | Behavior |
|-------|----------|
| Zero tip / custom 0 | Tip row shows $0.00; receipt omits the tip line |
| Empty cart | Place order disabled |
| Tip change after submit | Not possible in UI; back-end rejects (PRD-1.2) |

## 4. Brand / Color

**Active palette:** **Indigo / Violet** (original). Rose Signal (Option B) reverted 2026-06-13 per Ramin.

**Change type:** visual-only · **Flows unchanged**

**Unchanged tokens:** `--amber` (tip highlights), `--emerald` (success / after-delivery badges), `--text`, `--muted`

| Token | Value | Role |
|-------|-------|------|
| `--indigo` | `#6366f1` | Primary actions, borders, active tip chip |
| `--indigo-bright` | `#818cf8` | Prices, links, hover borders |
| `--violet` | `#a78bfa` | Gradient end (buttons, avatar) |
| `--bg-soft` / `--card-solid` | `#1e1b4b` | Card backgrounds |
| `--card` | `rgba(30, 27, 75, 0.55)` | Translucent cards |
| `--border` | `rgba(129, 140, 248, 0.2)` | Borders & dividers |
| Page gradient spot | `#312e81` | Radial highlight at top |

**Implementation:** `swiftbite/src/index.css`

**Figma:** Pixel captures re-synced from localhost (2026-06-14 rebuild) — Production [63:2](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=63-2), Review checkout [65:2](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=65-2), Review tip [66:2](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=66-2).

<details>
<summary>Archived — VC data-red options (2026-06-13)</summary>

Options A/B/C were explored; Option B (Rose Signal) was briefly approved then reverted.

</details>

---

## 5. Open UX Risk (flagged for product)

> The phrase "tipping **before** your order is prepared" is honest but can suppress
> tips for customers who prefer to reward actual service. If product ever revisits
> **MRD-1**, the entire confirmation reassurance copy and the summary label
> ("Total due now") must change too. Logged against PRD-1.1 / PRD-1.3.
