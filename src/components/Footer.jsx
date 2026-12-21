import { useCart } from "../hooks/useCart";

export default function Footer() {
  const { cartCount } = useCart();
  const year = new Date().getFullYear();

  return (
    <footer>
      <p>ในตะกร้ามีสินค้า {cartCount} ชิ้น</p>
      <p>© {year} Fuzz box</p>
    </footer>
  );
}