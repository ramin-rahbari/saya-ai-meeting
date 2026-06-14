import { useEffect, useState } from "react";
import { CartProvider, useCart } from "@/hooks/useCart";
import { RestaurantMenu } from "@/components/RestaurantMenu";
import { CheckoutPage } from "@/components/checkout/CheckoutPage";
import { OrderConfirmation } from "@/components/OrderConfirmation";
import { demoCartLines, demoConfirmedOrder, getDemoScreen } from "@/demo/demoMode";
import type { Order } from "@/models/OrderModel";

type Screen = "menu" | "checkout" | "confirmed";

function Shell() {
  // Synchronous init — first render already matches the demo URL so the
  // Figma capture script fires on the correct screen with no flash.
  const [screen, setScreen] = useState<Screen>(() => {
    const demo = getDemoScreen();
    if (demo === "checkout") return "checkout";
    if (demo === "confirmed") return "confirmed";
    return "menu";
  });
  const [order, setOrder] = useState<Order | null>(() => {
    if (getDemoScreen() === "confirmed") return demoConfirmedOrder();
    return null;
  });
  const cart = useCart();

  useEffect(() => {
    const demo = getDemoScreen();
    // Pre-fill cart for checkout and menu-with-cart demo screens
    if (demo === "checkout" || demo === "menu-cart") {
      demoCartLines().forEach((l) => {
        for (let i = 0; i < l.qty; i++) cart.add(l.item);
      });
    }
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand__logo">🍔</span>
          <span className="brand__name">SwiftBite</span>
        </div>
        <div className="topbar__right">
          <span className="tip-model-tag">Tipping: at checkout</span>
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
            onDone={() => {
              cart.clear();
              setOrder(null);
              setScreen("menu");
            }}
          />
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
