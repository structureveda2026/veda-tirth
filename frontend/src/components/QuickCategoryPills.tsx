"use client";

import React from "react";
import Link from "next/link";

const CATEGORY_PILLS = [
  {
    label: "Live Vedic Pujas",
    emoji: "🔴",
    href: "/all-pujas",
    subtext: "Gotra Sankalp",
  },
  {
    label: "Sacred Chadhava",
    emoji: "🪔",
    href: "/chadhava",
    subtext: "From ₹101",
  },
  {
    label: "Temple Prasad",
    emoji: "📦",
    href: "/prasad",
    subtext: "Pan-India Delivery",
  },
  {
    label: "Tirth Guide",
    emoji: "📜",
    href: "/tirthas",
    subtext: "Aarti & Timings",
  },
];

export default function QuickCategoryPills() {
  return (
    <section className="bg-[#FFFDF9] border-b border-[#E8DFCE] py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          {CATEGORY_PILLS.map((pill) => (
            <Link
              key={pill.href}
              href={pill.href}
              className="min-h-[48px] flex items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#FAF5EB] hover:bg-[#FFF9EE] border border-[#E8DFCE] hover:border-[#D4AF37] shadow-2xs transition-all group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-base sm:text-lg shrink-0" aria-hidden="true">
                  {pill.emoji}
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-[#261612] group-hover:text-[#7A1B1B] truncate">
                    {pill.label}
                  </p>
                  <p className="text-[11px] text-[#786861] truncate hidden sm:block">
                    {pill.subtext}
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#E65100] group-hover:translate-x-0.5 transition-transform shrink-0">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
