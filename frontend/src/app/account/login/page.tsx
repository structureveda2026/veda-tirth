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
        <div className="mb-6 p-4 rounded-xl bg-[#FFF8DB] border border-[#D9A441]/50 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="text-[14px] text-[#111111] font-bold">
                  Currently Signed In as {devotee.fullName} (+91 {devotee.phone})
                </p>
                <p className="text-[14px] text-[#111111]">
                  Gotra: {devotee.primaryGotra} • Certified Yajman
                </p>
              </div>
            </div>
            <button
              onClick={() => router.push(redirectTarget)}
              className="px-3.5 py-1.5 rounded-lg bg-[#C62828] text-[#111111] hover:bg-[#5C1515] text-[14px] font-semibold whitespace-nowrap shadow-sm"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}

      {/* Main Login Card */}
      <div className="rounded-[12px] bg-[#FFFFFF] border border-[#EAEAEA] shadow-[0_2px_8px_rgba(17,17,17,0.04)] overflow-hidden">
        {/* Card Header */}
        <div className="bg-[#FFF8DB] text-[#111111] p-5 sm:p-6 text-center border-b border-[#EAEAEA]">
          <div className="w-12 h-12 mx-auto mb-2 rounded-[10px] bg-[#FFD21F] text-[#111111] flex items-center justify-center font-bold text-[20px]">
            ॐ
          </div>
          <h2 className="text-[24px] leading-[32px] font-bold font-sans text-[#111111] tracking-[-0.01em]">
            Login
          </h2>
          <p className="text-[14px] leading-[22px] text-[#555555] mt-1 max-w-sm mx-auto">
            Log in to manage family Gotras, review Puja videos, and track Prasad parcels.
          </p>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-7">
          {step === "phone" ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label
                  htmlFor="devotee-phone"
                  className="block text-[14px] font-semibold text-[#111111] mb-1.5"
                >
                  WhatsApp / Mobile Number
                </label>
                <div className="relative flex rounded-[10px] border border-[#EAEAEA] focus-within:border-[#111111] focus-within:ring-2 focus-within:ring-[#FFD21F]/50 bg-[#FFFFFF] transition-all">
                  <div className="flex items-center gap-1.5 px-3 py-2.5 bg-[#FFF8DB] border-r border-[#EAEAEA] text-[14px] font-semibold text-[#111111] rounded-l-[10px] shrink-0">
                    <span>+91</span>
                  </div>
                  <input
                    id="devotee-phone"
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full px-3 py-2.5 text-[16px] font-medium bg-transparent outline-none text-[#111111]"
                    autoFocus
                  />
                </div>
                <p className="text-[14px] text-[#555555] mt-1.5">
                  We will send a 6-digit OTP via WhatsApp / SMS.
                </p>
              </div>

              {/* Trust Promise */}
              <div className="p-3 rounded-[10px] bg-[#FFF8DB] border border-[#EAEAEA] flex items-start gap-2 text-[14px] text-[#555555]">
                <ShieldCheck className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                <p className="leading-[22px]">
                  <strong className="text-[#111111]">Privacy Promise:</strong> We only send Puja video proofs and dispatch updates via WhatsApp / SMS.
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={phone.replace(/\D/g, "").length !== 10}
                className="w-full min-h-[46px] py-2.5 px-4 rounded-[10px] text-[16px] font-semibold text-[#111111] bg-[#FFD21F] hover:bg-[#D9A441] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Send OTP</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Quick Demo Helper */}
              <div className="pt-3 border-t border-[#EAEAEA]">
                <button
                  type="button"
                  onClick={handleInstantDemoLogin}
                  disabled={isSubmitting}
                  className="w-full py-2 px-3 rounded-xl text-[14px] font-bold text-[#C62828] bg-[#FFF8DB] hover:bg-[#FFD21F] border border-[#D9A441]/60 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#555555]" />
                  <span>1-Click Demo Login (Rameshwar Sharma • कश्यप गोत्र)</span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#EAEAEA]">
                <div className="flex items-center gap-1 text-[14px] text-[#555555]">
                  <span>Code sent to:</span>
                  <strong className="text-[#111111]">+91 {phone}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("phone")}
                  className="inline-flex items-center gap-1 text-[14px] text-[#B33925] hover:underline font-semibold whitespace-nowrap"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Change Number</span>
                </button>
              </div>

              {/* 6 OTP digit inputs */}
              <div>
                <label className="block text-[14px] font-bold text-[#555555] uppercase tracking-wider mb-2">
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
                      className="w-10 sm:w-12 h-12 text-center text-lg font-bold rounded-xl border border-[#EAEAEA] focus:border-[#B33925] focus:ring-2 focus:ring-[#B33925]/20 bg-[#FFFFFF] outline-none text-[#111111] transition-all shadow-inner"
                    />
                  ))}
                </div>
              </div>

              {/* Demo Helper & Resend Timer */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[14px]">
                <button
                  type="button"
                  onClick={handleQuickFillDemo}
                  className="text-[#111111] hover:text-[#111111] font-semibold underline decoration-dotted whitespace-nowrap"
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
                  <span className="text-[#555555] whitespace-nowrap">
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
                  className="w-full py-2 px-3 rounded-xl text-[14px] font-bold text-[#C62828] bg-[#FFF8DB] hover:bg-[#FFF8DB] border border-[#D9A441]/50 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Sparkles className="w-3 h-3 text-[#555555]" />
                  <span>Skip with 1-Click Demo Profile</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Card Footer Trust Row */}
        <div className="bg-[#FAF5EC] px-5 py-3 border-t border-[#EAEAEA] flex items-center justify-center gap-4 text-[14px] text-[#555555]">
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
        <div className="max-w-xl mx-auto py-12 text-center text-[14px] text-[#555555]">
          Loading Sacred Access...
        </div>
      }
    >
      <DevoteeLoginContent />
    </Suspense>
  );
}
