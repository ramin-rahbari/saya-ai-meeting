// SwiftBite — Receipt generator
// Traceability: ARCH-4 (receipt service), US-105, PRD-3.1 (tax-ready itemization)

import type { Order } from "@/models/OrderModel";
import { totalCents } from "@/models/OrderModel";

function fmt(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export interface ReceiptLine {
  label: string;
  value: string;
  emphasis?: boolean;
}

export class ReceiptGenerator {
  // Tip line rendered from the order snapshot taken at placement — PRD-3.1.
  addTipLine(lines: ReceiptLine[], order: Order): void {
    if (order.tipAmountCents === 0) return;
    lines.push({ label: "Driver Tip", value: fmt(order.tipAmountCents) });
  }

  render(order: Order): ReceiptLine[] {
    const lines: ReceiptLine[] = [
      { label: "Subtotal", value: fmt(order.subtotalCents) },
      { label: "Delivery fee", value: fmt(order.deliveryFeeCents) },
      { label: "Tax", value: fmt(order.taxCents) },
    ];
    this.addTipLine(lines, order);
    lines.push({ label: "Total", value: fmt(totalCents(order)), emphasis: true });
    return lines;
  }
}

export const receiptGenerator = new ReceiptGenerator();
