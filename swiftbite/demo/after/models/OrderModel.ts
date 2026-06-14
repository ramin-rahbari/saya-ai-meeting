// SwiftBite — Order domain model
// CHANGED (tip-after-delivery): tip is NO LONGER set at creation. It is captured
// after the order is delivered. Traceability: MRD-1' (tip after delivery), PRD-1.2'

export type OrderStatus =
  | "cart"
  | "placed"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "tipped";

export interface OrderLineItem {
  id: string;
  name: string;
  priceCents: number;
  qty: number;
}

export interface Order {
  id: string;
  restaurant: string;
  items: OrderLineItem[];
  subtotalCents: number;
  deliveryFeeCents: number;
  taxCents: number;
  tipAmountCents: number; // now mutable until the post-delivery tip window closes
  status: OrderStatus;
  placedAt: string;
  tippedAt: string | null;
}

export function subtotalOf(items: OrderLineItem[]): number {
  return items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
}

let counter = 8820;

// Tip is NOT captured at creation anymore — starts at 0, added after delivery.
export function createOrder(input: {
  restaurant: string;
  items: OrderLineItem[];
  deliveryFeeCents: number;
  taxCents: number;
}): Order {
  counter += 1;
  return {
    id: `ORD-${counter}`,
    restaurant: input.restaurant,
    items: input.items,
    subtotalCents: subtotalOf(input.items),
    deliveryFeeCents: input.deliveryFeeCents,
    taxCents: input.taxCents,
    tipAmountCents: 0,
    status: "placed",
    placedAt: new Date().toISOString(),
    tippedAt: null,
  };
}

// New: tip is applied AFTER delivery — PRD-1.2' (tip mutable post-delivery).
export function addTip(order: Order, tipCents: number): Order {
  return {
    ...order,
    tipAmountCents: tipCents,
    status: "tipped",
    tippedAt: new Date().toISOString(),
  };
}

// Amount actually charged at checkout no longer includes the tip.
export function chargedAtCheckoutCents(order: Order): number {
  return order.subtotalCents + order.deliveryFeeCents + order.taxCents;
}

export function totalCents(order: Order): number {
  return chargedAtCheckoutCents(order) + order.tipAmountCents;
}
