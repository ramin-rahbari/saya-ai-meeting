// SwiftBite — Checkout tip selector
// Traceability: PRD-1.1 (tip selector UI), US-101, MRD-1 (tip at order placement)

import { useState } from "react";
import { useCart } from "@/hooks/useCart";

const TIP_PRESETS = [0.15, 0.2, 0.25];

export function CheckoutTipSelector() {
  const { subtotalCents, setTipAmount } = useCart();
  const [selected, setSelected] = useState<number | "custom" | null>(0.2);
  const [custom, setCustom] = useState("");

  function applyTip(pct: number) {
    const tip = Math.round(subtotalCents * pct); // bound to checkout form — PRD-1.1
    setTipAmount(tip);
    setSelected(pct);
    setCustom("");
  }

  function applyCustom(value: string) {
    setCustom(value);
    setSelected("custom");
    const dollars = parseFloat(value);
    setTipAmount(Number.isFinite(dollars) ? Math.round(dollars * 100) : 0);
  }

  return (
    <div className="tip-selector">
      <div className="tip-selector__head">
        <span className="tip-selector__title">Add a tip for your driver</span>
        <span className="tip-selector__badge">Charged now, at checkout</span>
      </div>
      <div className="tip-selector__row">
        {TIP_PRESETS.map((p) => (
          <button
            key={p}
            className={`tip-btn ${selected === p ? "tip-btn--active" : ""}`}
            onClick={() => applyTip(p)}
          >
            {Math.round(p * 100)}%
            <span className="tip-btn__amt">
              ${((subtotalCents * p) / 100).toFixed(2)}
            </span>
          </button>
        ))}
        <div className={`tip-custom ${selected === "custom" ? "tip-custom--active" : ""}`}>
          <span>$</span>
          <input
            inputMode="decimal"
            placeholder="Custom"
            value={custom}
            onChange={(e) => applyCustom(e.target.value)}
          />
        </div>
      </div>
      <p className="tip-selector__note">
        100% of your tip goes to your driver. You're tipping before your order
        is prepared.
      </p>
    </div>
  );
}
