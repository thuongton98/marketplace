import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { useCartStore } from "../stores/cartStore";

const Navbar = memo(() => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());
  const logout = useAuthStore((state) => state.logout);

  // Subscribe directly to cart items to trigger re-render when cart changes
  const cart = useCartStore((state) => state.cart);
  const cartCount = cart.items.reduce(
    (count, item) => count + item.quantity,
    0
  );

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center text-xl sm:text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="hidden sm:inline">🛍️ Marketplace</span>
            <span className="sm:hidden">🛍️ Shop</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/products"
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Products
            </Link>

            {isAuthenticated && (
              <Link
                to="/cart"
                className="relative text-gray-700 hover:text-indigo-600 font-medium transition-colors"
              >
                🛒 Cart
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {isAuthenticated && (
              <Link
                to="/orders"
                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
              >
                📦 Orders
              </Link>
            )}

            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <span className="text-gray-700">👤 {user?.firstName}</span>
                <button onClick={logout} className="btn btn-secondary">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              <Link
                to="/products"
                className="px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md font-medium transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Products
              </Link>

              <Link
                to="/cart"
                className="px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md font-medium transition-colors flex items-center justify-between"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>🛒 Cart</span>
                {cartCount > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {isAuthenticated && (
                <Link
                  to="/orders"
                  className="px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  📦 Orders
                </Link>
              )}

              {isAuthenticated ? (
                <>
                  <div className="px-4 py-2 text-gray-700 border-t border-gray-200">
                    <span className="font-medium">👤 {user?.firstName}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="mx-4 btn btn-secondary text-center"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="mx-4 btn btn-primary text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
});

Navbar.displayName = "Navbar";

export default Navbar;
