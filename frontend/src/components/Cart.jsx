import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuthStore } from "../stores/authStore";
import { useCartStore } from "../stores/cartStore";

const Cart = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());
  const cart = useCartStore((state) => state.cart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const getCartTotal = useCartStore((state) => state.getCartTotal);

  const handleRemoveItem = async (productId, productName) => {
    await removeItem(productId, isAuthenticated);
    toast.success(`Removed ${productName} from cart`);
  };

  const handleClearCart = async () => {
    await clearCart(isAuthenticated);
    toast.success("Cart cleared successfully");
  };

  if (cart.items.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Your cart is empty
        </h2>
        <p className="text-gray-600">Add some products to get started!</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          Shopping Cart ({cart.items.length} items)
        </h2>
        <button
          onClick={handleClearCart}
          className="btn btn-danger w-full sm:w-auto"
        >
          Clear Cart
        </button>
      </div>

      {/* Cart Items */}
      <div className="space-y-4 mb-6">
        {cart.items.map((item) => (
          <div
            key={item.product.id}
            className="bg-white rounded-lg shadow-md p-3 sm:p-4"
          >
            {/* Mobile Layout (Vertical) */}
            <div className="flex flex-col sm:hidden gap-3">
              {/* Image & Title */}
              <div className="flex gap-3">
                <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                  {item.product.images && item.product.images.length > 0 ? (
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl">
                      📦
                    </div>
                  )}
                </div>
                <div className="flex-grow">
                  <h3 className="text-base font-semibold text-gray-900 line-clamp-2">
                    {item.product.name}
                  </h3>
                  <p className="text-indigo-600 font-bold text-lg">
                    ${item.product.price.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 bg-gray-100 rounded-md px-2 py-1">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        item.quantity - 1,
                        isAuthenticated
                      )
                    }
                    className="btn btn-small"
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="font-semibold w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        item.quantity + 1,
                        isAuthenticated
                      )
                    }
                    className="btn btn-small"
                    disabled={item.quantity >= item.product.stock}
                  >
                    +
                  </button>
                </div>

                <div className="text-lg font-bold text-gray-900">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>

              {/* Remove Button */}
              <button
                onClick={() =>
                  handleRemoveItem(item.product.id, item.product.name)
                }
                className="btn btn-danger btn-small w-full"
              >
                Remove
              </button>
            </div>

            {/* Desktop Layout (Horizontal) */}
            <div className="hidden sm:flex items-center gap-4">
              <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                {item.product.images && item.product.images.length > 0 ? (
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl">
                    📦
                  </div>
                )}
              </div>

              <div className="flex-grow min-w-0">
                <h3 className="text-lg font-semibold text-gray-900 truncate">
                  {item.product.name}
                </h3>
                <p className="text-indigo-600 font-bold">
                  ${item.product.price.toFixed(2)}
                </p>
              </div>

              <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
                <div className="flex items-center gap-2 bg-gray-100 rounded-md px-2">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        item.quantity - 1,
                        isAuthenticated
                      )
                    }
                    className="btn btn-small"
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="font-semibold w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product.id,
                        item.quantity + 1,
                        isAuthenticated
                      )
                    }
                    className="btn btn-small"
                    disabled={item.quantity >= item.product.stock}
                  >
                    +
                  </button>
                </div>

                <div className="text-lg font-bold text-gray-900 w-20 text-right">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>

                <button
                  onClick={() =>
                    handleRemoveItem(item.product.id, item.product.name)
                  }
                  className="btn btn-danger btn-small"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total & Checkout */}
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900">Total:</h3>
          <h3 className="text-xl sm:text-2xl font-bold text-indigo-600">
            ${getCartTotal().toFixed(2)}
          </h3>
        </div>
        {isAuthenticated ? (
          <Link
            to="/checkout"
            className="btn btn-primary btn-large w-full block text-center"
          >
            Proceed to Checkout
          </Link>
        ) : (
          <Link
            to="/login"
            className="btn btn-primary btn-large w-full block text-center"
          >
            Login to Checkout
          </Link>
        )}
      </div>
    </div>
  );
};

export default Cart;
