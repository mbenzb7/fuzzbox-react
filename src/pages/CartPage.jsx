import { Link } from "react-router";
import Cart from "../components/Cart";
import { useCart } from "../hooks/useCart";

export default function CartPage() {
  const { cart, removeFromCart } = useCart();

  return (
    <>
      <Cart cart={cart} onRemove={removeFromCart} />
      <Link to="/" className="btn">← เลือกสินค้าต่อ</Link>
    </>
  );
}