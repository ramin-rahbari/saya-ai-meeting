// SwiftBite — Nightly driver payout batch
// CHANGED (tip-after-delivery): payout timing breaks. The tip is no longer known
// the night of delivery, so an order CANNOT be fully settled until the customer
// tips (or the tip window closes). Traceability: ARCH-3', US-104', MRD-2 conflict.

import type { Order } from "@/models/OrderModel";

export interface DriverEarnings {
  orderId: string;
  deliveryFeeCents: number;
  tipCents: number;
  totalCents: number;
  settleable: boolean;
  note: string;
}

export class PayoutBatchJob {
  // AFTER: only orders whose tip has been captured (status "tipped") can be fully
  // settled. Untipped-but-delivered orders must wait — this is the MRD-2 (24h SLA)
  // tension the requirement change introduces.
  calculateDriverEarnings(orders: Order[]): DriverEarnings[] {
    return orders.map((o) => {
      const tipResolved = o.status === "tipped" || o.tippedAt !== null;
      return {
        orderId: o.id,
        deliveryFeeCents: o.deliveryFeeCents,
        tipCents: o.tipAmountCents,
        totalCents: o.deliveryFeeCents + o.tipAmountCents,
        settleable: tipResolved,
        note: tipResolved
          ? "Tip resolved — safe to settle."
          : "Tip window still open — cannot settle within 24h SLA (MRD-2 risk).",
      };
    });
  }
}

export const payoutBatchJob = new PayoutBatchJob();
