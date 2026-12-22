export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
};

export type CartItem = Product & {
  cartId: string;
};