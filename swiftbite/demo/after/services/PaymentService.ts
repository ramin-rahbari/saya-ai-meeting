// SwiftBite — Payment service (simulated Stripe)
// CHANGED (tip-after-delivery): two charges now. Food is authorized at checkout;
// the tip is captured in a SECOND charge after delivery. Traceability: ARCH-1', US-102'

import type { Order } from "@/models/OrderModel";
import { chargedAtCheckoutCents } from "@/models/OrderModel";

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
  // AFTER: only food + fees + tax are charged at checkout. No tip yet.
  async authorizeFoodAtCheckout(order: Order): Promise<PaymentResult> {
    const amount = chargedAtCheckoutCents(order);
    return {
      intentId: fakeIntentId(),
      amountCents: amount,
      tipCents: 0,
      capturedAt: new Date().toISOString(),
      description: "Authorized food + fees at checkout. Tip deferred until after delivery.",
    };
  }

  // AFTER: a SECOND payment captures the tip once the customer tips post-delivery.
  async captureTipAfterDelivery(order: Order, tipCents: number): Promise<PaymentResult> {
    return {
      intentId: fakeIntentId(),
      amountCents: tipCents,
      tipCents,
      capturedAt: new Date().toISOString(),
      description: `Captured tip $${(tipCents / 100).toFixed(2)} after delivery (second charge).`,
    };
  }
}

export const paymentService = new PaymentService();
