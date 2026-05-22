"use client";

import { create } from "zustand";
import { api, User } from "@/lib/api";

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  loadFromStorage: () => void;
  refreshTokens: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  refreshToken: null,
  loading: false,
  error: null,

  // C3 FIX: Removed mock auth fallback. Errors are shown to user.
  login: async (email: string, password: string) => {
    set({ loading: true, error: null });
    try {
      const data = await api.login(email, password);
      localStorage.setItem("token", data.access_token);
      const rt = data.refresh_token ?? null;
      if (rt) {
        localStorage.setItem("refresh_token", rt);
      }
      set({
        user: data.user,
        token: data.access_token,
        refreshToken: rt,
        loading: false,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      set({ loading: false, error: message });
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh_token");
    set({ user: null, token: null, refreshToken: null });
  },

  setUser: (user: User) => set({ user }),

  loadFromStorage: () => {
    const token = localStorage.getItem("token");
    const refreshToken = localStorage.getItem("refresh_token");
    if (token) {
      set({ token, refreshToken });
      api.getMe().then((user) => set({ user })).catch(() => {
        // Token expired — try refresh
        if (refreshToken) {
          get().refreshTokens().catch(() => {
            // Refresh also failed — force logout
            get().logout();
          });
        } else {
          get().logout();
        }
      });
    }
  },

  refreshTokens: async () => {
    const refreshToken = get().refreshToken || localStorage.getItem("refresh_token");
    if (!refreshToken) {
      get().logout();
      return;
    }
    try {
      const data = await api.refreshToken(refreshToken);
      localStorage.setItem("token", data.access_token);
      const newRt = data.refresh_token ?? null;
      if (newRt) {
        localStorage.setItem("refresh_token", newRt);
      }
      set({ token: data.access_token, refreshToken: newRt });
      const user = await api.getMe();
      set({ user });
    } catch {
      get().logout();
    }
  },
}));
