import { useState } from "react";
import { Link } from "react-router";
import type { Product } from "../types";

type ProductCardProps = Product & {
  onAddToCart: () => void;
};

export default function ProductCard({
  id,
  name,
  price,
  category,
  description,
  onAddToCart,
}: ProductCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [likes, setLikes] = useState(0);

  function handleToggle() {
    setIsOpen(!isOpen);
  }

  function handleLike() {
    setLikes(likes + 1);
  }

  return (
    <div className="card">
      <span className="card-category">{category}</span>
      <h2 className="card-title">
        <Link to={`/product/${id}`}>{name}</Link>
      </h2>
      <p className="card-price">฿{price}</p>

      {isOpen && <p className="card-description">{description}</p>}

      <div className="card-actions">
        <button className="btn btn-primary" onClick={onAddToCart}>
          ใส่ตะกร้า
        </button>
        <button className="btn" onClick={handleToggle}>
          {isOpen ? "ซ่อน" : "รายละเอียด"}
        </button>
        <button
          className={`btn btn-like ${likes > 0 ? "btn-liked" : ""}`}
          onClick={handleLike}
        >
          ❤️ {likes}
        </button>
      </div>
    </div>
  );
}