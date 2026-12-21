import { useState, useEffect } from "react";

export function useProducts() {
  // ขั้นที่ 2: state 3 ตัว
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // ขั้นที่ 3: โหลดสินค้าครั้งเดียวตอนเริ่ม
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/products.json");

        if (!response.ok) {
          throw new Error("โหลดข้อมูลไม่สำเร็จ");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  // ขั้นที่ 4: ส่งข้อมูลออกไปให้คนเรียกใช้
  return { products, isLoading, error };
}