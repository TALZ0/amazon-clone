import { useEffect, useMemo, useRef, useState } from "react";

const STORAGE_KEY = "amazon-clone-cart";

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (line) =>
          line &&
          typeof line.id === "number" &&
          typeof line.qty === "number" &&
          line.qty >= 1
      )
      .map((line) => ({
        id: line.id,
        title: String(line.title ?? ""),
        price: Number(line.price) || 0,
        image: line.image ?? "",
        rating: Number(line.rating) || 0,
        qty: Math.max(1, Math.floor(line.qty)),
      }));
  } catch {
    return [];
  }
}

const useCart = () => {
  const [cart, setCart] = useState(loadCartFromStorage);
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const addToCart = (product) => {
    if (!product || typeof product.id !== "number") return;
    setCart((prev) => {
      const i = prev.findIndex((line) => line.id === product.id);
      if (i === -1) {
        return [
          ...prev,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            rating: product.rating,
            category: product.category,
            qty: 1,
          },
        ];
      }
      const next = [...prev];
      next[i] = { ...next[i], qty: next[i].qty + 1 };
      return next;
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((line) => line.id !== productId));
  };

  const updateQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((line) => {
          if (line.id !== productId) return line;
          const nextQty = line.qty + delta;
          if (nextQty <= 0) return null;
          return { ...line, qty: nextQty };
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const itemCount = useMemo(
    () => cart.reduce((sum, line) => sum + line.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, line) => sum + line.price * line.qty, 0),
    [cart]
  );

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    itemCount,
    subtotal,
    total: subtotal,
  };
};

export default useCart;
