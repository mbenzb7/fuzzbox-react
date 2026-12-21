export default function CategoryFilter({ products, selectedCategory, onCategoryChange }) {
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