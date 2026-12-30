import { getApiBaseUrl } from "@/services/prasadApi";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role?: string;
  isActive?: boolean;
  profileImage?: string | null;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: AuthUser;
  accessToken?: string;
}

type UserResponse = AuthResponse & { data?: AuthUser };

const getStoredToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("accessToken");
};

export const authService = {
  async login(credentials: { email: string; password: string }): Promise<AuthResponse> {
    const response = await fetch(`${getApiBaseUrl()}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const data = (await response.json()) as AuthResponse;
    if (!response.ok || !data?.success) {
      throw new Error(data?.message || "Unable to login");
    }
    return data;
  },

  async signup(userData: {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
  }): Promise<AuthResponse> {
    const response = await fetch(`${getApiBaseUrl()}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = (await response.json()) as AuthResponse;
    if (!response.ok || !data?.success) {
      throw new Error(data?.message || "Unable to create account");
    }
    return data;
  },

  async getCurrentUser(token = getStoredToken()): Promise<AuthResponse> {
    const response = await fetch(`${getApiBaseUrl()}/auth/me`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      cache: "no-store",
    });
    const data = (await response.json()) as UserResponse;
    if (!response.ok || !data?.success) {
      throw new Error(data?.message || "Session expired");
    }
    const user = data.data ?? data.user;
    if (!user?.id) throw new Error("Session returned no profile");
    return { ...data, user };
  },

  async logout(): Promise<void> {
    try {
      const token = getStoredToken();
      await fetch(`${getApiBaseUrl()}/auth/logout`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("user");
      }
    }
  },
};
