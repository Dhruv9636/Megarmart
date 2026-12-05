import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "megamart_cart";

/* localStorage se cart load karo (safe parse) */
const loadCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(loadCart);

  /* Har change par localStorage sync */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  /* ---------- add: agar item pehle se hai to qty badhao ---------- */
  const addToCart = (product, quantity = 1) => {
    if (!product?.id) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          image: product.image,
          price: product.price, // INR mein (already converted)
          originalPrice: product.originalPrice,
          brand: product.brand,
          quantity,
        },
      ];
    });
  };

  /* ---------- remove ---------- */
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  /* ---------- qty set (0 ya kam par item hata do) ---------- */
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  /* ---------- derived values ---------- */
  const { totalItems, subtotal, totalSavings } = useMemo(() => {
    return cart.reduce(
      (acc, item) => {
        acc.totalItems += item.quantity;
        acc.subtotal += item.price * item.quantity;
        if (item.originalPrice) {
          acc.totalSavings +=
            (item.originalPrice - item.price) * item.quantity;
        }
        return acc;
      },
      { totalItems: 0, subtotal: 0, totalSavings: 0 }
    );
  }, [cart]);

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
    totalSavings,
    isInCart: (id) => cart.some((item) => item.id === id),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

/* Custom hook — component ke andar use karo */
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
};
