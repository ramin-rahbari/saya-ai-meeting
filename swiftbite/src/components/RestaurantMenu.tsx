import { MENU, RESTAURANT } from "@/data/menu";
import { useCart } from "@/hooks/useCart";

function fmt(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function RestaurantMenu({ onCheckout }: { onCheckout: () => void }) {
  const { lines, add, remove, subtotalCents } = useCart();
  const itemCount = lines.reduce((n, l) => n + l.qty, 0);

  return (
    <div className="menu-layout">
      <div>
        <div className="restaurant-head">
          <div className="restaurant-emoji">🍝</div>
          <div>
            <h2>{RESTAURANT}</h2>
            <p>Italian · 25–35 min · $$ · ★ 4.8 (2,140)</p>
          </div>
        </div>

        <div className="menu-grid">
          {MENU.map((m) => {
            const line = lines.find((l) => l.item.id === m.id);
            return (
              <div className="menu-card" key={m.id}>
                <div className="menu-card__emoji">{m.emoji}</div>
                <div className="menu-card__body">
                  <div className="menu-card__name">{m.name}</div>
                  <div className="menu-card__desc">{m.desc}</div>
                  <div className="menu-card__price">{fmt(m.priceCents)}</div>
                </div>
                <div className="menu-card__actions">
                  {line ? (
                    <div className="qty">
                      <button onClick={() => remove(m.id)}>−</button>
                      <span>{line.qty}</span>
                      <button onClick={() => add(m)}>+</button>
                    </div>
                  ) : (
                    <button className="add-btn" onClick={() => add(m)}>
                      Add
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <aside className="cart-rail">
        <h3>Your order</h3>
        {lines.length === 0 ? (
          <p className="cart-empty">Add something delicious to get started.</p>
        ) : (
          <>
            <ul className="cart-lines">
              {lines.map((l) => (
                <li key={l.item.id}>
                  <span>
                    {l.qty}× {l.item.name}
                  </span>
                  <span>{fmt(l.item.priceCents * l.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span>{fmt(subtotalCents)}</span>
            </div>
            <button className="primary-btn" onClick={onCheckout}>
              Go to checkout · {itemCount} {itemCount === 1 ? "item" : "items"}
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
