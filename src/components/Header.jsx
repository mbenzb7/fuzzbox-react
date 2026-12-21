import { Link } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { cartCount } = useCart();
  const shopName = "Fuzz box";

  return (
    <header>
      <Link to="/" className="logo-link">
        <h1 className="logo">{shopName}</h1>
      </Link>
      <p>ร้านโมเดลและฟิกเกอร์ตัวเล็ก</p>
      <Link to="/cart" className="btn btn-primary">
        🛒 ตะกร้า ({cartCount})
      </Link>
    </header>
  );
}