import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks";

const Products = () => {
  const {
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
  } = useProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Products
        </h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-3 sm:px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm sm:text-base"
          />
          <button type="submit" className="btn btn-primary px-4 sm:px-6">
            Search
          </button>
        </form>

        {/* Filters - Mobile Responsive */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* Category Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1">
            <label
              htmlFor="category"
              className="font-medium text-gray-700 text-sm sm:text-base whitespace-nowrap"
            >
              Category:
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => handleFilterChange("category", e.target.value)}
              className="w-full sm:flex-1 px-3 sm:px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm sm:text-base"
            >
              <option value="">All Categories</option>
              {categories?.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1">
            <label
              htmlFor="sort"
              className="font-medium text-gray-700 text-sm sm:text-base whitespace-nowrap"
            >
              Sort By:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => handleFilterChange("sort", e.target.value)}
              className="w-full sm:flex-1 px-3 sm:px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm sm:text-base"
            >
              <option value="">Default</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A-Z</option>
              <option value="name_desc">Name: Z-A</option>
            </select>
          </div>
        </div>
      </div>

      {loading && (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-xl text-gray-600">Loading products...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Product Count & Pagination Info */}
          <div className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-sm sm:text-base text-gray-600">
            <div>
              Showing{" "}
              {products.length > 0
                ? (pagination.page - 1) * pagination.limit + 1
                : 0}{" "}
              - {Math.min(pagination.page * pagination.limit, pagination.total)}{" "}
              of {pagination.total} products
            </div>
            <div className="text-xs sm:text-sm">
              Page {pagination.page} of {pagination.pages}
            </div>
          </div>

          {products.length > 0 ? (
            <>
              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination Controls - Always show for consistency */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
                {/* Previous Button */}
                <button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                  className="btn btn-secondary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>

                {/* Page Numbers */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {getPageNumbers().map((page, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        typeof page === "number" && handlePageChange(page)
                      }
                      disabled={page === "..." || pagination.pages === 1}
                      className={`
                        min-w-[40px] h-10 px-3 rounded-md font-medium transition-colors
                        ${
                          page === pagination.page
                            ? "bg-indigo-600 text-white"
                            : page === "..."
                            ? "cursor-default text-gray-400"
                            : pagination.pages === 1
                            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                            : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                        }
                      `}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.pages}
                  className="btn btn-secondary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl text-gray-600">No products found.</p>
              <p className="text-sm text-gray-500 mt-2">
                Try adjusting your filters or search terms
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Products;
