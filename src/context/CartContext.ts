import { createContext } from "react";
import type { Product, CartItem } from "../types";

export type CartContextValue = {
  cart: CartItem[];
  cartCount: number;
  addToCart: (product: Product) => void;
  removeFromCart: (cartId: string) => void;
};

export const CartContext = createContext<CartContextValue | null>(null);