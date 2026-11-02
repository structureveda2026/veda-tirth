"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Flame } from "lucide-react";
import { DiyaIcon } from "@/components/icons/VedicIcons";
import { playTempleBell } from "@/lib/vedicAudio";

export default function HeroSection() {
  const [activeService, setActiveService] = useState<"prasad" | "puja">("prasad");
  const videoRef = useRef<HTMLVideoElement>(null);

  // Play video smoothly when active service changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [activeService]);

  return (
    <section className="relative overflow-hidden bg-[#180404] text-white pt-4 sm:pt-6 md:pt-7 pb-6 sm:pb-8 md:pb-10 border-b-2 border-[#D4AF37] shadow-2xl">
      {/* Real Spiritual Video Background: Hidden on mobile to avoid 300% stretched crop; Active on tablet/desktop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 hidden sm:block">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/hero_pandit_puja_source.jpg"
          className="w-full h-full object-cover opacity-95 scale-100 transition-opacity duration-700"
        >
          {/* Merged Continuous Video: Both Mandir Puja & Sacred Aarti Playing Back-to-Back */}
          <source src="/hero_pandit_puja_merged.mp4" type="video/mp4" />
          <source src="/hero_pandit_mandir_puja.mp4" type="video/mp4" />
          <source src="/hero_pandit_aarti_havan.mp4" type="video/mp4" />
        </video>
        {/* Light cinematic overlay: vivid video while keeping sacred text crisp & readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/65 pointer-events-none" />
      </div>

      {/* Background Sacred Yantra / Mandala Watermark */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:28px_28px]" />

      {/* Floating Diya Light Embers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="animate-diya-ember w-3 h-3 left-[15%] bottom-[10%] [animation-delay:0s]" />
        <div className="animate-diya-ember w-2 h-2 left-[28%] bottom-[20%] [animation-delay:2.5s]" />
        <div className="animate-diya-ember w-2.5 h-2.5 left-[45%] bottom-[15%] [animation-delay:4s]" />
        <div className="animate-diya-ember w-3 h-3 left-[70%] bottom-[25%] [animation-delay:1.2s]" />
        <div className="animate-diya-ember w-2 h-2 left-[85%] bottom-[12%] [animation-delay:3.8s]" />
      </div>

      {/* Royal Golden & Saffron Glow Highlights */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#D4AF37]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -left-32 w-[450px] h-[450px] bg-[#E65100]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-[450px] h-[450px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3.5 sm:space-y-4 md:space-y-4.5">
        
        {/* Top Inscription Pill & Real-Time Service Video Switcher */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-black/60 border border-[#D4AF37]/70 shadow-lg backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
            <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
            <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold text-amber-200 uppercase tracking-wider truncate sm:tracking-widest">
              पवित्र तीर्थ सेवा • 100% Mandir Authenticated • Live Daily Dispatch
            </span>
          </div>

          {/* Real Service Video Mode Toggles */}
          <div className="flex flex-wrap xs:flex-nowrap items-center justify-center max-w-full gap-1.5 sm:gap-2 p-1.5 bg-black/65 rounded-2xl border border-[#D4AF37]/60 shadow-xl backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                setActiveService("prasad");
                if (typeof window !== "undefined" && localStorage.getItem("vedatirth_sound") !== "false") {
                  playTempleBell();
                }
              }}
              className={`inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer min-h-[40px] sm:min-h-[44px] flex-1 xs:flex-none whitespace-nowrap ${
                activeService === "prasad"
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#3D0C0C] font-black shadow-md scale-102"
                  : "text-amber-200/80 hover:text-white"
              }`}
            >
              <DiyaIcon className="w-3.5 h-3.5 text-[#B8860B]" />
              <span>Consecrated Prasad Service</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveService("puja");
                if (typeof window !== "undefined" && localStorage.getItem("vedatirth_sound") !== "false") {
                  playTempleBell();
                }
              }}
              className={`inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer min-h-[40px] sm:min-h-[44px] flex-1 xs:flex-none whitespace-nowrap ${
                activeService === "puja"
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#3D0C0C] font-black shadow-md scale-102"
                  : "text-amber-200/80 hover:text-white"
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-[#E65100]" />
              <span>Live Vedic Puja & Havan</span>
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse ml-0.5" />
            </button>
          </div>
        </div>

        {/* Main Headline - Perfectly Aligned & Compact Spacing */}
        <h1 className="font-serif text-xl xs:text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-[1.2] max-w-3xl mx-auto drop-shadow-md">
          Receive Sacred Mandir Blessings &{" "}
          <span className="relative inline-block">
            <span className="gold-foil-text font-black drop-shadow-lg">
              Consecrated Prasad
            </span>
            <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#FF6F00] to-transparent rounded-full" />
          </span>{" "}
          at Your Home Altar
        </h1>

        {/* Devanagari Sacred Shloka Ribbon - Centered */}
        <div className="py-2 px-3 sm:py-2.5 sm:px-4 rounded-xl sm:rounded-2xl bg-black/55 border border-[#D4AF37]/50 backdrop-blur-md shadow-inner space-y-1 max-w-2xl mx-auto">
          <p className="font-devanagari text-xs xs:text-sm sm:text-base font-bold text-amber-300 tracking-wide leading-snug drop-shadow">
            ॥ घर बैठे प्राप्त करें काशी, अयोध्या, वृन्दावन एवं हरिद्वार धाम का सिद्ध महाप्रसाद ॥
          </p>
          <p className="text-[11px] sm:text-xs text-amber-100/90 font-serif italic leading-relaxed">
            Consecrated directly at the sanctum sanctorum during morning Mangala Aarti. Delivered with sacred Ganga Jal, holy Bhasma, and Matha Trust certificate.
          </p>
        </div>

        {/* Mobile Dedicated Video Player: Perfectly sized to mobile screen with live darshan badge */}
        <div className="block sm:hidden relative w-full max-w-sm mx-auto rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-2xl bg-black my-2.5">
          <div className="relative aspect-video w-full overflow-hidden bg-stone-950">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="/hero_pandit_puja_source.jpg"
              className="w-full h-full object-cover"
            >
              <source src="/hero_pandit_puja_merged.mp4" type="video/mp4" />
              <source src="/hero_pandit_mandir_puja.mp4" type="video/mp4" />
              <source src="/hero_pandit_aarti_havan.mp4" type="video/mp4" />
            </video>
            {/* Live Indicator Pill */}
            <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 border border-[#D4AF37]/70 text-[10px] font-bold text-amber-200 shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>प्रत्यक्ष मन्दिर आरती • Live Darshan</span>
            </div>
            {/* Sacred Bottom Ribbon */}
            <div className="absolute bottom-1.5 inset-x-2 flex items-center justify-between text-[10px] px-2 py-0.5 rounded bg-black/75 border border-[#D4AF37]/40 text-amber-300 font-devanagari">
              <span>{activeService === "prasad" ? "॥ सिद्ध महाप्रसाद भोग ॥" : "॥ प्रत्यक्ष वैदिक महापूजा ॥"}</span>
              <span className="text-[9px] text-amber-100 font-sans font-semibold">100% Satvik</span>
            </div>
          </div>
        </div>

        {/* Primary Action Buttons - Stacked on Mobile, Side-by-side on sm+ */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5 max-w-lg mx-auto pt-0.5 w-full">
          <a
            href="#prasad-store"
            className="w-full sm:flex-1 btn-gold-luxury text-white font-extrabold px-3.5 sm:px-5 py-3 sm:py-3.5 rounded-xl shadow-xl hover:scale-[1.02] transition-all text-xs sm:text-sm flex items-center justify-center gap-1.5 ring-1 sm:ring-2 ring-[#D4AF37]/60 cursor-pointer text-center whitespace-nowrap min-h-[46px]"
          >
            <Sparkles className="w-4 h-4 text-amber-200 flex-shrink-0" />
            <span>Order Consecrated Prasad</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-200 flex-shrink-0 hidden xs:inline" />
          </a>

          <Link
            href="/puja-booking"
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-1.5 bg-black/40 hover:bg-black/60 text-amber-200 font-bold px-3.5 sm:px-5 py-3 sm:py-3.5 rounded-xl border border-[#D4AF37]/70 backdrop-blur-md transition-all text-xs sm:text-sm shadow-lg cursor-pointer text-center whitespace-nowrap min-h-[46px]"
          >
            <Flame className="w-4 h-4 text-[#FF6F00] flex-shrink-0" />
            <span>Book Live Vedic Puja</span>
          </Link>
        </div>

        {/* 4 Pillars Trust Metrics - 2x2 on Mobile, 4 Cols on Tablet/Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2.5 sm:pt-3 border-t border-[#D4AF37]/35 max-w-2xl mx-auto">
          <div className="text-center p-1 sm:p-0">
            <p className="text-sm sm:text-lg font-black text-[#D4AF37] drop-shadow">50,000+</p>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-200/90">Devotees</p>
          </div>
          <div className="text-center border-l border-[#D4AF37]/35 pl-2 p-1 sm:p-0">
            <p className="text-sm sm:text-lg font-black text-[#D4AF37] drop-shadow">100% Satvik</p>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-200/90">Cow Ghee</p>
          </div>
          <div className="text-center sm:border-l sm:border-[#D4AF37]/35 sm:pl-2 p-1 sm:p-0">
            <p className="text-sm sm:text-lg font-black text-[#D4AF37] drop-shadow">4.98 ★</p>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-200/90">Rating</p>
          </div>
          <div className="text-center border-l border-[#D4AF37]/35 pl-2 p-1 sm:p-0">
            <p className="text-sm sm:text-lg font-black text-[#D4AF37] drop-shadow">30 Days</p>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-200/90">Freshness</p>
          </div>
        </div>

      </div>
    </section>
  );
}
