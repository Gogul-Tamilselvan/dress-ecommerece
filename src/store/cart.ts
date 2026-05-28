import { useState, useEffect, useCallback } from "react";
import type { Product } from "@/data/products";

export type CartItem = {
  product: Product;
  quantity: number;
  size: string;
};

const CART_KEY = "aarambh_cart";

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

// Simple event bus for cross-component sync
const listeners = new Set<() => void>();
function notifyAll() {
  listeners.forEach((fn) => fn());
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    const refresh = () => setItems(loadCart());
    listeners.add(refresh);
    return () => { listeners.delete(refresh); };
  }, []);

  const addItem = useCallback((product: Product, size = "Free Size", qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      let next: CartItem[];
      if (idx >= 0) {
        next = prev.map((i, n) =>
          n === idx ? { ...i, quantity: i.quantity + qty } : i
        );
      } else {
        next = [...prev, { product, quantity: qty, size }];
      }
      saveCart(next);
      notifyAll();
      return next;
    });
  }, []);

  const removeItem = useCallback((productId: string, size: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => !(i.product.id === productId && i.size === size));
      saveCart(next);
      notifyAll();
      return next;
    });
  }, []);

  const updateQty = useCallback((productId: string, size: string, qty: number) => {
    setItems((prev) => {
      const next = qty <= 0
        ? prev.filter((i) => !(i.product.id === productId && i.size === size))
        : prev.map((i) =>
            i.product.id === productId && i.size === size ? { ...i, quantity: qty } : i
          );
      saveCart(next);
      notifyAll();
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    saveCart([]);
    notifyAll();
  }, []);

  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return { items, addItem, removeItem, updateQty, clearCart, total, count };
}
