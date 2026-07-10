import { create } from "zustand";
import { authService } from "@/services/auth.service";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
  isActive: boolean;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (data: Record<string, unknown>) => Promise<unknown>;
  register: (data: Record<string, unknown>) => Promise<unknown>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const res = (await authService.login(data)) as { user: User };
      set({ user: res.user, isAuthenticated: true, isLoading: false });
      return res;
    } catch (err: unknown) {
      const errorResponse = err as { response?: { data?: { error?: string } } };
      const message = errorResponse.response?.data?.error || "Login failed";
      set({ error: message, isLoading: false });
      throw new Error(message, { cause: err });
    }
  },

  register: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const res = await authService.register(data);
      set({ isLoading: false });
      return res;
    } catch (err: unknown) {
      const errorResponse = err as { response?: { data?: { error?: string } } };
      const message = errorResponse.response?.data?.error || "Registration failed";
      set({ error: message, isLoading: false });
      throw new Error(message, { cause: err });
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null });
    try {
      await authService.logout();
    } catch {
      // Even if backend fails, clear local auth session
    } finally {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = (await authService.getMe()) as { user: User };
      set({ user: res.user, isAuthenticated: true, isLoading: false });
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));
