// SwiftBite — Checkout page
// Traceability: PRD-1.1/1.2, US-102 (POST /orders includes tip), ARCH-1/ARCH-2

import { CheckoutTipSelector } from "./CheckoutTipSelector";
import { OrderSummary } from "./OrderSummary";
import { useCart } from "@/hooks/useCart";
import { createOrder, type OrderLineItem } from "@/models/OrderModel";
import { paymentService } from "@/services/PaymentService";
import { notificationService } from "@/services/NotificationService";
import type { Order } from "@/models/OrderModel";

export function CheckoutPage({
  onBack,
  onPlaced,
}: {
  onBack: () => void;
  onPlaced: (order: Order) => void;
}) {
  const cart = useCart();

  async function placeOrder() {
    const items: OrderLineItem[] = cart.lines.map((l) => ({
      id: l.item.id,
      name: l.item.name,
      priceCents: l.item.priceCents,
      qty: l.qty,
    }));

    // Tip is part of the order at creation — MRD-1 / PRD-1.2.
    const order = createOrder({
      restaurant: "Nonna's Kitchen",
      items,
      deliveryFeeCents: cart.deliveryFeeCents,
      taxCents: cart.taxCents,
      tipAmountCents: cart.tipAmountCents,
    });

    // BEFORE: charge food + tip together, right now.
    await paymentService.processTipAtCheckout(order);
    notificationService.sendOrderConfirmation(order);

    onPlaced(order);
  }

  return (
    <div className="checkout-layout">
      <div>
        <button className="link-btn" onClick={onBack}>
          ← Back to menu
        </button>
        <h2>Checkout</h2>

        <section className="card">
          <h3>Delivery to</h3>
          <p className="muted">128 Market St, Apt 4B · ETA 25–35 min</p>
        </section>

        <section className="card">
          <CheckoutTipSelector />
        </section>

        <section className="card">
          <h3>Payment</h3>
          <p className="muted">Visa •••• 4242 — charged when you place the order</p>
        </section>
      </div>

      <aside>
        <OrderSummary />
        <button
          className="primary-btn primary-btn--lg"
          onClick={placeOrder}
          disabled={cart.lines.length === 0}
        >
          Place order
        </button>
        <p className="fineprint">
          Your card is charged now for food, fees, tax, and tip.
        </p>
      </aside>
    </div>
  );
}
