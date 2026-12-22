import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import ProductList from "../components/ProductList";
import type { Product } from "../types";

type HomePageProps = {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  searchText: string;
  onSearchChange: (text: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
};

export default function HomePage({
  products,
  isLoading,
  error,
  searchText,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: HomePageProps) {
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