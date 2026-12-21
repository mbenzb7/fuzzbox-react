import { useState } from "react";
import { Routes, Route } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useProducts } from "./hooks/useProducts";

function App() {
  const { products, isLoading, error } = useProducts();

  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");

  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              products={products}
              isLoading={isLoading}
              error={error}
              searchText={searchText}
              onSearchChange={setSearchText}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetailPage
              products={products}
              isLoading={isLoading}
              error={error}
            />
          }
        />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;