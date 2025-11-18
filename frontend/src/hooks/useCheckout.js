import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createOrder } from "../services/api";
import { useAuthStore } from "../stores/authStore";
import { useCartStore } from "../stores/cartStore";

export const useCheckout = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());
  const cart = useCartStore((state) => state.cart);
  const getCartTotal = useCartStore((state) => state.getCartTotal);
  const clearCart = useCartStore((state) => state.clearCart);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.firstName + " " + user?.lastName || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "USA",
  });

  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [notes, setNotes] = useState("");

  const subtotal = getCartTotal();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const orderData = {
        items: cart.items.map((item) => ({
          productId: item.product?.id || item.productId,
          quantity: item.quantity,
          price: item.product?.price || item.price,
          name: item.product?.name || item.name,
        })),
        shippingAddress: shippingInfo,
        paymentMethod,
        notes,
        subtotal,
        shipping,
        tax,
        total,
      };

      console.log("Order data being sent:", orderData);

      const response = await createOrder(orderData);
      console.log("Create order response:", response.data);

      if (response.data.success) {
        await clearCart(isAuthenticated);
        toast.success("Order placed successfully!");

        const orderId = response.data.data.order?.id || response.data.data.id;
        if (orderId) {
          navigate(`/orders/${orderId}`);
        } else {
          console.error("Order ID not found in response:", response.data);
          toast.error(
            "Order created but redirect failed. Check your orders page."
          );
          navigate("/orders");
        }
      } else {
        throw new Error(response.data.message || "Failed to create order");
      }
    } catch (err) {
      console.error("Create order error:", err);
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Failed to create order. Please try again.";
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return {
    shippingInfo,
    paymentMethod,
    notes,
    loading,
    error,
    subtotal,
    shipping,
    tax,
    total,
    cart,
    isAuthenticated,
    setPaymentMethod,
    setNotes,
    handleInputChange,
    handleSubmitOrder,
  };
};
