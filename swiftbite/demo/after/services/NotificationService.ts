// SwiftBite — Notification service
// CHANGED (tip-after-delivery): confirmation NO LONGER shows a tip (none charged yet).
// A new post-delivery message invites the customer to tip. Traceability: ARCH-5', US-106'

import type { Order } from "@/models/OrderModel";
import { chargedAtCheckoutCents, totalCents } from "@/models/OrderModel";

export interface Notification {
  channel: "email";
  subject: string;
  body: string[];
  sentAt: string;
}

function fmt(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export class NotificationService {
  // AFTER: confirmation shows the food charge only — tip is not collected yet.
  sendOrderConfirmation(order: Order): Notification {
    return {
      channel: "email",
      subject: `Your SwiftBite order ${order.id} is confirmed`,
      body: [
        `Order ${order.id} confirmed from ${order.restaurant}.`,
        `Charged now: ${fmt(chargedAtCheckoutCents(order))} (food, fees, tax)`,
        `You can tip your driver after delivery.`,
      ],
      sentAt: new Date().toISOString(),
    };
  }

  // AFTER: new prompt fired when the order is delivered.
  sendTipRequest(order: Order): Notification {
    return {
      channel: "email",
      subject: `How was your delivery? Add a tip for your driver`,
      body: [
        `Your order ${order.id} was delivered.`,
        `Rate your driver and add a tip — 100% goes to them.`,
      ],
      sentAt: new Date().toISOString(),
    };
  }

  // AFTER: final receipt email once the tip is captured.
  sendTipConfirmation(order: Order): Notification {
    return {
      channel: "email",
      subject: `Thanks for tipping — order ${order.id}`,
      body: [
        `Tip of ${fmt(order.tipAmountCents)} added to order ${order.id}.`,
        `Order total: ${fmt(totalCents(order))}`,
      ],
      sentAt: new Date().toISOString(),
    };
  }
}

export const notificationService = new NotificationService();
