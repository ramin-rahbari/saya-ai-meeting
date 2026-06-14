// SwiftBite — Receipt generator
// CHANGED (tip-after-delivery): the receipt is now generated in TWO passes.
// The checkout receipt has NO tip; the final receipt includes it once captured.
// Traceability: ARCH-4', US-105', PRD-3.1'

import type { Order } from "@/models/OrderModel";
import { chargedAtCheckoutCents, totalCents } from "@/models/OrderModel";

function fmt(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export interface ReceiptLine {
  label: string;
  value: string;
  emphasis?: boolean;
}

export class ReceiptGenerator {
  // Tip line only appears once a tip has actually been captured post-delivery.
  addTipLine(lines: ReceiptLine[], order: Order): void {
    if (order.tipAmountCents === 0) return;
    lines.push({ label: "Driver Tip (after delivery)", value: fmt(order.tipAmountCents) });
  }

  render(order: Order): ReceiptLine[] {
    const lines: ReceiptLine[] = [
      { label: "Subtotal", value: fmt(order.subtotalCents) },
      { label: "Delivery fee", value: fmt(order.deliveryFeeCents) },
      { label: "Tax", value: fmt(order.taxCents) },
    ];
    this.addTipLine(lines, order);
    const total = order.tipAmountCents > 0 ? totalCents(order) : chargedAtCheckoutCents(order);
    lines.push({ label: "Total", value: fmt(total), emphasis: true });
    return lines;
  }
}

export const receiptGenerator = new ReceiptGenerator();
