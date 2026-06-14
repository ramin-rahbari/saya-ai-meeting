# SwiftBite — Market Requirements Document (MRD)

**Owner:** John (Product Manager) · **Version:** 2.2 · **Status:** Approved (MRD-1 changed 2026-06-13)
**Source of truth for:** business intent. Everything downstream traces to an `MRD-x` ID here.

---

## 1. Product Vision

SwiftBite is a food-delivery marketplace connecting hungry customers with local
restaurants and a fleet of independent drivers. We win on **trust and speed**:
fast delivery, transparent pricing, and drivers who feel fairly paid.

## 2. Target Market

- Urban and suburban customers ordering 2–6× per month
- Independent restaurants without their own delivery ops
- Gig drivers seeking predictable, same-day earnings

## 3. Customer Experience Requirements

| ID | Requirement | Rationale |
|----|-------------|-----------|
| MRD-0 | Browse restaurants filtered by cuisine, rating, delivery ETA | Discovery is the top of the funnel |
| MRD-0b | Real-time order tracking from prep through arrival | Reduces "where is my food" support load |
| MRD-0c | Saved addresses and payment methods for repeat orders | Conversion + retention |
| **MRD-1** | **Customers tip the driver after delivery, based on service quality — not at order placement** | Reward actual service; aligns tip with experience |
| MRD-1a | Tip presets (15%, 20%, 25%) and custom amount | Reduce decision friction |
| MRD-1b | Tip captured in a **second charge** after delivery confirmation | Food/fees charged at checkout; tip when customer has evidence of service |

## 4. Driver & Operations Requirements

| ID | Requirement | Rationale |
|----|-------------|-----------|
| **MRD-2** | **Drivers receive earnings payout within 24 hours of delivery completion** | Same-day-ish pay is our driver acquisition wedge |
| MRD-2a | Nightly payout batch includes delivery fees and tips | One settlement path |
| MRD-2b | Driver dashboard shows pending vs. settled earnings | Transparency builds driver trust |

## 5. Compliance & Reporting

| ID | Requirement | Rationale |
|----|-------------|-----------|
| **MRD-3** | **Every completed order generates a compliant digital receipt** | Tax + dispute protection |
| MRD-3a | Receipt itemizes subtotal, tax, tip, delivery fee, service fee | Audit-ready |
| MRD-3b | Receipt data retained 7 years | Tax compliance |

## 6. Business Goals / Success Metrics

- Tip attach rate ≥ 65% of **delivered** orders
- Average tip ≥ 18% of subtotal
- Driver 30-day retention ≥ 55%
- Order → delivered median ≤ 35 min

---

## Downstream Trace

| MRD | Fans out to PRD |
|-----|-----------------|
| MRD-1 | PRD-1.1, PRD-1.2, PRD-1.3 |
| MRD-2 | PRD-2.1 |
| MRD-3 | PRD-3.1 |

> Change control: any edit to an `MRD-x` line must be walked through the
> traceability matrix (`traceability-matrix.md`) before code is touched.
