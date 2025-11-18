import { create } from "zustand";
import {
  getCart,
  addToCart as addToCartAPI,
  updateCartItem as updateCartItemAPI,
  removeFromCart as removeFromCartAPI,
  clearCart as clearCartAPI,
} from "../services/api";

export const useCartStore = create((set, get) => ({
  // State
  cart: { items: [] },
  loading: false,

  // Computed values
  getCartTotal: () => {
    const { cart } = get();
    return cart.items.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
  },

  getCartCount: () => {
    const { cart } = get();
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  },

  // Actions
  loadCart: async () => {
    try {
      set({ loading: true });
      const response = await getCart();
      if (response.data.success) {
        set({
          cart: { items: response.data.data.items || [] },
          loading: false,
        });
      }
    } catch (err) {
      console.error("Failed to load cart:", err);
      set({ loading: false });
    }
  },

  addToCart: async (product, quantity = 1, isAuthenticated) => {
    try {
      if (isAuthenticated) {
        const response = await addToCartAPI(product.id, quantity);
        if (response.data.success) {
          // Re-fetch cart to get updated items with product details
          await get().loadCart();
          return { success: true };
        }
      } else {
        // Local cart management
        const { cart } = get();
        const existingItem = cart.items.find(
          (item) => item.product.id === product.id
        );
        let newCart;

        if (existingItem) {
          newCart = {
            ...cart,
            items: cart.items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          };
        } else {
          newCart = {
            ...cart,
            items: [...cart.items, { product, quantity }],
          };
        }

        set({ cart: newCart });
        localStorage.setItem("cart", JSON.stringify(newCart));
        return { success: true };
      }
    } catch (err) {
      console.error("Failed to add to cart:", err);
      return { success: false, message: "Failed to add to cart" };
    }
  },

  updateQuantity: async (productId, quantity, isAuthenticated) => {
    if (quantity < 1) return;

    try {
      if (isAuthenticated) {
        const response = await updateCartItemAPI(productId, quantity);
        if (response.data.success) {
          await get().loadCart();
        }
      } else {
        const { cart } = get();
        const newCart = {
          ...cart,
          items: cart.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        };
        set({ cart: newCart });
        localStorage.setItem("cart", JSON.stringify(newCart));
      }
    } catch (err) {
      console.error("Failed to update cart:", err);
    }
  },

  removeItem: async (productId, isAuthenticated) => {
    try {
      if (isAuthenticated) {
        const response = await removeFromCartAPI(productId);
        if (response.data.success) {
          await get().loadCart();
        }
      } else {
        const { cart } = get();
        const newCart = {
          ...cart,
          items: cart.items.filter((item) => item.product.id !== productId),
        };
        set({ cart: newCart });
        localStorage.setItem("cart", JSON.stringify(newCart));
      }
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  },

  clearCart: async (isAuthenticated) => {
    try {
      if (isAuthenticated) {
        const response = await clearCartAPI();
        if (response.data.success) {
          set({ cart: { items: [] } });
        }
      } else {
        set({ cart: { items: [] } });
        localStorage.removeItem("cart");
      }
    } catch (err) {
      console.error("Failed to clear cart:", err);
    }
  },

  // Initialize cart
  initialize: async (isAuthenticated) => {
    if (isAuthenticated) {
      await get().loadCart();
    } else {
      // Load from localStorage for non-authenticated users
      const localCart = localStorage.getItem("cart");
      if (localCart) {
        set({ cart: JSON.parse(localCart) });
      }
    }
  },
}));
