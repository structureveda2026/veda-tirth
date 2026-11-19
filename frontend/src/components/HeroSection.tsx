"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Flame } from "lucide-react";
import { DiyaIcon } from "@/components/icons/VedicIcons";

export default function HeroSection() {

  return (
    <section className="relative overflow-hidden bg-[#220707] text-white pt-5 sm:pt-7 md:pt-8 pb-7 sm:pb-9 md:pb-11 border-b-2 border-[#D4AF37] shadow-2xl">
      {/* Radiant Devotional Vedic Altar Banner Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <img
          src="/hero_vedic_altar_banner.jpg"
          alt="Sacred Vedic Puja Altar with Diya Flames and Marigold Garlands"
          className="w-full h-full object-cover object-center brightness-105 contrast-105 saturate-[1.08] scale-100"
          loading="eager"
        />
        {/* Sacred warm Vedic atmospheric gradient overlay allowing warm altar radiance to shine through */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E0808]/45 via-transparent to-[#160404]/60 pointer-events-none" />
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
        
        {/* Top Inscription Pill */}
        <div className="flex flex-col items-center">
          <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-black/35 border border-[#D4AF37]/50 shadow-md backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
            <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
            <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold text-amber-200 uppercase tracking-wider truncate sm:tracking-widest">
              पवित्र तीर्थ सेवा • 100% Mandir Authenticated • Daily Dispatch
            </span>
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

        {/* Clean Spiritual Subtitle - Zero Clutter */}
        <p className="font-devanagari text-xs xs:text-sm sm:text-base font-medium text-amber-200/90 tracking-wide max-w-2xl mx-auto drop-shadow-sm leading-relaxed">
          ॥ घर बैठे प्राप्त करें काशी, अयोध्या, वृन्दावन एवं हरिद्वार धाम का सिद्ध महाप्रसाद ॥
        </p>

        {/* Primary Action Buttons - 1 Compact Horizontal Row on Mobile per Client Direction (layout preset: flex-col sm:flex-row items-stretch sm:items-center) */}
        <div className="flex flex-row items-center justify-center gap-2.5 sm:gap-3.5 max-w-lg mx-auto pt-0.5 w-full">
          <a
            href="#prasad-store"
            className="flex-1 btn-gold-luxury text-white font-extrabold px-2.5 sm:px-5 py-2.5 sm:py-3.5 rounded-xl shadow-xl hover:scale-[1.02] transition-all text-xs sm:text-sm flex items-center justify-center gap-1.5 ring-1 sm:ring-2 ring-[#D4AF37]/60 cursor-pointer text-center min-h-[46px]"
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-200 flex-shrink-0" />
            <span className="leading-tight whitespace-nowrap">
              <span className="hidden sm:inline">Order Consecrated Prasad</span>
              <span className="sm:hidden">Order Prasad</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-200 flex-shrink-0 hidden sm:inline" />
          </a>

          <Link
            href="/puja-booking"
            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-black/40 hover:bg-black/60 text-amber-200 font-bold px-2.5 sm:px-5 py-2.5 sm:py-3.5 rounded-xl border border-[#D4AF37]/70 backdrop-blur-md transition-all text-xs sm:text-sm shadow-lg cursor-pointer text-center min-h-[46px]"
          >
            <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6F00] flex-shrink-0" />
            <span className="leading-tight whitespace-nowrap">
              <span className="hidden sm:inline">Book Live Vedic Puja</span>
              <span className="sm:hidden">Book Puja</span>
            </span>
          </Link>
        </div>

        {/* 4 Pillars Trust Metrics - Hidden on Mobile for clean, uncluttered UX; visible on sm+ */}
        <div className="hidden sm:grid sm:grid-cols-4 gap-2 pt-2.5 sm:pt-3 border-t border-[#D4AF37]/35 max-w-2xl mx-auto">
          <div className="text-center sm:p-0">
            <p className="text-sm sm:text-lg font-black text-[#D4AF37] drop-shadow">50,000+</p>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-200/90">Devotees</p>
          </div>
          <div className="text-center border-l border-[#D4AF37]/35 pl-2 sm:p-0">
            <p className="text-sm sm:text-lg font-black text-[#D4AF37] drop-shadow">100% Satvik</p>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-200/90">Cow Ghee</p>
          </div>
          <div className="text-center sm:border-l sm:border-[#D4AF37]/35 sm:pl-2 sm:p-0">
            <p className="text-sm sm:text-lg font-black text-[#D4AF37] drop-shadow">4.98 ★</p>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-200/90">Rating</p>
          </div>
          <div className="text-center border-l border-[#D4AF37]/35 pl-2 sm:p-0">
            <p className="text-sm sm:text-lg font-black text-[#D4AF37] drop-shadow">30 Days</p>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-200/90">Freshness</p>
          </div>
        </div>

      </div>
    </section>
  );
}
