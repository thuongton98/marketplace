import { create } from "zustand";
import { persist } from "zustand/middleware";
import { login as loginAPI, getProfile } from "../services/api";
import { useCartStore } from "./cartStore";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      token: null,
      loading: true, // Start with loading = true to check auth on mount
      error: null,

      // Computed
      isAuthenticated: () => !!get().user && !!get().token,

      // Actions
      loadUser: async () => {
        try {
          const response = await getProfile();
          if (response.data.success) {
            set({ user: response.data.data, loading: false });
          } else {
            set({ loading: false });
          }
        } catch (err) {
          console.error("Failed to load user:", err);
          // Clear token if profile load fails
          set({ user: null, token: null, loading: false });
        }
      },

      login: async (email, password) => {
        try {
          set({ error: null, loading: true });
          const response = await loginAPI(email, password);

          if (response.data.success) {
            const { token, user } = response.data.data;
            // Store both token and user in Zustand store
            set({ token, user, error: null, loading: false });

            // Load cart after successful login
            const cartStore = useCartStore.getState();
            await cartStore.loadCart();

            return { success: true };
          }
        } catch (err) {
          const message = err.response?.data?.message || "Login failed";
          set({ error: message, loading: false });
          return { success: false, message };
        }
      },

      logout: () => {
        set({ user: null, token: null, error: null, loading: false });
        // Clear cart on logout
        const cartStore = useCartStore.getState();
        cartStore.clearCart(false); // Clear cart for guest user
      },

      // Initialize auth state from persisted token
      initialize: async () => {
        set({ loading: true }); // Ensure loading is true during initialization
        const { token } = get();
        if (token) {
          await get().loadUser();
        } else {
          set({ loading: false });
        }
      },
    }),
    {
      name: "auth-storage", // localStorage key
      partialize: (state) => ({
        // Only persist token, user will be loaded from API
        token: state.token,
      }),
    }
  )
);
