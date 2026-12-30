"use client";

import { create } from "zustand";
import { authService, type AuthResponse, type AuthUser } from "@/services/authService";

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

export const useAuthStore = create<AuthState>((set, get) => {
  async function signIn(request: () => Promise<AuthResponse>): Promise<AuthUser> {
    if (get().isLoading) throw new Error("A sign-in is already in progress.");
    set({ isLoading: true, error: null });
    try {
      const { accessToken, user } = await request();
      if (!user?.id || !accessToken) throw new Error("Sign-in did not return a session.");
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("user", JSON.stringify(user));
      set({ user, accessToken, isAuthenticated: true, isLoading: false, error: null });
      return user;
    } catch (error) {
      set({ isLoading: false, error: error instanceof Error ? error.message : "Unable to sign in" });
      throw error;
    }
  }

  return {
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

    login: (credentials) => signIn(() => authService.login(credentials)),
    signup: (userData) => signIn(() => authService.signup(userData)),

    fetchCurrentUser: async () => {
      const token = typeof window === "undefined" ? null : localStorage.getItem("accessToken");
      if (!token) return null;
      try {
        const data = await authService.getCurrentUser(token);
        if (localStorage.getItem("accessToken") !== token) return null;
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
          set({ user: data.user, accessToken: token, isAuthenticated: true });
        }
        return data.user || null;
      } catch {
        if (localStorage.getItem("accessToken") !== token) return null;
        localStorage.removeItem("accessToken");
        localStorage.removeItem("user");
        set({ user: null, accessToken: null, isAuthenticated: false });
        return null;
      }
    },

    logout: async () => {
      try {
        await authService.logout();
      } finally {
        set({ user: null, accessToken: null, isAuthenticated: false, error: null });
      }
    },

    clearError: () => set({ error: null }),
  };
});
