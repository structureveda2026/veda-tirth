"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAccount } from "@/context/AccountContext";
import { toast } from "sonner";
import {
  Phone,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Edit2,
  CheckCircle2,
  Lock,
  Heart,
  KeyRound,
} from "lucide-react";
import { KalashIcon, DiyaIcon, OmIcon } from "@/components/icons/VedicIcons";

function DevoteeLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/account";

  const { isAuthenticated, devotee, login } = useAccount();

  // Form state
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(30);
  const [isResendActive, setIsResendActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Timer effect for 30s OTP resend countdown
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === "otp" && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setIsResendActive(true);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  // Handle phone submission
  const handleSendOtp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      toast.error("कृपया 10 अंकों का मान्य भारतीय मोबाइल नंबर दर्ज करें (Please enter a valid 10-digit Indian mobile number)");
      return;
    }
    setStep("otp");
    setCountdown(30);
    setIsResendActive(false);
    toast.success(`Auspicious OTP sent to +91 ${cleanPhone}`);
    setTimeout(() => {
      otpInputsRef.current[0]?.focus();
    }, 150);
  };

  // Handle OTP digit changes
  const handleOtpChange = (index: number, val: string) => {
    const digit = val.replace(/\D/g, "").slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    // Auto-advance
    if (digit && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  // Handle OTP auto-fill for demo testing
  const handleQuickFillDemo = () => {
    setOtp(["1", "2", "3", "4", "5", "6"]);
    toast.info("Demo OTP 123456 auto-filled");
  };

  // Verify and submit OTP
  const handleVerifyOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const otpCode = otp.join("");
    if (otpCode.length < 6) {
      toast.error("कृपया 6 अंकों का ओटीपी दर्ज करें (Please enter complete 6-digit OTP)");
      return;
    }

    setIsSubmitting(true);
    try {
      const success = await login(phone, otpCode);
      if (success) {
        toast.success("॥ हर हर महादेव ॥ Welcome to your sacred devotee dashboard!");
        router.push(redirectTarget);
      } else {
        toast.error("Invalid OTP or phone. Please verify and try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Instant 1-Click Demo Login
  const handleInstantDemoLogin = async () => {
    setIsSubmitting(true);
    try {
      await login("9876543210", "123456");
      toast.success("Signed in as Rameshwar Dayal Sharma (Demo Devotee)");
      router.push(redirectTarget);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Resend OTP handler
  const handleResendOtp = () => {
    if (!isResendActive) return;
    setCountdown(30);
    setIsResendActive(false);
    setOtp(["", "", "", "", "", ""]);
    toast.success("New Auspicious OTP dispatched via WhatsApp & SMS");
    otpInputsRef.current[0]?.focus();
  };

  return (
    <div className="max-w-xl mx-auto py-2 sm:py-6">
      {/* If already authenticated, show friendly notice */}
      {isAuthenticated && devotee && (
        <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-[#D9A441]/50 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="text-[13px] text-amber-950 font-bold">
                  Currently Signed In as {devotee.fullName} (+91 {devotee.phone})
                </p>
                <p className="text-[13px] text-amber-800">
                  Gotra: {devotee.primaryGotra} • Certified Yajman
                </p>
              </div>
            </div>
            <button
              onClick={() => router.push(redirectTarget)}
              className="px-3.5 py-1.5 rounded-lg bg-[#C62828] text-amber-100 hover:bg-[#5C1515] text-[13px] font-semibold whitespace-nowrap shadow-sm"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}

      {/* Main Login Card */}
      <div className="rounded-2xl bg-white border border-[#D9A441]/40 shadow-[0_8px_30px_rgba(122,27,27,0.08)] overflow-hidden">
        {/* Card Header */}
        <div className="bg-[#111111] via-[#C62828] to-[#4A0E0E] text-white p-5 sm:p-6 text-center relative">
          <div className="w-12 h-12 mx-auto mb-2 rounded-2xl bg-gradient-to-tr from-[#D9A441] to-amber-200 text-[#C62828] flex items-center justify-center font-bold text-xl shadow-md">
            ॐ
          </div>
          <h2 className="text-lg sm:text-xl font-bold font-sans text-amber-100 tracking-tight">
            Devotee Sacred Access • यजमान प्रवेश
          </h2>
          <p className="text-[13px] text-amber-200/80 mt-1 max-w-sm mx-auto">
            Log in to manage family Gotras, review consecrated Puja video proofs, track temple Prasad parcels, and download Gold-Foil certificates.
          </p>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-7">
          {step === "phone" ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label
                  htmlFor="devotee-phone"
                  className="block text-[13px] font-bold text-stone-700 uppercase tracking-wider mb-1.5"
                >
                  WhatsApp / Mobile Number (मोबाइल नंबर)
                </label>
                <div className="relative flex rounded-xl border border-stone-300 focus-within:border-[#B33925] focus-within:ring-2 focus-within:ring-[#B33925]/20 bg-[#FFFFFF] transition-all">
                  <div className="flex items-center gap-1.5 px-3 py-2.5 bg-stone-100 border-r border-stone-300 text-[13px] font-bold text-stone-700 rounded-l-xl shrink-0">
                    <span className="text-base">🇮🇳</span>
                    <span>+91</span>
                  </div>
                  <input
                    id="devotee-phone"
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter 10-digit mobile number (e.g. 9876543210)"
                    className="w-full px-3 py-2.5 text-sm font-medium bg-transparent outline-none text-[#111111]"
                    autoFocus
                  />
                </div>
                <p className="text-[13px] text-stone-500 mt-1.5">
                  We will send a 6-digit Auspicious Verification OTP via WhatsApp / SMS.
                </p>
              </div>

              {/* Devotional Trust Promise */}
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/70 flex items-start gap-2 text-[13px] text-amber-900">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed text-[13px]">
                  <strong>Sacred Privacy Promise:</strong> We only send consecrated sanctum video proofs & temple dispatch updates via WhatsApp / SMS. Zero spam.
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={phone.replace(/\D/g, "").length !== 10}
                className="w-full py-2.5 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#C62828] via-[#942718] to-[#B33925] hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Send Auspicious OTP (ओटीपी भेजें)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Quick Demo Helper */}
              <div className="pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={handleInstantDemoLogin}
                  disabled={isSubmitting}
                  className="w-full py-2 px-3 rounded-xl text-[13px] font-bold text-[#C62828] bg-amber-100/70 hover:bg-amber-200/80 border border-[#D9A441]/60 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                  <span>1-Click Demo Login (Rameshwar Sharma • कश्यप गोत्र)</span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <div className="flex items-center gap-1 text-[13px] text-stone-600">
                  <span>Code sent to:</span>
                  <strong className="text-stone-900">+91 {phone}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("phone")}
                  className="inline-flex items-center gap-1 text-[13px] text-[#B33925] hover:underline font-semibold whitespace-nowrap"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Change Number</span>
                </button>
              </div>

              {/* 6 OTP digit inputs */}
              <div>
                <label className="block text-[13px] font-bold text-stone-700 uppercase tracking-wider mb-2">
                  Enter 6-Digit Auspicious OTP (ओटीपी प्रविष्ट करें)
                </label>
                <div className="flex justify-between gap-1.5 sm:gap-2">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpInputsRef.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-10 sm:w-12 h-12 text-center text-lg font-bold rounded-xl border border-stone-300 focus:border-[#B33925] focus:ring-2 focus:ring-[#B33925]/20 bg-[#FFFFFF] outline-none text-[#111111] transition-all shadow-inner"
                    />
                  ))}
                </div>
              </div>

              {/* Demo Helper & Resend Timer */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px]">
                <button
                  type="button"
                  onClick={handleQuickFillDemo}
                  className="text-amber-800 hover:text-amber-950 font-semibold underline decoration-dotted whitespace-nowrap"
                >
                  Click to Auto-fill Demo OTP (123456)
                </button>

                {isResendActive ? (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="inline-flex items-center gap-1 text-[#B33925] font-bold hover:underline whitespace-nowrap"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Resend OTP (पुनः भेजें)</span>
                  </button>
                ) : (
                  <span className="text-stone-500 whitespace-nowrap">
                    Resend OTP in <strong>{countdown}s</strong>
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={otp.join("").length < 6 || isSubmitting}
                className="w-full py-2.5 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#C62828] via-[#942718] to-[#B33925] hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <KeyRound className="w-4 h-4" />
                <span>Verify & Enter Sacred Sanctuary (प्रवेश करें)</span>
              </button>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleInstantDemoLogin}
                  disabled={isSubmitting}
                  className="w-full py-2 px-3 rounded-xl text-[13px] font-bold text-[#C62828] bg-amber-50 hover:bg-amber-100 border border-[#D9A441]/50 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Sparkles className="w-3 h-3 text-amber-700" />
                  <span>Skip with 1-Click Demo Profile</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Card Footer Trust Row */}
        <div className="bg-[#FAF5EC] px-5 py-3 border-t border-stone-200/80 flex items-center justify-center gap-4 text-[13px] text-stone-600">
          <span className="inline-flex items-center gap-1">
            <Lock className="w-3 h-3 text-emerald-700" />
            256-Bit SSL Encrypted
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-700" />
            Vedic Sanctum Verified
          </span>
        </div>
      </div>
    </div>
  );
}

export default function DevoteeLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-xl mx-auto py-12 text-center text-[13px] text-stone-500">
          Loading Sacred Access...
        </div>
      }
    >
      <DevoteeLoginContent />
    </Suspense>
  );
}
