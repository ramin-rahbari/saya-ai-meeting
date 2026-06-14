// CHANGED (tip-after-delivery): new screen flow adds a post-delivery tip step.
// menu → checkout → confirmed → delivered/tip → start

import { useEffect, useState } from "react";
import { CartProvider, useCart } from "@/hooks/useCart";
import { RestaurantMenu } from "@/components/RestaurantMenu";
import { CheckoutPage } from "@/components/checkout/CheckoutPage";
import { OrderConfirmation } from "@/components/OrderConfirmation";
import { PostDeliveryTip } from "@/components/PostDeliveryTip";
import { notificationService } from "@/services/NotificationService";
import { demoCartLines, demoDeliveredOrder, getDemoScreen } from "@/demo/demoMode";
import type { Order } from "@/models/OrderModel";

type Screen = "menu" | "checkout" | "confirmed" | "tip";

function Shell() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [order, setOrder] = useState<Order | null>(null);
  const cart = useCart();

  useEffect(() => {
    const demo = getDemoScreen();
    if (demo === "checkout") {
      demoCartLines().forEach((l) => {
        for (let i = 0; i < l.qty; i++) cart.add(l.item);
      });
      setScreen("checkout");
    }
    if (demo === "tip") {
      setOrder(demoDeliveredOrder());
      setScreen("tip");
    }
  }, []);

  function reset() {
    cart.clear();
    setOrder(null);
    setScreen("menu");
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand__logo">🍔</span>
          <span className="brand__name">SwiftBite</span>
        </div>
        <div className="topbar__right">
          <span className="tip-model-tag tip-model-tag--after">
            Tipping: after delivery
          </span>
        </div>
      </header>

      <main className="content">
        {screen === "menu" && (
          <RestaurantMenu onCheckout={() => setScreen("checkout")} />
        )}
        {screen === "checkout" && (
          <CheckoutPage
            onBack={() => setScreen("menu")}
            onPlaced={(o) => {
              setOrder(o);
              setScreen("confirmed");
            }}
          />
        )}
        {screen === "confirmed" && order && (
          <OrderConfirmation
            order={order}
            onDelivered={() => {
              notificationService.sendTipRequest(order);
              setScreen("tip");
            }}
          />
        )}
        {screen === "tip" && order && (
          <PostDeliveryTip order={order} onDone={reset} />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Shell />
    </CartProvider>
  );
}
