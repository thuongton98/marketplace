import { useState, useCallback, useRef } from "react";
import { getProduct } from "../services/api";

export const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const loadedProductId = useRef(null);

  const loadProduct = useCallback(async () => {
    if (loadedProductId.current === id) return;
    loadedProductId.current = id;

    try {
      setLoading(true);
      setError(null);
      const response = await getProduct(id);

      if (response.data.success) {
        setProduct(response.data.data);
      }
    } catch (err) {
      setError("Failed to load product details.");
      console.error("Error loading product:", err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  return {
    product,
    loading,
    error,
    loadProduct,
  };
};
