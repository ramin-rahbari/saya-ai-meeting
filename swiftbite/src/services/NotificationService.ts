// SwiftBite — Notification service
// Traceability: ARCH-5 (notification bus), US-106, PRD-1.3 / MRD-1

import type { Order } from "@/models/OrderModel";
import { totalCents } from "@/models/OrderModel";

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
  // Confirmation fires on payment success at checkout and shows the tip — MRD-1.
  sendOrderConfirmation(order: Order): Notification {
    const body = [
      `Order ${order.id} confirmed from ${order.restaurant}.`,
      `Subtotal: ${fmt(order.subtotalCents)}`,
    ];
    if (order.tipAmountCents > 0) {
      body.push(`Tip: ${fmt(order.tipAmountCents)} (charged now)`);
    }
    body.push(`Total: ${fmt(totalCents(order))}`);
    return {
      channel: "email",
      subject: `Your SwiftBite order ${order.id} is confirmed`,
      body,
      sentAt: new Date().toISOString(),
    };
  }
}

export const notificationService = new NotificationService();
