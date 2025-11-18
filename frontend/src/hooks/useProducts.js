import { useState, useEffect, useRef } from "react";
import { getProducts, getCategories } from "../services/api";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const categoriesLoaded = useRef(false);
  const productsLoadKey = useRef(null);

  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 1,
  });

  // Filters
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");

  // Load categories once on mount
  useEffect(() => {
    if (!categoriesLoaded.current) {
      categoriesLoaded.current = true;

      const loadCategories = async () => {
        try {
          const response = await getCategories();
          if (response.data.success) {
            setCategories(response.data.data);
          }
        } catch (err) {
          console.error("Failed to load categories:", err);
        }
      };
      loadCategories();
    }
  }, []);

  // Load products when filters change
  useEffect(() => {
    const currentKey = `${pagination.page}-${pagination.limit}-${selectedCategory}-${sortBy}-${searchTerm}`;

    if (productsLoadKey.current === currentKey) {
      return;
    }
    productsLoadKey.current = currentKey;

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = {
          page: pagination.page,
          limit: pagination.limit,
        };
        if (selectedCategory) params.category = selectedCategory;
        if (sortBy) params.sort = sortBy;
        if (searchTerm) params.search = searchTerm;

        const response = await getProducts(params);

        if (response.data.success) {
          setProducts(response.data.data.products || []);
          setPagination(response.data.data.pagination || { ...pagination });
        }
      } catch (err) {
        setError("Failed to load products. Please try again.");
        console.error("Error loading products:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [pagination.page, pagination.limit, selectedCategory, sortBy, searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.pages) {
      setPagination((prev) => ({ ...prev, page: newPage }));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFilterChange = (filterType, value) => {
    setPagination((prev) => ({ ...prev, page: 1 }));

    if (filterType === "category") {
      setSelectedCategory(value);
    } else if (filterType === "sort") {
      setSortBy(value);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    const currentPage = pagination.page;
    const totalPages = pagination.pages;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);

      if (start > 2) pages.push("...");
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      if (end < totalPages - 1) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  return {
    products,
    categories,
    loading,
    error,
    pagination,
    selectedCategory,
    searchTerm,
    sortBy,
    setSearchTerm,
    handleSearch,
    handlePageChange,
    handleFilterChange,
    getPageNumbers,
  };
};
