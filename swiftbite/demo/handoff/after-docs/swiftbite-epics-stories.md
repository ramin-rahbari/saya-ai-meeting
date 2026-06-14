# SwiftBite — Epics & Stories

**Owner:** Bob (Stories) / John (PM) · **Status:** Approved for sprint (MRD-1′)
Each story traces up to PRD/ARCH and down to a code file (`CODE-x`).

---

## Epic 1 — Checkout & Tipping

### US-101 — PostDeliveryTip component  ·  5 pts
**Traces:** PRD-1.1 → ARCH-2 → `CODE-1` (`src/components/PostDeliveryTip.tsx`)

> As a customer, I want to tip after my order is delivered so I can reward based on
> actual service quality.

**Acceptance criteria**
1. Tip selector renders only when `order.status === delivered`.
2. Presets 15/20/25% + custom numeric input.
3. `POST /orders/{id}/tip` captures tip; second charge via PaymentService.
4. "No tip this time" skips capture.

### US-102 — Split checkout and tip charges  ·  5 pts
**Traces:** PRD-1.1, PRD-1.2 → ARCH-1, ARCH-2 → `CODE-2`, `CODE-3`

> As the order service, checkout charges food/fees only; tip is a separate capture after delivery.

**Acceptance criteria**
1. `POST /orders` accepts `tipAmount: 0` or omits tip.
2. `PaymentService.processCheckout()` charges subtotal + fees + tax only.
3. `PaymentService.capturePostDeliveryTip()` charges tip after delivery.
4. Invalid tip after capture → `409`.

### US-103 — Tip capture window  ·  3 pts
**Traces:** PRD-1.2 → ARCH-2 → `CODE-3` (`src/models/OrderModel.ts`)

> As the platform, tip is mutable only until post-delivery capture completes.

**Acceptance criteria**
1. `tipAmount` zero at INSERT.
2. `addTip()` allowed only when `status === delivered` and tip not yet captured.
3. Second tip attempt → `409`.

### US-106 — Delivered notification + tip prompt  ·  2 pts
**Traces:** PRD-1.3 → ARCH-5 → `CODE-6` (`src/services/NotificationService.ts`)

> As a customer, I receive a delivered notification that leads me to the tip screen.

**Acceptance criteria**
1. `sendTipRequest()` fires when order marked delivered.
2. Checkout confirmation does not show tip line.
3. In-app flow routes to PostDeliveryTip.

## Epic 2 — Driver Payouts

### US-104 — PayoutBatchJob  ·  5 pts
**Traces:** PRD-2.1 → ARCH-3 → `CODE-4` (`src/jobs/PayoutBatchJob.ts`)

> As a driver, I need tips in my nightly payout after they are captured post-delivery.

**Acceptance criteria**
1. Cron at 02:00 UTC daily.
2. Tips included only when `tipAmount > 0` and captured.
3. Stripe Connect transfer per driver ledger.

## Epic 3 — Receipt Compliance

### US-105 — Two-pass receipt  ·  3 pts
**Traces:** PRD-1.3, PRD-3.1 → ARCH-4 → `CODE-5` (`src/services/ReceiptGenerator.ts`)

> As a customer, checkout receipt excludes tip; final receipt includes tip after capture.

**Acceptance criteria**
1. Checkout receipt has no tip line.
2. `addTipLine()` on final receipt only when tip captured.
3. Uses snapshot at generation time.
