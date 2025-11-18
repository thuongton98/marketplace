import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuthStore } from "../stores/authStore";
import { useCartStore } from "../stores/cartStore";
import { useProduct } from "../hooks";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());
  const addToCart = useCartStore((state) => state.addToCart);

  const { product, loading, error, loadProduct } = useProduct(id);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const handleAddToCart = async () => {
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      setTimeout(() => {
        navigate("/login", {
          state: { from: { pathname: `/products/${id}` } },
        });
      }, 1000);
      return;
    }

    setAddingToCart(true);

    try {
      const result = await addToCart(product, quantity, isAuthenticated);
      if (result.success) {
        toast.success(`Added ${quantity} ${product.name} to cart!`);
      } else {
        toast.error(result.message || "Failed to add to cart");
      }
    } catch (err) {
      toast.error("Something went wrong!");
    } finally {
      setAddingToCart(false);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="text-4xl mb-4">⏳</div>
        <p className="text-xl text-gray-600">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
          {error || "Product not found"}
        </div>
        <button
          onClick={() => navigate("/products")}
          className="btn btn-primary"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      <button
        onClick={() => navigate("/products")}
        className="btn btn-secondary mb-4 sm:mb-6"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Product Image */}
        <div className="bg-gray-100 rounded-lg overflow-hidden h-64 sm:h-80 lg:h-96">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl sm:text-9xl">
              📦
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-4 sm:space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
              {product.rating && (
                <div className="flex items-center">
                  <span className="text-yellow-500 mr-1">⭐</span>
                  <span className="font-medium">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="ml-1">({product.reviewCount} reviews)</span>
                </div>
              )}
              {product.brand && (
                <div className="font-medium">Brand: {product.brand}</div>
              )}
            </div>

            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="text-3xl sm:text-4xl font-bold text-indigo-600">
            ${product.price.toFixed(2)}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base">
            {product.stock > 0 ? (
              <>
                <span className="text-green-600 font-semibold">✓ In Stock</span>
                {product.stock < 10 && (
                  <span className="text-orange-600 font-medium">
                    - Only {product.stock} left!
                  </span>
                )}
              </>
            ) : (
              <span className="text-red-600 font-bold">Out of Stock</span>
            )}
          </div>

          {product.stock > 0 && (
            <div className="bg-gray-50 p-4 sm:p-6 rounded-lg space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <label className="font-medium text-gray-700 text-sm sm:text-base">
                  Quantity:
                </label>
                <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-md px-2">
                  <button
                    onClick={decreaseQuantity}
                    className="btn btn-small"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={increaseQuantity}
                    className="btn btn-small"
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="btn btn-primary btn-large w-full"
                disabled={addingToCart || product.stock === 0}
              >
                {addingToCart ? "Adding..." : "🛒 Add to Cart"}
              </button>
            </div>
          )}

          {product.specifications &&
            Object.keys(product.specifications).length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Specifications
                </h3>
                <ul className="space-y-2 text-sm sm:text-base">
                  {Object.entries(product.specifications).map(
                    ([key, value]) => (
                      <li key={key} className="flex flex-col sm:flex-row">
                        <strong className="text-gray-700 sm:w-1/3 mb-1 sm:mb-0">
                          {key}:
                        </strong>
                        <span className="text-gray-600 sm:flex-1">{value}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}

          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 sm:px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs sm:text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
