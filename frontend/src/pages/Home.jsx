import { Link } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";

const Home = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            Welcome to Marketplace
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 text-indigo-100">
            Discover amazing products at great prices
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto sm:max-w-none">
            <Link
              to="/products"
              className="btn btn-large bg-white text-indigo-600 hover:bg-gray-100"
            >
              Browse Products
            </Link>
            {!isAuthenticated && (
              <Link
                to="/login"
                className="btn btn-large bg-indigo-700 text-white hover:bg-indigo-800"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="text-center p-6 sm:p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">🛍️</div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
              Wide Selection
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Browse through our extensive collection of products
            </p>
          </div>
          <div className="text-center p-6 sm:p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">💳</div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
              Secure Checkout
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Safe and secure payment processing
            </p>
          </div>
          <div className="text-center p-6 sm:p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow sm:col-span-2 md:col-span-1">
            <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">🚚</div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
              Fast Delivery
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Quick and reliable shipping to your doorstep
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
