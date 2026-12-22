import ProductCard from "./ProductCard";
import { useCart } from "../hooks/useCart";
import type { Product } from "../types";

type ProductListProps = {
  products: Product[];
  searchText: string;
  selectedCategory: string;
};

export default function ProductList({
  products,
  searchText,
  selectedCategory,
}: ProductListProps) {
  const { addToCart } = useCart();
  const text = searchText.toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchSearch =
      product.name.toLowerCase().includes(text) ||
      product.category.toLowerCase().includes(text);

    const matchCategory =
      selectedCategory === "ทั้งหมด" || product.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  if (filteredProducts.length === 0) {
    return (
      <main>
        <p className="empty-message">ไม่พบสินค้าที่ค้นหา</p>
      </main>
    );
  }

  return (
    <main className="product-grid">
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onAddToCart={() => addToCart(product)}
        />
      ))}
    </main>
  );
}