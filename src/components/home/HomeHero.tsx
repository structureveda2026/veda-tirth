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
    <section id="hero-section" className="relative isolate overflow-hidden bg-[#FBEBD3]">
      {/* Photo: sits on the right and fades into the parchment on the left (no overlay on the photo itself) */}
      <div className="hidden lg:block absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-y-0 right-0 h-full w-[78%]">
          <Image
            src="/hero_home_ghat_aarti.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 78vw, 100vw"
            className="object-cover object-[100%_center] [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.55)_18%,black_42%)]"
          />
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-6 pb-0 sm:pt-9 lg:pt-12 lg:pb-24">
        <div className="max-w-[540px]">
          <p className="inline-flex items-center px-3.5 h-7 rounded-full border border-[#D9A441]/70 bg-[#FFF9EF]/80 text-[11.5px] sm:text-[12.5px] font-semibold tracking-[0.08em] uppercase text-[#5A0A0F]">
            Your devotion, our seva
          </p>

          <h1 className="font-veda-serif mt-3.5 text-[30px] leading-[1.12] sm:text-[42px] lg:text-[48px] lg:leading-[1.08] font-bold text-[#7E0F15] tracking-tight">
            Bring Your Sankalp Closer to the Divine
          </h1>

          <p className="mt-3.5 text-[15px] sm:text-base leading-relaxed text-[#2A1A12] max-w-[430px]">
            Book sacred puja, tirth darshan and prasad from anywhere in the world.
          </p>

          <div className="mt-5 grid grid-cols-[1.3fr_1fr] sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <Link
              href="/all-pujas"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm sm:text-[15px] font-semibold shadow-[0_6px_16px_rgba(126,15,21,0.28)] transition-colors"
            >
              Explore Puja &amp; Seva
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 rounded-full border border-[#7E0F15]/35 bg-[#FFF9EF]/90 hover:bg-white text-[#2A1A12] text-sm sm:text-[15px] font-semibold transition-colors"
            >
              <PlayCircle className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
              How it works
            </Link>
          </div>

          <ul className="mt-5 sm:mt-6 grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-y-3">
            {TRUST.map(({ icon: Icon, label, sub }, i) => (
              <li
                key={label}
                className={`flex items-center gap-2 sm:gap-2.5 pr-2 sm:pr-5 ${i > 0 ? "pl-2.5 sm:pl-5 border-l border-[#D9A441]/60" : ""}`}
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#7E0F15] shrink-0" aria-hidden="true" />
                <span className="text-[12px] sm:text-[13px] leading-tight font-semibold text-[#2A1A12]">
                  {label}
                  <span className="block font-normal text-[#5A4634]">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile / tablet photo, shown in full below the text */}
      <div className="lg:hidden relative mt-6 w-full h-[230px] sm:h-[340px]">
        <Image
          src="/hero_home_ghat_aarti.jpg"
          alt="Priest performing Ganga aarti at the Kashi ghats"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[80%_center] [mask-image:linear-gradient(to_bottom,transparent_0%,black_22%)]"
        />
      </div>
    </section>
  );
}
