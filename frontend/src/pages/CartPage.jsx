import Cart from "../components/Cart";
import { useAuthStore } from "../stores/authStore";

const CartPage = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
        Shopping Cart
      </h1>

      {!isAuthenticated && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-3 sm:p-4 mb-4 sm:mb-6 rounded">
          <p className="text-blue-700 text-sm sm:text-base">
            💡 <strong>Guest User:</strong> Your cart is stored locally. Login
            to sync your cart across devices!
          </p>
        </div>
      )}

      <Cart />
    </div>
  );
};

export default CartPage;
