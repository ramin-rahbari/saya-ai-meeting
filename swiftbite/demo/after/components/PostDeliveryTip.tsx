// SwiftBite — Post-delivery tip screen (NEW in tip-after-delivery)
// Traceability: PRD-1.1' (tip selector moved post-delivery), US-101', MRD-1'

import { useState } from "react";
import { addTip, type Order } from "@/models/OrderModel";
import { paymentService } from "@/services/PaymentService";
import { notificationService } from "@/services/NotificationService";
import { receiptGenerator } from "@/services/ReceiptGenerator";

const TIP_PRESETS = [0.15, 0.2, 0.25];

export function PostDeliveryTip({
  order,
  onDone,
}: {
  order: Order;
  onDone: () => void;
}) {
  const [tipped, setTipped] = useState<Order | null>(null);
  const [selected, setSelected] = useState<number | null>(0.2);
  const [custom, setCustom] = useState("");

  function tipCentsFor(): number {
    if (selected === null) {
      const dollars = parseFloat(custom);
      return Number.isFinite(dollars) ? Math.round(dollars * 100) : 0;
    }
    return Math.round(order.subtotalCents * selected);
  }

  async function submitTip() {
    const tip = tipCentsFor();
    await paymentService.captureTipAfterDelivery(order, tip);
    const updated = addTip(order, tip);
    notificationService.sendTipConfirmation(updated);
    setTipped(updated);
  }

  if (tipped) {
    const receipt = receiptGenerator.render(tipped);
    return (
      <div className="confirm-layout">
        <div className="confirm-card">
          <div className="confirm-check">★</div>
          <h2>Thanks for tipping!</h2>
          <p className="muted">
            Your driver for order {tipped.id} received{" "}
            <strong>${(tipped.tipAmountCents / 100).toFixed(2)}</strong>.
          </p>
          <div className="receipt">
            <h3>Final receipt</h3>
            {receipt.map((line) => (
              <div
                key={line.label}
                className={`receipt__row ${line.emphasis ? "receipt__row--total" : ""} ${
                  line.label.startsWith("Driver Tip") ? "receipt__row--tip" : ""
                }`}
              >
                <span>{line.label}</span>
                <span>{line.value}</span>
              </div>
            ))}
          </div>
          <button className="primary-btn" onClick={onDone}>
            Back to start
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="confirm-layout">
      <div className="confirm-card">
        <div className="delivered-badge">🛵 Delivered</div>
        <h2>How was your delivery?</h2>
        <p className="muted">
          Order {order.id} arrived. Add a tip for your driver based on the service.
        </p>

        <div className="tip-selector tip-selector--post">
          <div className="tip-selector__row">
            {TIP_PRESETS.map((p) => (
              <button
                key={p}
                className={`tip-btn ${selected === p ? "tip-btn--active" : ""}`}
                onClick={() => {
                  setSelected(p);
                  setCustom("");
                }}
              >
                {Math.round(p * 100)}%
                <span className="tip-btn__amt">
                  ${((order.subtotalCents * p) / 100).toFixed(2)}
                </span>
              </button>
            ))}
            <div className={`tip-custom ${selected === null ? "tip-custom--active" : ""}`}>
              <span>$</span>
              <input
                inputMode="decimal"
                placeholder="Custom"
                value={custom}
                onChange={(e) => {
                  setCustom(e.target.value);
                  setSelected(null);
                }}
              />
            </div>
          </div>
          <p className="tip-selector__note">
            100% of your tip goes to your driver. You're tipping after delivery,
            for the service you actually received.
          </p>
        </div>

        <button className="primary-btn primary-btn--lg" onClick={submitTip}>
          Add tip · ${(tipCentsFor() / 100).toFixed(2)}
        </button>
        <button className="link-btn" onClick={onDone}>
          No tip this time
        </button>
      </div>
    </div>
  );
}
