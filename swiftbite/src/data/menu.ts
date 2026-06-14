export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  priceCents: number;
  emoji: string;
}

export const RESTAURANT = "Nonna's Kitchen";

export const MENU: MenuItem[] = [
  { id: "m1", name: "Margherita Pizza", desc: "San Marzano, fresh mozzarella, basil", priceCents: 1450, emoji: "🍕" },
  { id: "m2", name: "Truffle Pasta", desc: "Tagliatelle, black truffle, parmesan", priceCents: 1850, emoji: "🍝" },
  { id: "m3", name: "Caesar Salad", desc: "Romaine, anchovy dressing, croutons", priceCents: 1050, emoji: "🥗" },
  { id: "m4", name: "Garlic Knots", desc: "Six knots, roasted garlic butter", priceCents: 650, emoji: "🥖" },
  { id: "m5", name: "Tiramisu", desc: "Espresso-soaked ladyfingers, mascarpone", priceCents: 900, emoji: "🍰" },
  { id: "m6", name: "San Pellegrino", desc: "Sparkling, 500ml", priceCents: 400, emoji: "🥤" },
];

export const DELIVERY_FEE_CENTS = 399;
export const TAX_RATE = 0.0875;
