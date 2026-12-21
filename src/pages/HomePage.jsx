import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import ProductList from "../components/ProductList";

export default function HomePage({
  products,
  isLoading,
  error,
  searchText,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}) {
  if (isLoading) {
    return <p className="empty-message">กำลังโหลดสินค้า...</p>;
  }

  if (error) {
    return <p className="empty-message">เกิดข้อผิดพลาด: {error}</p>;
  }

  return (
    <>
      <SearchBar searchText={searchText} onSearchChange={onSearchChange} />
      <CategoryFilter
        products={products}
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
      />
      <ProductList
        products={products}
        searchText={searchText}
        selectedCategory={selectedCategory}
      />
    </>
  );
}