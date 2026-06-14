import type { Order } from "@/models/OrderModel";
import { receiptGenerator } from "@/services/ReceiptGenerator";

export function OrderConfirmation({
  order,
  onDone,
}: {
  order: Order;
  onDone: () => void;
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
              className={`receipt__row ${
                line.emphasis ? "receipt__row--total" : ""
              } ${line.label === "Driver Tip" ? "receipt__row--tip" : ""}`}
            >
              <span>{line.label}</span>
              <span>{line.value}</span>
            </div>
          ))}
        </div>

        <div className="confirm-note">
          Your driver's tip of{" "}
          <strong>${(order.tipAmountCents / 100).toFixed(2)}</strong> was charged
          with this order, before delivery.
        </div>

        <button className="primary-btn" onClick={onDone}>
          Back to start
        </button>
      </div>
    </div>
  );
}
