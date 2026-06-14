// CHANGED (tip-after-delivery): tip row removed from checkout summary; the total
// due now excludes the tip. Traceability: PRD-1.1', UX-SUMMARY'

import { useCart } from "@/hooks/useCart";

function fmt(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function OrderSummary() {
  const { subtotalCents, deliveryFeeCents, taxCents } = useCart();
  const total = subtotalCents + deliveryFeeCents + taxCents;

  return (
    <div className="summary">
      <h3>Order summary</h3>
      <div className="summary__row">
        <span>Subtotal</span>
        <span>{fmt(subtotalCents)}</span>
      </div>
      <div className="summary__row">
        <span>Delivery fee</span>
        <span>{fmt(deliveryFeeCents)}</span>
      </div>
      <div className="summary__row">
        <span>Tax</span>
        <span>{fmt(taxCents)}</span>
      </div>
      <div className="summary__row summary__row--total">
        <span>Total due now</span>
        <span>{fmt(total)}</span>
      </div>
      <p className="summary__note">You'll add a tip after your order is delivered.</p>
    </div>
  );
}
