import axios from "axios";
import { useAuthStore } from "../stores/authStore";

const API_URL = "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests from Zustand store
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized errors
    if (error.response?.status === 401) {
      // Clear auth state
      useAuthStore.getState().logout();
      // Optional: redirect to login
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const login = (email, password) =>
  api.post("/auth/login", { email, password });

export const register = (userData) => api.post("/auth/register", userData);

export const getProfile = () => api.get("/auth/profile");

// Product APIs
export const getProducts = (params = {}) => api.get("/products", { params });

export const getProduct = (id) => api.get(`/products/${id}`);

// Cart APIs
export const getCart = () => api.get("/cart");

export const addToCart = (productId, quantity = 1) =>
  api.post("/cart", { productId, quantity });

export const updateCartItem = (productId, quantity) =>
  api.put(`/cart/${productId}`, { quantity });

export const removeFromCart = (productId) => api.delete(`/cart/${productId}`);

export const clearCart = () => api.delete("/cart");

// Category APIs
export const getCategories = () => api.get("/categories");

// Order APIs
export const getOrders = (params = {}) => api.get("/orders", { params });

export const getOrder = (id) => api.get(`/orders/${id}`);

export const createOrder = (orderData) => api.post("/orders", orderData);

export const updateOrderStatus = (id, status) =>
  api.put(`/orders/${id}/status`, { status });

export default api;
