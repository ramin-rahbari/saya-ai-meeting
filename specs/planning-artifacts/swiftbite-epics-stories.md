# SwiftBite — Epics & Stories

**Owner:** John (Product Manager) · **Status:** Approved for sprint
Each story traces up to PRD/ARCH and down to a code file (`CODE-x`).

---

## Epic 1 — Checkout & Tipping

### US-101 — CheckoutTipSelector component  ·  3 pts
**Traces:** PRD-1.1 → ARCH-2 → `CODE-1` (`src/components/checkout/CheckoutTipSelector.tsx`)

> As a hungry customer, I want to choose a tip during checkout so I can reward my
> driver before my food is prepared.

**Acceptance criteria**
1. Tip selector renders on checkout step, before payment.
2. Presets 15/20/25% + custom numeric input.
3. Selected `tipAmount` written to cart state and order summary.
4. Tip value passed to `POST /orders` on submit.

### US-102 — POST /orders includes tip  ·  5 pts
**Traces:** PRD-1.1, PRD-1.2 → ARCH-1, ARCH-2 → `CODE-2`, `CODE-3`

> As the order service, I need `tipAmount` in the create payload so payment
> captures food + tip in one authorization.

**Acceptance criteria**
1. `POST /orders` accepts `tipAmount` (cents, integer ≥ 0).
2. `tipAmount` persisted on Order at INSERT.
3. `PaymentService.processTipAtCheckout()` charges subtotal + tip in one PaymentIntent.
4. Invalid `tipAmount` → `400`.

### US-103 — Immutable tip after place  ·  2 pts
**Traces:** PRD-1.2 → ARCH-2 → `CODE-3` (`src/models/OrderModel.ts`)

> As the platform, I need the tip locked at placement so payout stays consistent
> with the authorized charge.

**Acceptance criteria**
1. `PATCH /orders/{id}/tip` → `409`.
2. No application UPDATE path on `tipAmount`.
3. Attempted modifications are audit-logged.

### US-106 — Order confirmation email  ·  2 pts
**Traces:** PRD-1.3 → ARCH-5 → `CODE-6` (`src/services/NotificationService.ts`)

> As a customer, I want the confirmation email to show my tip so I have immediate proof.

**Acceptance criteria**
1. Email fires on payment success.
2. Template includes tip line when `tipAmount > 0`.
3. Delivered within 30s of checkout.

## Epic 2 — Driver Payouts

### US-104 — PayoutBatchJob  ·  5 pts
**Traces:** PRD-2.1 → ARCH-3 → `CODE-4` (`src/jobs/PayoutBatchJob.ts`)

> As a driver, I need tips in my nightly payout so earnings reflect full compensation.

**Acceptance criteria**
1. Cron at 02:00 UTC daily.
2. `calculateDriverEarnings()` = delivery fee + tip per completed order.
3. Stripe Connect transfer per driver ledger.

## Epic 3 — Receipt Compliance

### US-105 — Receipt PDF tip line  ·  3 pts
**Traces:** PRD-1.3, PRD-3.1 → ARCH-4 → `CODE-5` (`src/services/ReceiptGenerator.ts`)

> As a customer, I need my receipt to show the tip as a separate line for expense reporting.

**Acceptance criteria**
1. `addTipLine()` reads `order.tipAmount` snapshot.
2. PDF shows "Driver Tip" between subtotal and total.
3. Omitted when tip is zero.
4. Uses order-time values, not current DB state.
