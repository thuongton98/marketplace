import { useState, useRef } from "react";
import { getOrders } from "../services/api";

export const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const ordersLoaded = useRef(false);

  const loadOrders = async () => {
    if (ordersLoaded.current) return;
    ordersLoaded.current = true;

    try {
      setLoading(true);
      const response = await getOrders();
      if (response.data.success) {
        setOrders(response.data.data || []);
      }
    } catch (err) {
      setError("Failed to load orders");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      processing: "bg-blue-100 text-blue-800",
      shipped: "bg-purple-100 text-purple-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: "⏳",
      processing: "📦",
      shipped: "🚚",
      delivered: "✅",
      cancelled: "❌",
    };
    return icons[status] || "📋";
  };

  return {
    orders,
    loading,
    error,
    loadOrders,
    getStatusColor,
    getStatusIcon,
  };
};
