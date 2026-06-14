# SwiftBite — Traceability Matrix

The single chain of custody from business intent to code. This is what
`swiftbite-traceability.html` visualizes, and what makes the "blast radius" of a
change provable rather than vibes.

---

## Full Chain (MRD → PRD → UX → ARCH → Story → Code)

| MRD | PRD | UX | ARCH | Story | Code file |
|-----|-----|-----|------|-------|-----------|
| MRD-1 | PRD-1.1 | UX-TIP | ARCH-2 | US-101 | `src/components/checkout/CheckoutTipSelector.tsx` |
| MRD-1 | PRD-1.1 | UX-TIP, UX-SUMMARY | ARCH-1, ARCH-2 | US-102 | `src/services/PaymentService.ts`, `src/models/OrderModel.ts` |
| MRD-1 | PRD-1.2 | UX-TIP | ARCH-2 | US-103 | `src/models/OrderModel.ts` |
| MRD-1, MRD-3 | PRD-1.3 | UX-CONFIRM | ARCH-5 | US-106 | `src/services/NotificationService.ts` |
| MRD-1, MRD-3 | PRD-1.3, PRD-3.1 | UX-SUMMARY, UX-CONFIRM | ARCH-4 | US-105 | `src/services/ReceiptGenerator.ts` |
| MRD-2 | PRD-2.1 | — | ARCH-3 | US-104 | `src/jobs/PayoutBatchJob.ts` |
| MRD-3 | PRD-3.1 | UX-CONFIRM | ARCH-4 | US-105 | `src/services/ReceiptGenerator.ts` |

## Blast Radius of MRD-1 ("tip at order placement")

Changing this **one business line** touches:

- **3** PRD requirements (PRD-1.1, PRD-1.2, PRD-1.3)
- **3** UX surfaces (UX-TIP, UX-SUMMARY, UX-CONFIRM) + Figma **Production** / **Review** pages (`figma-config.json`)
- **5** architecture components (ARCH-1 … ARCH-5)
- **5** stories (US-101, US-102, US-103, US-105, US-106)
- **6** code files (all of `CODE-1` … `CODE-6`)

> Sally owns UX spec + Figma; changes propagate **down** from MRD/PRD, not up from Figma alone.

> This count is the demo's punchline. A non-technical stakeholder sees "one line."
> The matrix shows the real surface area — **before** anyone touches a file.

## Reverse Trace (code error → business owner)

A production bug in `PaymentService.processTipAtCheckout()` (`CODE-2`) walks **up**:
`CODE-2` → US-102 → ARCH-1/ARCH-2 → PRD-1.1/PRD-1.2 → **MRD-1**.

The owner of the behavior is the business, not the engineer paged at 2 AM.
