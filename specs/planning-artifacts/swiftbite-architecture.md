# SwiftBite — Architecture Document

**Owner:** Winston (System Architect) · **Version:** 1.3 · **Status:** Approved
**Philosophy:** boring technology, clear seams, every component traces to a PRD.

---

## 1. Component Map

| ID | Component | Responsibility | Code |
|----|-----------|----------------|------|
| ARCH-1 | Payment gateway (Stripe) | Authorize + capture `food + tip` at checkout | `src/services/PaymentService.ts` |
| ARCH-2 | Order aggregate | `tipAmount` set at order creation; part of total | `src/models/OrderModel.ts` |
| ARCH-3 | Payout settlement job | Nightly: sum delivery fee + tip per driver | `src/jobs/PayoutBatchJob.ts` |
| ARCH-4 | Receipt service | Render tip line from order snapshot | `src/services/ReceiptGenerator.ts` |
| ARCH-5 | Notification bus | Fire confirmation on payment success | `src/services/NotificationService.ts` |

## 2. Key Architectural Decision (the load-bearing one)

> **AD-1: Tip is captured at order creation and is immutable.**
> Because **MRD-1 / PRD-1.2** say the tip is known and locked at checkout, we:
> - include `tipAmount` in the single Stripe PaymentIntent at checkout (ARCH-1)
> - store `tipAmount` on the order at INSERT, no UPDATE path (ARCH-2)
> - let the **nightly** payout settle the tip the same night (ARCH-3)
> - render the receipt + confirmation from the order-time snapshot (ARCH-4, ARCH-5)
>
> This is simple and fast. It also means **five components read `order.tipAmount`
> assuming it exists at checkout.** That coupling is the blast radius if tipping moves.

## 3. Data Model (Order)

```
Order {
  id              string
  subtotalCents   int
  deliveryFeeCents int
  taxCents        int
  tipAmountCents  int     // set at INSERT only — ARCH-2 / PRD-1.2
  status          enum(placed, preparing, out_for_delivery, delivered)
}
```

## 4. Trace Summary

| ARCH | Up (PRD) | Down (Stories) |
|------|----------|----------------|
| ARCH-1 | PRD-1.1 | US-102 |
| ARCH-2 | PRD-1.1, PRD-1.2 | US-102, US-103 |
| ARCH-3 | PRD-2.1 | US-104 |
| ARCH-4 | PRD-1.3, PRD-3.1 | US-105 |
| ARCH-5 | PRD-1.3 | US-106 |
