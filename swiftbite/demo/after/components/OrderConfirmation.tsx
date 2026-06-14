// CHANGED (tip-after-delivery): no "tip charged" note. Confirmation now leads to a
// delivery step, after which the customer is invited to tip. Traceability: UX-CONFIRM'

import type { Order } from "@/models/OrderModel";
import { receiptGenerator } from "@/services/ReceiptGenerator";

export function OrderConfirmation({
  order,
  onDelivered,
}: {
  order: Order;
  onDelivered: () => void;
}) {
  const receipt = receiptGenerator.render(order);

  return (
    <div className="confirm-layout">
      <div className="confirm-card">
        <div className="confirm-check">✓</div>
        <h2>Order {order.id} confirmed</h2>
        <p className="muted">
          {order.restaurant} is preparing your food. Estimated delivery 25–35 min.
        </p>

        <div className="receipt">
          <h3>Receipt</h3>
          {receipt.map((line) => (
            <div
              key={line.label}
              className={`receipt__row ${line.emphasis ? "receipt__row--total" : ""}`}
            >
              <span>{line.label}</span>
              <span>{line.value}</span>
            </div>
          ))}
        </div>

        <div className="confirm-note confirm-note--after">
          No tip was charged. You'll be invited to tip your driver once your order
          is delivered.
        </div>

        <button className="primary-btn" onClick={onDelivered}>
          Simulate delivery →
        </button>
      </div>
    </div>
  );
}
