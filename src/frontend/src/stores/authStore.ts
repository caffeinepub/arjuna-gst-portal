import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GSTRole } from "../backend";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  gstin?: string;
  pan?: string;
  role: GSTRole;
  address?: string;
  businessName?: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  role: GSTRole | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  updateProfile: (updates: Partial<AuthUser>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      role: null,
      login: (user) => set({ user, isAuthenticated: true, role: user.role }),
      logout: () => set({ user: null, isAuthenticated: false, role: null }),
      updateProfile: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
    }),
    { name: "gst-auth" },
  ),
);
