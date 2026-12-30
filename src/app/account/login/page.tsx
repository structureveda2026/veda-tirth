"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "@/store/useAuthStore";
import { FormField, inputBaseClass } from "@/components/page";
import VedaLoader from "@/components/VedaLoader";

function getLoginDestination(requestedPath: string | null): string {
  if (requestedPath && /^\/account\/(orders|addresses|family-gotra|support)$/.test(requestedPath)) return requestedPath;
  const pujaRoute = requestedPath?.match(/^\/puja-booking(?:\?puja=([a-z0-9]+(?:-[a-z0-9]+)*))?$/);
  if (pujaRoute) return pujaRoute[1] ? `/puja-booking?puja=${pujaRoute[1]}` : "/puja-booking";
  return "/account";
}

function DevoteeLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = getLoginDestination(searchParams.get("redirect"));
  const returningToPuja = redirectTarget.startsWith("/puja-booking");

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
        const loggedInUser = await login({ email: email.trim(), password });
        toast.success(`Welcome back, ${loggedInUser.fullName}!`);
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
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to create account");
    }
  };

  if (isAuthenticated && user) {
    return (
      <div className="max-w-md mx-auto py-8 text-center">
        <div className="rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-6 space-y-3">
          <CheckCircle2 className="w-8 h-8 text-[#166534] mx-auto" />
          <p className="font-veda-serif text-lg font-bold text-[#2A1A12]">
            Signed in as {user.fullName}
          </p>
          <p className="text-sm text-[#6B5A4A]">{returningToPuja ? "Returning to your puja enquiry…" : "Opening your account…"}</p>
          <button
            type="button"
            onClick={() => router.replace(redirectTarget)}
            className="min-h-[44px] px-5 rounded-full bg-[#7E0F15] text-white text-sm font-semibold"
          >
            {returningToPuja ? "Return to Puja Enquiry" : "Go to Dashboard"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] overflow-hidden shadow-[0_10px_30px_rgba(126,15,21,0.10)]">
        {/* Left: Sacred Kashi Welcome Panel */}
        <div className="lg:col-span-6 relative h-24 sm:h-32 lg:h-auto lg:min-h-[520px] flex flex-col justify-end lg:p-8 text-white overflow-hidden">
          <img
            src="/hero_kashi_ghat_sunset.jpg"
            alt="Kashi ghat temples at sunset"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#3A0609]/90 via-[#3A0609]/45 to-transparent"
          />
          <div className="hidden lg:block relative z-10 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F3D58A]">
              Veda Structure
            </p>
            <h2 className="font-veda-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              Welcome Back
            </h2>
            <p className="text-sm text-[#FFF3DA]/90 max-w-sm">
              Sign in to continue your spiritual journey — manage pujas, Sankalp videos, Gotra list, and prasad deliveries.
            </p>
          </div>
        </div>

        {/* Right: Login / Sign Up Form */}
        <div className="lg:col-span-6 p-6 sm:p-8 space-y-6 flex flex-col justify-center">
          <div className="text-center space-y-1">
            <h1 className="font-veda-serif text-2xl sm:text-3xl font-bold text-[#7E0F15]">
              {mode === "login" ? "Devotee Login" : "Create Account"}
            </h1>
            <p className="text-sm text-[#6B5A4A]">
              Access your pujas, Sankalp videos, Gotra list, and saved addresses.
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="grid grid-cols-2 p-1 rounded-full bg-[#FCECD2] border border-[#EBD1A7]">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                clearError();
              }}
              className={`min-h-[40px] rounded-full text-sm font-semibold transition-colors ${
                mode === "login" ? "bg-[#7E0F15] text-white shadow-sm" : "text-[#2A1A12]"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                clearError();
              }}
              className={`min-h-[40px] rounded-full text-sm font-semibold transition-colors ${
                mode === "signup" ? "bg-[#7E0F15] text-white shadow-sm" : "text-[#2A1A12]"
              }`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div role="alert" className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3 text-sm text-[#991B1B]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <>
                <FormField id="auth-name" label="Full Name" required>
                  <input
                    id="auth-name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className={inputBaseClass}
                  />
                </FormField>
                <FormField id="auth-phone" label="Phone Number (Optional)">
                  <input
                    id="auth-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className={inputBaseClass}
                  />
                </FormField>
              </>
            )}

            <FormField id="auth-email" label="Email Address" required>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputBaseClass}
              />
            </FormField>

            <FormField id="auth-password" label="Password" required>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className={`${inputBaseClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center text-[#6B5A4A] hover:text-[#7E0F15]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </FormField>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[48px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] disabled:opacity-60 text-white text-sm font-semibold shadow-[0_6px_16px_rgba(126,15,21,0.24)] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>{isLoading ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
          <div className="space-y-2 border-t border-[#EBD7B0] pt-4 text-center">
            <button
              type="button"
              disabled
              aria-describedby="google-sign-in-status"
              className="inline-flex min-h-[44px] w-full max-w-xs items-center justify-center gap-2 rounded-lg border border-[#EBD7B0] bg-[#FFFDF9] px-4 text-sm font-semibold text-[#5A4634]"
            >
              <span aria-hidden="true" className="text-base font-bold text-[#1759AC]">G</span>
              Continue with Google
            </button>
            <p id="google-sign-in-status" className="text-xs text-[#6B5A4A]">Google sign-in is unavailable.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DevoteeLoginPage() {
  return (
    <Suspense fallback={<VedaLoader size="md" label="Loading devotee account..." />}>
      <DevoteeLoginContent />
    </Suspense>
  );
}
