import { useState, useRef } from "react";
import { getOrder } from "../services/api";

export const useOrder = (id) => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const loadedOrderId = useRef(null);

  const loadOrder = async () => {
    if (loadedOrderId.current === id) return;
    loadedOrderId.current = id;

    try {
      setLoading(true);
      const response = await getOrder(id);
      if (response.data.success) {
        setOrder(response.data.data.order || response.data.data);
      }
    } catch (err) {
      setError("Failed to load order details");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
      processing: "bg-blue-100 text-blue-800 border-blue-300",
      shipped: "bg-purple-100 text-purple-800 border-purple-300",
      delivered: "bg-green-100 text-green-800 border-green-300",
      cancelled: "bg-red-100 text-red-800 border-red-300",
    };
    return colors[status] || "bg-gray-100 text-gray-800 border-gray-300";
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
    order,
    loading,
    error,
    loadOrder,
    getStatusColor,
    getStatusIcon,
  };
};
