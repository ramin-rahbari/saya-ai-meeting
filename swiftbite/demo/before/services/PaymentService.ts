// SwiftBite — Payment service (simulated Stripe)
// Traceability: ARCH-1 (payment gateway), US-102, MRD-1 (tip captured at checkout)

import type { Order } from "@/models/OrderModel";
import { totalCents } from "@/models/OrderModel";

export interface PaymentResult {
  intentId: string;
  amountCents: number;
  tipCents: number;
  capturedAt: string;
  description: string;
}

function fakeIntentId(): string {
  return "pi_" + Math.random().toString(36).slice(2, 12);
}

export class PaymentService {
  // BEFORE state: food + tip are authorized and captured together at checkout.
  async processTipAtCheckout(order: Order): Promise<PaymentResult> {
    const amount = totalCents(order); // includes tipAmountCents
    return {
      intentId: fakeIntentId(),
      amountCents: amount,
      tipCents: order.tipAmountCents,
      capturedAt: new Date().toISOString(),
      description: `Charged food + tip at checkout (tip $${(
        order.tipAmountCents / 100
      ).toFixed(2)} captured before delivery)`,
    };
  }
}

export const paymentService = new PaymentService();
