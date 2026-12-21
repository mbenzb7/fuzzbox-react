import { useState, useEffect } from "react";
import { CartContext } from "./CartContext";

export default function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.length;

  function addToCart(product) {
    const newItem = { ...product, cartId: crypto.randomUUID() };
    setCart([...cart, newItem]);
  }

  function removeFromCart(cartId) {
    setCart(cart.filter((item) => item.cartId !== cartId));
  }

  const value = { cart, cartCount, addToCart, removeFromCart };

  return <CartContext value={value}>{children}</CartContext>;
}