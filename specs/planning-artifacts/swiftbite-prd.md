# SwiftBite — Product Requirements Document (PRD)

**Owner:** John (Product Manager) · **Version:** 1.5 · **Status:** Approved (MRD-1′)
**Scope:** Checkout, tipping, payouts, receipts. Each `PRD-x` traces **up** to an
`MRD-x` and **down** to architecture (`ARCH-x`) and stories (`US-x`).

---

## Epic 1 — Checkout & Tipping  *(traces to MRD-1)*

### PRD-1.1 — Post-delivery tip selector UI
- Checkout screen does **not** include a tip selector.
- After order status = **delivered**, customer sees tip selector: **15% / 20% / 25% / custom**.
- Checkout order summary shows food + fees only; copy explains tip comes after delivery.
- **Traces up:** MRD-1, MRD-1a → **down:** ARCH-1, ARCH-2, ARCH-5, US-101, US-102

### PRD-1.2 — Tip mutable until captured post-delivery
- Tip may be **zero at order placement**; captured only after delivery flow completes.
- `POST /orders` accepts `tipAmount: 0` or omits tip.
- `POST /orders/{id}/tip` captures tip after delivery; idempotent per order.
- **Traces up:** MRD-1b → **down:** ARCH-2, US-103

### PRD-1.3 — Receipt & confirmation (two-pass)
- Checkout confirmation/receipt **excludes** tip line.
- Final receipt after tip capture includes tip as separate line item.
- Tip-request notification sent when order is marked delivered.
- **Traces up:** MRD-1, MRD-3 → **down:** ARCH-4, ARCH-5, US-105, US-106

## Epic 2 — Driver Payouts  *(traces to MRD-2)*

### PRD-2.1 — Nightly payout batch
- Nightly batch aggregates driver earnings **including tips**; settles by 6 AM.
- Tips included only after post-delivery capture (may delay settlement vs. tip-at-checkout).
- **Traces up:** MRD-2, MRD-2a → **down:** ARCH-3, US-104

## Epic 3 — Receipt Compliance  *(traces to MRD-3)*

### PRD-3.1 — Tax-ready receipt fields
- Final receipt itemizes subtotal, tax, tip, and fees for audit.
- PDF uses order snapshot at receipt-generation time.
- **Traces up:** MRD-3, MRD-3a → **down:** ARCH-4, US-105

---

## Key Assumption (updated)

> **PRD-1.1 assumes the tip is known after delivery.** Payment splits into food/fees
> at checkout and tip in a second capture. Payout and receipt read tip when present.
