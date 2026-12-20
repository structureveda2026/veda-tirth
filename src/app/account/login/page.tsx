"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";

function DevoteeLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/account";

  const { user, isAuthenticated, isLoading, error, login, signup, hydrate, clearError } =
    useAuthStore();

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (isAuthenticated && user) {
      router.replace(redirectTarget);
    }
  }, [isAuthenticated, user, redirectTarget, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (mode === "login") {
      if (!email.trim() || !password) {
        toast.error("Please enter both email and password.");
        return;
      }
      try {
        const loggedInUser = await login({
          email: email.trim(),
          password,
        });
        toast.success(`Welcome back, ${loggedInUser.fullName}!`);
        router.push(redirectTarget);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Unable to login");
      }
      return;
    }

    if (!fullName.trim() || !email.trim() || !password) {
      toast.error("Full name, email, and password are required.");
      return;
    }
    try {
      await signup({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.replace(/\D/g, "").slice(-10) || undefined,
        password,
      });
      toast.success("Account created successfully!");
      router.push(redirectTarget);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to create account");
    }
  };

  if (isAuthenticated && user) {
    return (
      <div className="max-w-md mx-auto py-8 text-center space-y-3">
        <div className="p-4 rounded-xl bg-[#FFF8DB] border border-[#D9A441]/50 shadow-xs space-y-2">
          <CheckCircle2 className="w-6 h-6 text-[#166534] mx-auto" />
          <p className="text-[14px] text-[#111111] font-bold">
            Signed in as {user.fullName}
          </p>
          <p className="text-[12px] text-[#555555]">Redirecting to your dashboard...</p>
          <button
            type="button"
            onClick={() => router.replace(redirectTarget)}
            className="px-4 py-2 rounded-lg bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] text-[13px] font-semibold cursor-pointer"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-1 sm:py-3">

      <div className="rounded-[12px] bg-[#FFFFFF] border border-[#EAEAEA] shadow-[0_2px_8px_rgba(17,17,17,0.04)] overflow-hidden">
        {/* Compact Header */}
        <div className="bg-[#FFF8DB] text-[#111111] px-4 py-3.5 text-center border-b border-[#EAEAEA]">
          <div className="w-10 h-10 mx-auto mb-1.5 rounded-[10px] bg-[#FFD21F] text-[#111111] flex items-center justify-center font-bold text-[18px]">
            ॐ
          </div>
          <h2 className="text-[20px] leading-[26px] font-bold font-sans text-[#111111]">
            {mode === "login" ? "Devotee Login" : "Create Account"}
          </h2>
          <p className="text-[13px] text-[#555555] mt-0.5">
            {mode === "login"
              ? "Sign in with your VedaStructure email & password."
              : "Register to manage Gotras, bookings & orders."}
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 border-b border-[#EAEAEA] bg-[#FAF6F0] p-1 gap-1">
          <button
            type="button"
            onClick={() => {
              clearError();
              setMode("login");
            }}
            className={`py-2 rounded-lg text-[13px] font-semibold transition cursor-pointer ${
              mode === "login"
                ? "bg-white text-[#111111] shadow-xs"
                : "text-[#555555] hover:text-[#111111]"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              clearError();
              setMode("signup");
            }}
            className={`py-2 rounded-lg text-[13px] font-semibold transition cursor-pointer ${
              mode === "signup"
                ? "bg-white text-[#111111] shadow-xs"
                : "text-[#555555] hover:text-[#111111]"
            }`}
          >
            Sign Up
          </button>
        </div>

        <div className="p-4 sm:p-5">
          <form onSubmit={handleSubmit} className="space-y-3">
            {error && (
              <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-[12px] text-[#C62828] font-medium">
                {error}
              </div>
            )}

            {mode === "signup" && (
              <div>
                <label
                  htmlFor="auth-fullname"
                  className="block text-[13px] font-semibold text-[#111111] mb-1"
                >
                  Full Name *
                </label>
                <div className="flex items-center rounded-[10px] border border-[#EAEAEA] focus-within:border-[#111111] px-3 bg-white">
                  <User className="w-4 h-4 text-[#555555] shrink-0 mr-2" />
                  <input
                    id="auth-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full py-2 text-[14px] bg-transparent outline-none text-[#111111]"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-[13px] font-semibold text-[#111111] mb-1"
              >
                Email Address *
              </label>
              <div className="flex items-center rounded-[10px] border border-[#EAEAEA] focus-within:border-[#111111] px-3 bg-white">
                <Mail className="w-4 h-4 text-[#555555] shrink-0 mr-2" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full py-2 text-[14px] bg-transparent outline-none text-[#111111]"
                  autoFocus
                />
              </div>
            </div>

            {mode === "signup" && (
              <div>
                <label
                  htmlFor="auth-phone"
                  className="block text-[13px] font-semibold text-[#111111] mb-1"
                >
                  Mobile Number (Optional)
                </label>
                <div className="flex items-center rounded-[10px] border border-[#EAEAEA] focus-within:border-[#111111] px-3 bg-white">
                  <Phone className="w-4 h-4 text-[#555555] shrink-0 mr-2" />
                  <input
                    id="auth-phone"
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="10-digit mobile number"
                    className="w-full py-2 text-[14px] bg-transparent outline-none text-[#111111]"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="auth-password"
                className="block text-[13px] font-semibold text-[#111111] mb-1"
              >
                Password *
              </label>
              <div className="flex items-center rounded-[10px] border border-[#EAEAEA] focus-within:border-[#111111] px-3 bg-white">
                <Lock className="w-4 h-4 text-[#555555] shrink-0 mr-2" />
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full py-2 text-[14px] bg-transparent outline-none text-[#111111]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="p-1 text-[#555555] hover:text-[#111111] cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="px-3 py-2 rounded-[8px] bg-[#FFF8DB]/70 border border-[#EAEAEA] flex items-center gap-2 text-[12px] text-[#555555]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#111111] shrink-0" />
              <span>Authenticated securely with VedaStructure Account API.</span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[42px] py-2 px-4 rounded-[10px] text-[15px] font-semibold text-[#111111] bg-[#FFD21F] hover:bg-[#D9A441] disabled:opacity-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>
                {isLoading
                  ? mode === "login"
                    ? "Signing in..."
                    : "Creating account..."
                  : mode === "login"
                    ? "Login"
                    : "Create Account"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function DevoteeLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-md mx-auto py-8 text-center text-sm text-[#555555]">
          Loading login...
        </div>
      }
    >
      <DevoteeLoginContent />
    </Suspense>
  );
}
