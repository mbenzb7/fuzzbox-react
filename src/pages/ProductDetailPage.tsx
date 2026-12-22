import { useParams, Link } from "react-router";
import { useCart } from "../hooks/useCart";
import type { Product } from "../types";

type ProductDetailPageProps = {
  products: Product[];
  isLoading: boolean;
  error: string | null;
};

export default function ProductDetailPage({
  products,
  isLoading,
  error,
}: ProductDetailPageProps) {
  const { id } = useParams();
  const { addToCart } = useCart();

  if (isLoading) {
    return <p className="empty-message">กำลังโหลดสินค้า...</p>;
  }

  if (error) {
    return <p className="empty-message">เกิดข้อผิดพลาด: {error}</p>;
  }

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="empty-message">
        <h2>ไม่พบสินค้านี้</h2>
        <p>
          <Link to="/">กลับหน้าแรก</Link>
        </p>
      </div>
    );
  }

  return (
    <article className="product-detail">
      <Link to="/" className="back-link">← กลับหน้าแรก</Link>

      <span className="card-category">{product.category}</span>
      <h2 className="product-detail-title">{product.name}</h2>
      <p className="card-price">฿{product.price}</p>
      <p className="product-detail-description">{product.description}</p>

      <button className="btn btn-primary" onClick={() => addToCart(product)}>
        ใส่ตะกร้า
      </button>
    </article>
  );
}