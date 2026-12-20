"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function HomeHero() {
  return (
    <section
      id="hero-section"
      className="relative isolate overflow-hidden bg-[#FFF9EF] text-[#2A1A12]"
    >
      {/* Background: Golden sunset Kashi ghat temple */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <img
          src="/hero_kashi_ghat_sunset.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-right md:object-center"
        />
        {/* Very light warm fade behind text only so the sunset temple stays crystal clear */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9EF]/55 via-[#FFF9EF]/15 to-transparent lg:hidden" />
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-[#FFF9EF]/65 via-[#FFF9EF]/25 via-[32%] to-transparent" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24">
        <div className="max-w-[540px] text-left [text-shadow:0_1px_2px_rgba(255,249,239,0.85)]">
          <p className="inline-flex items-center gap-3 text-sm sm:text-base font-medium text-[#9A6B16]">
            <span>|| Spiritual Journey ||</span>
            <span className="hidden sm:block w-12 h-px bg-[#D9A441]" aria-hidden="true" />
          </p>

          <h1 className="font-veda-serif mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A1A12] leading-[1.12] tracking-tight">
            Bring Your Sankalp{" "}
            <span className="block text-[#7E0F15] mt-1">Closer to the Divine</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3A2A1E] max-w-[460px]">
            Book sacred puja, tirth darshan and prasad with care — wherever you are.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/all-pujas"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm sm:text-base font-semibold shadow-sm transition-colors"
            >
              <span>Explore Puja &amp; Seva</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              id="hero-cta-chadhava"
              href="/sanctity"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-[#E3D3B3] bg-[#FFF9EF]/90 hover:bg-[#FBEFD6] text-[#2A1A12] text-sm sm:text-base font-semibold transition-colors"
            >
              <PlayCircle className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
              <span>Watch Our Journey</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle gold ornamental edge */}
      <div className="h-1 bg-gradient-to-r from-[#7E0F15] via-[#D9A441] to-[#7E0F15]" aria-hidden="true" />
    </section>
  );
}
