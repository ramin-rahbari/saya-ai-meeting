# SwiftBite Live Demo — Runbook (Act 5)

The rehearsed, low-risk version of the "money moment": a business owner changes
one requirement — *"tip after delivery, not before"* — and you walk the blast
radius through the BMAD document chain, then have Amelia apply it so the **running
app changes live**.

Everything here is pre-built and validated. On stage you re-run a known-good path.

> **Stakeholder handoff demo** (Ramin → John → Sally → Winston → Bob → Amelia → Sarah, with approval gates): use **[handoff-demo-runbook.md](./handoff-demo-runbook.md)** and `npm run demo:handoff -- N`. This runbook is the **fast one-shot** version (`demo:after`).

---

## 0. What exists

| Piece | Location | Role |
|-------|----------|------|
| SwiftBite app | `swiftbite/` (Vite + React + TS) | The running product the audience sees change |
| BMAD doc chain | `specs/planning-artifacts/*.md` | MRD → PRD → UX → Architecture → Stories, all ID-linked |
| Traceability matrix | `specs/planning-artifacts/traceability-matrix.md` | The chain of custody + blast-radius counts |
| Visualizer | `swiftbite-traceability.html` | Click-through fan-out / reverse-trace |
| **Figma UX** | [SwiftBite UX file](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g) | **Production** / **Review** pages — see `figma-config.json` |
| Change set | `swiftbite/demo/after/` + scripts | Amelia's prepared "tip-after-delivery" change |

## 1. Pre-flight (before you walk on stage)

```powershell
cd swiftbite
npm install            # once
npm run demo:before    # ensure app starts in the BEFORE state (tip at checkout)
npm run dev            # serves http://localhost:5180/
```

Also open, in browser tabs:
1. `http://localhost:5180/` — the app
2. `swiftbite-traceability.html` — the visualizer
3. [Figma Production page](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g/SwiftBite-UX-BMAD-Traceability-Demo?node-id=0-1) — customer truth (legacy name: BEFORE)
4. (optional) the editor showing `specs/planning-artifacts/swiftbite-mrd.md`

> Confirm the top-right badge in the app reads **"Tipping: at checkout"** (amber).
> That's how you know you're in the before-state.

### Figma pixel-perfect captures

Screens captured from `localhost:5180` — match the running React app.

| Screen | Figma |
|--------|-------|
| Production checkout (tip selector) | [63:2](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=63-2) |
| Review MRD-1 checkout (no tip) | [65:2](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=65-2) |
| Review MRD-1 post-delivery tip | [66:2](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=66-2) |
| MRD-1 fan-out diagram | [fan-out page](https://www.figma.com/design/Xk93ctUcAWBX4OwRXRnS8g?node-id=4-62) |

`npm run demo:after` / `demo:before` still opens the correct Figma page.

## 2. The demo beats

### Beat 1 — Show the product (≈1 min)
Order from Nonna's Kitchen → checkout. Point out the **tip selector** and
**"Total due now"** including the tip. Place the order → confirmation receipt shows
the **Driver Tip** line, *"charged before delivery."*

> "This is SwiftBite today. You tip at checkout. Simple."

### Beat 2 — Show the chain (≈2 min)
Switch to `swiftbite-traceability.html`. Click **MRD-1**. Watch it fan out:
3 PRD → 5 architecture components → 5 stories → 6 code files.

> "One business requirement. This is everything built on top of it. The matrix
> knows it. A Slack thread doesn't."

### Beat 3 — John gets the change request (≈2 min)
*Bring in John (PM persona).* Business owner says:

> **"Customers should tip AFTER delivery, based on the service — not before."**

John edits **MRD-1** in `swiftbite-mrd.md` and walks the traceability matrix out loud:
- PRD-1.1 (selector moves post-delivery), PRD-1.2, PRD-1.3
- **UX-TIP / UX-SUMMARY in Figma** — open **Review: MRD-1**; tip selector gone from checkout, new post-delivery screen
- ARCH-1 (two charges), ARCH-2, ARCH-3 (**MRD-2 conflict**), ARCH-4/5
- US-101…106, and the 6 code files

> "The business owner changed one line. Figma, PRD, architecture, code — all linked."

### Beat 4 — Amelia applies the change (≈1 min)
*Bring in Amelia (dev persona).* The work order is the 6 files the matrix named.

```powershell
npm run demo:after
```

The script prints each changed file, **opens Review: MRD-1** in Figma, and swaps
`swiftbite-traceability.html`. **Refresh the visualizer tab.** App hot-reloads.

> "Same app. The requirement changed, the chain told us exactly what to touch,
> and the change is live. That's traceability doing the work."

### Beat 5 — Reverse trace (optional, ≈1 min)
Back in the visualizer, click **CODE-2** (`PaymentService`). It traces **up** to
US-102 → ARCH-1 → PRD-1.1 → **MRD-1**.

> "Bug at the bottom? You can walk it straight up to the business owner who owns
> the behavior. The engineer on call isn't the one who decided this."

## 3. Reset (after the demo, or between rehearsals)

```powershell
npm run demo:before
```

App hot-reloads back to tip-at-checkout. Badge returns to amber. **Refresh
`swiftbite-traceability.html`** — badge returns to "Before — tip at order".

## 4. Fallback plan (if live anything misbehaves)

- **The change is just files.** `npm run demo:after` / `demo:before` are deterministic
  and were validated (typecheck passes in both states). If HMR ever looks stuck,
  refresh the browser tab.
- **Pre-record a 60-second screen capture** of the full before→after→post-tip flow.
  If the laptop/projector fights you, play the clip and narrate. The story still lands.
- **Worst case, no app at all:** the visualizer (`swiftbite-traceability.html`) alone
  carries the blast-radius argument. Click MRD-1, then CODE-2. That's the thesis.

## 5. Optional: enable `git diff` for the change

The demo doesn't need git, but if you want the audience to see a real diff:

```powershell
cd swiftbite ; git init ; git add -A ; git commit -m "SwiftBite before-state"
# then on stage:
npm run demo:after ; git --no-pager diff
```

## 6. One-line timing

| Beat | Time |
|------|------|
| 1 Product | 1:00 |
| 2 Chain | 2:00 |
| 3 John + blast radius | 2:00 |
| 4 Amelia applies | 1:00 |
| 5 Reverse trace | 1:00 |
| **Total** | **~7 min** + discussion |
