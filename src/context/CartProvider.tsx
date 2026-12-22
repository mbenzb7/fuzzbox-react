import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { CartContext } from "./CartContext";
import type { CartContextValue } from "./CartContext";
import type { Product, CartItem } from "../types";

export default function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.length;

  function addToCart(product: Product) {
    const newItem: CartItem = { ...product, cartId: crypto.randomUUID() };
    setCart([...cart, newItem]);
  }

  function removeFromCart(cartId: string) {
    setCart(cart.filter((item) => item.cartId !== cartId));
  }

  const value: CartContextValue = { cart, cartCount, addToCart, removeFromCart };

  return <CartContext value={value}>{children}</CartContext>;
}