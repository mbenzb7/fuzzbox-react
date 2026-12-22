import { useState, useEffect } from "react";
import type { Product } from "../types";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/products.json");

        if (!response.ok) {
          throw new Error("โหลดข้อมูลไม่สำเร็จ");
        }

        const data: Product[] = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ");
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  return { products, isLoading, error };
}