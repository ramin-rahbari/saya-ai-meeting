// SwiftBite — Nightly driver payout batch
// Traceability: ARCH-3 (payout settlement), US-104, MRD-2 (24h payout SLA)

import type { Order } from "@/models/OrderModel";

export interface DriverEarnings {
  orderId: string;
  deliveryFeeCents: number;
  tipCents: number;
  totalCents: number;
}

export class PayoutBatchJob {
  // Driver earnings = delivery fee + tip. In the BEFORE model the tip is known
  // at order time, so payout can settle the night of delivery — MRD-2.
  calculateDriverEarnings(orders: Order[]): DriverEarnings[] {
    return orders.map((o) => ({
      orderId: o.id,
      deliveryFeeCents: o.deliveryFeeCents,
      tipCents: o.tipAmountCents,
      totalCents: o.deliveryFeeCents + o.tipAmountCents,
    }));
  }
}

export const payoutBatchJob = new PayoutBatchJob();
