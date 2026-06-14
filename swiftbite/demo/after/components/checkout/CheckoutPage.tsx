// SwiftBite — Checkout page
// CHANGED (tip-after-delivery): tip selector removed from checkout. Only food is
// authorized here. Traceability: PRD-1.1', US-102', ARCH-1'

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

    // Tip is no longer part of order creation — MRD-1' / PRD-1.1'.
    const order = createOrder({
      restaurant: "Nonna's Kitchen",
      items,
      deliveryFeeCents: cart.deliveryFeeCents,
      taxCents: cart.taxCents,
    });

    // AFTER: authorize food only; tip is captured after delivery.
    await paymentService.authorizeFoodAtCheckout(order);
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
          <div className="tip-selector__head">
            <span className="tip-selector__title">Tipping</span>
            <span className="tip-selector__badge tip-selector__badge--after">
              After delivery
            </span>
          </div>
          <p className="muted">
            Tip your driver after your food arrives, based on the service you got.
            Nothing tip-related is charged now.
          </p>
        </section>

        <section className="card">
          <h3>Payment</h3>
          <p className="muted">Visa •••• 4242 — charged now for food, fees, and tax only</p>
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
        <p className="fineprint">Tip happens after delivery.</p>
      </aside>
    </div>
  );
}
