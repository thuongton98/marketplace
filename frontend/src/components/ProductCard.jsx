import { memo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuthStore } from "../stores/authStore";
import { useCartStore } from "../stores/cartStore";

const ProductCard = memo(({ product }) => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());
  const addToCart = useCartStore((state) => state.addToCart);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault(); // Prevent link navigation
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      setTimeout(() => {
        navigate("/login", {
          state: { from: { pathname: `/products/${product.id}` } },
        });
      }, 1000);
      return;
    }

    if (product.stock === 0) return;

    setAdding(true);
    try {
      const result = await addToCart(product, quantity, isAuthenticated);
      if (result.success) {
        toast.success(`Added ${quantity} ${product.name} to cart!`);
        setQuantity(1); // Reset quantity after adding
      } else {
        toast.error("Failed to add to cart");
      }
    } catch (err) {
      console.error("Failed to add to cart:", err);
      toast.error("Something went wrong!");
    } finally {
      setTimeout(() => setAdding(false), 800);
    }
  };

  const decreaseQuantity = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full group">
      <Link to={`/products/${product.id}`} className="flex flex-col flex-grow">
        <div className="relative h-48 bg-gray-100">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.parentElement.innerHTML = `
                  <div class="w-full h-full flex items-center justify-center text-6xl">
                    📦
                  </div>
                `;
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              📦
            </div>
          )}
        </div>

        <div className="p-4 flex flex-col">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>

          <div className="flex justify-between items-center mt-auto">
            <span className="text-2xl font-bold text-indigo-600">
              ${product.price.toFixed(2)}
            </span>
            {product.rating && (
              <span className="text-sm text-gray-600">
                ⭐ {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            )}
          </div>

          {product.stock < 10 && product.stock > 0 && (
            <span className="mt-2 text-xs text-orange-600 font-medium">
              Only {product.stock} left!
            </span>
          )}
          {product.stock === 0 && (
            <span className="mt-2 text-xs text-red-600 font-bold">
              Out of Stock
            </span>
          )}
        </div>
      </Link>

      {/* Quantity Selector & Add to Cart - Luôn ở dưới cùng */}
      <div className="px-4 pb-4 mt-auto space-y-2">
        {product.stock > 0 && (
          <div className="flex items-center justify-center gap-2 bg-gray-50 rounded-md p-2">
            <button
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
              className="w-8 h-8 flex items-center justify-center bg-white border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-gray-700"
            >
              −
            </button>
            <span className="font-semibold text-gray-900 min-w-[2rem] text-center">
              {quantity}
            </span>
            <button
              onClick={increaseQuantity}
              disabled={quantity >= product.stock}
              className="w-8 h-8 flex items-center justify-center bg-white border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-gray-700"
            >
              +
            </button>
          </div>
        )}

        <button
          onClick={handleAddToCart}
          disabled={adding || product.stock === 0}
          className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
            product.stock === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : adding
              ? "bg-green-500 text-white"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
        >
          {adding
            ? "✓ Added!"
            : product.stock === 0
            ? "Out of Stock"
            : "🛒 Add to Cart"}
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = "ProductCard";

export default ProductCard;
