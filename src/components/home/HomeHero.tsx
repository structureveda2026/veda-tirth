"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Video, House, PlayCircle } from "lucide-react";

const TRUST = [
  { icon: ShieldCheck, label: "Verified", sub: "Temple Seva" },
  { icon: Video, label: "Video", sub: "Updates" },
  { icon: House, label: "Home-Delivered", sub: "Prasad" },
];

export default function HomeHero() {
  return (
    <>
    <section id="hero-section" className="relative isolate overflow-hidden bg-[#140A06] lg:bg-[#FBEBD3]">
      {/* Mobile / tablet background photo with light black scrim */}
      <div className="lg:hidden absolute inset-0 -z-10" aria-hidden="true">
        <Image
          src="/hero_home_ghat_aarti.jpg"
          alt="Priest performing Ganga aarti at the Kashi ghats"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_center]"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Desktop photo: sits on the right and dissolves seamlessly into the parchment on the left */}
      <div className="hidden lg:block absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-y-0 right-0 h-full w-[84%]">
          <Image
            src="/hero_home_ghat_aarti.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 84vw, 100vw"
            className="object-cover object-[100%_center] [mask-image:linear-gradient(to_right,transparent_0%,transparent_6%,rgba(0,0,0,0.1)_14%,rgba(0,0,0,0.35)_24%,rgba(0,0,0,0.72)_36%,black_48%)]"
          />
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 min-h-[270px] flex items-center py-7 sm:py-9 lg:min-h-0 lg:block lg:pt-12 lg:pb-24">
        <div className="max-w-[540px] mx-auto lg:mx-0 text-center lg:text-left">
          <p className="hidden sm:inline-flex items-center px-3.5 h-7 rounded-full border border-[#F3D58A]/60 bg-black/35 text-[11.5px] sm:text-[12.5px] font-semibold tracking-[0.08em] uppercase text-[#FFF3DA] lg:border-[#D9A441]/70 lg:bg-[#FFF9EF]/80 lg:text-[#5A0A0F]">
            Your devotion, our seva
          </p>

          <h1 className="font-veda-serif sm:mt-3 text-[25px] leading-[1.15] sm:text-[38px] lg:text-[48px] lg:leading-[1.08] font-bold text-white lg:text-[#7E0F15] tracking-tight">
            Book a Puja at a Sacred Temple
          </h1>

          <p className="mt-2 sm:mt-3 text-[13.5px] sm:text-base leading-snug sm:leading-relaxed text-white/90 lg:text-[#2A1A12] max-w-[340px] sm:max-w-[430px] mx-auto lg:mx-0">
            <span className="sm:hidden">Sankalp pujas, sanctum Chadhava &amp; temple prasad delivered home.</span>
            <span className="hidden sm:inline">Perform a personalized Sankalp puja in your name, offer Chadhava at the sanctum, or order sanctified prasad home.</span>
          </p>

          <div className="mt-3.5 sm:mt-5 flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
            <Link
              href="/all-pujas"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] sm:min-h-[44px] px-4 sm:px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm sm:text-[15px] font-semibold shadow-[0_6px_16px_rgba(126,15,21,0.28)] transition-colors"
            >
              Explore pujas
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] sm:min-h-[44px] px-4 sm:px-5 rounded-full border border-white/45 bg-black/30 hover:bg-black/45 text-white lg:border-[#7E0F15]/35 lg:bg-[#FFF9EF]/90 lg:hover:bg-white lg:text-[#2A1A12] text-sm sm:text-[15px] font-semibold transition-colors"
            >
              <PlayCircle className="w-4 h-4 text-[#F3D58A] lg:text-[#7E0F15]" aria-hidden="true" />
              How it works
            </Link>
          </div>

          <ul className="hidden lg:flex lg:flex-wrap items-center mt-6">
            {TRUST.map(({ icon: Icon, label, sub }, i) => (
              <li
                key={label}
                className={`flex items-center gap-2.5 pr-5 ${i > 0 ? "pl-5 border-l border-[#D9A441]/60" : ""}`}
              >
                <Icon className="w-6 h-6 text-[#7E0F15] shrink-0" aria-hidden="true" />
                <span className="text-[13px] leading-tight font-semibold text-[#2A1A12]">
                  {label}
                  <span className="block font-normal text-[#5A4634]">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* Mobile / tablet trust bar below the hero banner */}
    <div className="lg:hidden bg-[#FFF9EF] border-b border-[#EBD7B0]">
      <ul className="max-w-[1240px] mx-auto px-4 sm:px-6 py-2.5 grid grid-cols-3 items-center">
        {TRUST.map(({ icon: Icon, label, sub }, i) => (
          <li
            key={label}
            className={`flex items-center gap-1.5 sm:gap-2 pr-1.5 ${i > 0 ? "pl-2 sm:pl-3 border-l border-[#D9A441]/60" : ""}`}
          >
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#7E0F15] shrink-0" aria-hidden="true" />
            <span className="text-[11px] sm:text-[12.5px] leading-tight font-semibold text-[#2A1A12]">
              {label}
              <span className="block font-normal text-[#5A4634]">{sub}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
