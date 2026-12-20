"use client";

import { create } from "zustand";
import { authService, AuthUser } from "@/services/authService";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  hydrate: () => void;
  login: (credentials: { email: string; password: string }) => Promise<AuthUser>;
  signup: (userData: {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
  }) => Promise<AuthUser | null>;
  fetchCurrentUser: () => Promise<AuthUser | null>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  hydrate: () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("accessToken");
    const rawUser = localStorage.getItem("user");
    let parsedUser: AuthUser | null = null;
    if (rawUser && rawUser !== "undefined") {
      try {
        parsedUser = JSON.parse(rawUser) as AuthUser;
      } catch {
        localStorage.removeItem("user");
      }
    }
    set({
      accessToken: token,
      user: parsedUser,
      isAuthenticated: Boolean(token && parsedUser),
    });
  },

  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const data = await authService.login(credentials);
      if (typeof window !== "undefined" && data.accessToken && data.user) {
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("user", JSON.stringify(data.user));
      }
      set({
        user: data.user || null,
        accessToken: data.accessToken || null,
        isAuthenticated: Boolean(data.accessToken && data.user),
        isLoading: false,
        error: null,
      });
      if (!data.user) throw new Error("Login succeeded without user profile.");
      return data.user;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to login";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  signup: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const data = await authService.signup(userData);
      if (typeof window !== "undefined" && data.accessToken && data.user) {
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("user", JSON.stringify(data.user));
      }
      set({
        user: data.user || null,
        accessToken: data.accessToken || null,
        isAuthenticated: Boolean(data.accessToken && data.user),
        isLoading: false,
        error: null,
      });
      return data.user || null;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to create account";
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  fetchCurrentUser: async () => {
    if (typeof window === "undefined" || !localStorage.getItem("accessToken")) {
      return null;
    }
    try {
      const data = await authService.getCurrentUser();
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
        set({ user: data.user, isAuthenticated: true });
      }
      return data.user || null;
    } catch {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      set({ user: null, accessToken: null, isAuthenticated: false });
      return null;
    }
  },

  logout: async () => {
    await authService.logout();
    set({ user: null, accessToken: null, isAuthenticated: false, error: null });
  },

  clearError: () => set({ error: null }),
}));
