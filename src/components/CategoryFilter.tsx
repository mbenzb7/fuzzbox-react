import type { Product } from "../types";

type CategoryFilterProps = {
  products: Product[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
};

export default function CategoryFilter({
  products,
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const categories = ["ทั้งหมด", ...new Set(products.map((p) => p.category))];

  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category}
          className={`btn ${selectedCategory === category ? "btn-primary" : ""}`}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}