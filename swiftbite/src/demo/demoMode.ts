import type { MenuItem } from "@/data/menu";
import { MENU } from "@/data/menu";
import type { CartLine } from "@/hooks/useCart";
import { createOrder, type Order, type OrderLineItem } from "@/models/OrderModel";
export function demoCartLines(): CartLine[] {
  const pick = (id: string, qty: number): CartLine => ({
    item: MENU.find((m) => m.id === id) as MenuItem,
    qty,
  });
  return [pick("m1", 1), pick("m2", 1)];
}

export function getDemoScreen(): string | null {
  return new URLSearchParams(window.location.search).get("demo");
}

export function demoConfirmedOrder(): Order {
  const items: OrderLineItem[] = [
    { id: "m1", name: "Margherita Pizza", priceCents: 1450, qty: 1 },
    { id: "m2", name: "Truffle Pasta", priceCents: 1850, qty: 1 },
  ];
  const order = createOrder({
    restaurant: "Nonna's Kitchen",
    items,
    deliveryFeeCents: 399,
    taxCents: Math.round(3300 * 0.0875),
  });
  return { ...order, tipAmountCents: 660, status: "confirmed" };
}

/** Fake delivered order for ?demo=tip (after-delivery flow). */
export function demoDeliveredOrder(): Order {
  const items: OrderLineItem[] = [
    { id: "m1", name: "Margherita Pizza", priceCents: 1450, qty: 1 },
    { id: "m2", name: "Truffle Pasta", priceCents: 1850, qty: 1 },
  ];
  const order = createOrder({
    restaurant: "Nonna's Kitchen",
    items,
    deliveryFeeCents: 399,
    taxCents: Math.round(3300 * 0.0875),
  });
  return { ...order, status: "delivered" };
}
