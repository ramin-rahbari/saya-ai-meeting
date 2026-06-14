import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DELIVERY_FEE_CENTS, TAX_RATE, type MenuItem } from "@/data/menu";

export interface CartLine {
  item: MenuItem;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  tipAmountCents: number;
  subtotalCents: number;
  deliveryFeeCents: number;
  taxCents: number;
  add: (item: MenuItem) => void;
  remove: (id: string) => void;
  setTipAmount: (cents: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [tipAmountCents, setTipAmount] = useState(0);

  const subtotalCents = useMemo(
    () => lines.reduce((sum, l) => sum + l.item.priceCents * l.qty, 0),
    [lines]
  );

  const deliveryFeeCents = lines.length ? DELIVERY_FEE_CENTS : 0;
  const taxCents = Math.round(subtotalCents * TAX_RATE);

  function add(item: MenuItem) {
    setLines((prev) => {
      const found = prev.find((l) => l.item.id === item.id);
      if (found) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { item, qty: 1 }];
    });
  }

  function remove(id: string) {
    setLines((prev) =>
      prev
        .map((l) => (l.item.id === id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0)
    );
  }

  function clear() {
    setLines([]);
    setTipAmount(0);
  }

  const value: CartState = {
    lines,
    tipAmountCents,
    subtotalCents,
    deliveryFeeCents,
    taxCents,
    add,
    remove,
    setTipAmount,
    clear,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
