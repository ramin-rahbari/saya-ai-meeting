// SwiftBite — Order domain model
// Traceability: PRD-1.2 (tip immutable after placement), MRD-1 (tip at order)

export type OrderStatus =
  | "cart"
  | "placed"
  | "preparing"
  | "out_for_delivery"
  | "delivered";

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
  tipAmountCents: number; // set at INSERT only — PRD-1.2
  status: OrderStatus;
  placedAt: string;
}

export function subtotalOf(items: OrderLineItem[]): number {
  return items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
}

let counter = 8820;

// Tip is captured at creation time in the "before" model — MRD-1.
export function createOrder(input: {
  restaurant: string;
  items: OrderLineItem[];
  deliveryFeeCents: number;
  taxCents: number;
  tipAmountCents: number;
}): Order {
  counter += 1;
  return {
    id: `ORD-${counter}`,
    restaurant: input.restaurant,
    items: input.items,
    subtotalCents: subtotalOf(input.items),
    deliveryFeeCents: input.deliveryFeeCents,
    taxCents: input.taxCents,
    tipAmountCents: input.tipAmountCents,
    status: "placed",
    placedAt: new Date().toISOString(),
  };
}

export function totalCents(order: Order): number {
  return (
    order.subtotalCents +
    order.deliveryFeeCents +
    order.taxCents +
    order.tipAmountCents
  );
}
