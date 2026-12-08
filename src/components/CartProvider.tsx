"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/lib/products";
import { getKitProduct } from "@/lib/kits";

/** Current catalog price for a cart slug, or undefined if it's no longer sold. */
function currentPrice(slug: string): number | undefined {
  return (getProduct(slug) ?? getKitProduct(slug))?.price;
}

/** Re-prices saved cart lines from the catalog so the cart always matches what checkout charges. */
function refreshPrices(items: CartItem[]): CartItem[] {
  return items.flatMap((i) => {
    const price = currentPrice(i.slug);
    return price === undefined ? [] : [{ ...i, price }];
  });
}

export interface CartItem {
  slug: string;
  name: string;
  price: number;
  image: string;
  color: string;
  material: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  setQuantity: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  /** Last item added, used for the "added to cart" toast */
  toast: { name: string; at: number } | null;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "morphr-cart-v1";

export const itemKey = (i: Pick<CartItem, "slug" | "color" | "material">) =>
  `${i.slug}|${i.color}|${i.material}`;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<{ name: string; at: number } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(refreshPrices(JSON.parse(raw)));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const add = useCallback((item: Omit<CartItem, "quantity">, qty = 1) => {
    setItems((prev) => {
      const key = itemKey(item);
      const existing = prev.find((p) => itemKey(p) === key);
      if (existing) {
        return prev.map((p) =>
          itemKey(p) === key ? { ...p, price: item.price, quantity: Math.min(20, p.quantity + qty) } : p,
        );
      }
      return [...prev, { ...item, quantity: qty }];
    });
    setToast({ name: item.name, at: Date.now() });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const setQuantity = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      prev.map((p) => (itemKey(p) === key ? { ...p, quantity: Math.max(1, Math.min(20, qty)) } : p)),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setItems((prev) => prev.filter((p) => itemKey(p) !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      ready,
      count: items.reduce((n, i) => n + i.quantity, 0),
      subtotal: items.reduce((s, i) => s + i.price * i.quantity, 0),
      add,
      setQuantity,
      remove,
      clear,
      toast,
      dismissToast,
    }),
    [items, ready, add, setQuantity, remove, clear, toast, dismissToast],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
