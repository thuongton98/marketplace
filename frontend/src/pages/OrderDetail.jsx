import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useOrder } from "../hooks";

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { order, loading, error, loadOrder, getStatusColor, getStatusIcon } =
    useOrder(id);

  useEffect(() => {
    loadOrder();
  }, [id, loadOrder]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-16">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-xl text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded mb-6">
          {error || "Order not found"}
        </div>
        <button onClick={() => navigate("/orders")} className="btn btn-primary">
          Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <button
        onClick={() => navigate("/orders")}
        className="btn btn-secondary mb-4 sm:mb-6"
      >
        ← Back to Orders
      </button>

      {/* Order Success Message */}
      {order.status === "pending" && (
        <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded">
          <div className="flex items-start">
            <span className="text-2xl mr-3">🎉</span>
            <div>
              <h3 className="text-lg font-bold text-green-800 mb-1">
                Order Placed Successfully!
              </h3>
              <p className="text-green-700 text-sm">
                Thank you for your order. We'll send you a confirmation email
                shortly.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Header */}
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Order #{order.orderNumber || order.id}
                </h1>
                <p className="text-sm text-gray-500">
                  Placed on {new Date(order.createdAt).toLocaleDateString()} at{" "}
                  {new Date(order.createdAt).toLocaleTimeString()}
                </p>
              </div>
              <span
                className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${getStatusColor(
                  order.status
                )}`}
              >
                {getStatusIcon(order.status)} {order.status.toUpperCase()}
              </span>
            </div>

            {/* Order Timeline */}
            <div className="mt-6 border-t border-gray-200 pt-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">
                Order Status
              </h3>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold mr-3">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Order Placed</p>
                    <p className="text-gray-500 text-xs">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                {["processing", "shipped", "delivered"].includes(
                  order.status
                ) && (
                  <div className="flex items-center text-sm">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold mr-3">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Processing</p>
                    </div>
                  </div>
                )}
                {["shipped", "delivered"].includes(order.status) && (
                  <div className="flex items-center text-sm">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold mr-3">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Shipped</p>
                    </div>
                  </div>
                )}
                {order.status === "delivered" && (
                  <div className="flex items-center text-sm">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold mr-3">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Delivered</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Order Items
            </h2>
            <div className="space-y-4">
              {order.items?.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-4 border-b border-gray-200 last:border-0"
                >
                  <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                    <div className="w-full h-full flex items-center justify-center text-3xl">
                      📦
                    </div>
                  </div>

                  <div className="flex-grow min-w-0">
                    <Link
                      to={`/products/${item.productId}`}
                      className="font-semibold text-gray-900 hover:text-indigo-600 block mb-1"
                    >
                      {item.name || "Product"}
                    </Link>
                    <p className="text-sm text-gray-600">
                      Quantity: {item.quantity}
                    </p>
                    <p className="text-sm text-gray-600">
                      Price: ${item.price.toFixed(2)} each
                    </p>
                  </div>

                  <div className="text-left sm:text-right flex-shrink-0">
                    <p className="font-bold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 space-y-6 sticky top-20">
            {/* Order Summary */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Order Summary
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">
                    ${order.subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {order.shipping === 0
                      ? "FREE"
                      : `$${order.shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">${order.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-indigo-600">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-sm font-bold text-gray-900 mb-2">
                Shipping Address
              </h3>
              <div className="text-sm text-gray-600">
                <p className="font-medium text-gray-900">
                  {order.shippingAddress?.fullName}
                </p>
                <p>
                  {order.shippingAddress?.street ||
                    order.shippingAddress?.address}
                </p>
                <p>
                  {order.shippingAddress?.city}, {order.shippingAddress?.state}{" "}
                  {order.shippingAddress?.zipCode}
                </p>
                <p>{order.shippingAddress?.country}</p>
                {(order.shippingAddress?.email ||
                  order.shippingAddress?.phone) && (
                  <p className="mt-2">
                    {order.shippingAddress?.email && (
                      <>📧 {order.shippingAddress.email}</>
                    )}
                    {order.shippingAddress?.email &&
                      order.shippingAddress?.phone && <br />}
                    {order.shippingAddress?.phone && (
                      <>📞 {order.shippingAddress.phone}</>
                    )}
                  </p>
                )}
              </div>
            </div>

            {/* Payment Method */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-sm font-bold text-gray-900 mb-2">
                Payment Method
              </h3>
              <p className="text-sm text-gray-600 capitalize">
                {order.paymentMethod?.replace("_", " ")}
              </p>
            </div>

            {/* Order Notes */}
            {order.notes && (
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-sm font-bold text-gray-900 mb-2">
                  Order Notes
                </h3>
                <p className="text-sm text-gray-600">{order.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
