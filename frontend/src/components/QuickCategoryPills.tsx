"use client";

import React from "react";
import Link from "next/link";
import { Flame, Sparkles, Package, ScrollText, ArrowRight } from "lucide-react";

const CATEGORY_PILLS = [
  {
    label: "Live Vedic Pujas",
    icon: Flame,
    iconColor: "text-[#C62828]",
    href: "/all-pujas",
    subtext: "Gotra Sankalp",
  },
  {
    label: "Sacred Chadhava",
    icon: Sparkles,
    iconColor: "text-[#111111]",
    href: "/chadhava",
    subtext: "From ₹101",
  },
  {
    label: "Temple Prasad",
    icon: Package,
    iconColor: "text-[#111111]",
    href: "/prasad",
    subtext: "Pan-India Delivery",
  },
  {
    label: "Tirth Guide",
    icon: ScrollText,
    iconColor: "text-[#111111]",
    href: "/tirthas",
    subtext: "Aarti & Timings",
  },
];

export default function QuickCategoryPills() {
  return (
    <section className="bg-[#FFFFFF] border-b border-[#E5E5E5] py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {CATEGORY_PILLS.map((pill) => {
            const Icon = pill.icon;
            return (
              <Link
                key={pill.href}
                href={pill.href}
                className="min-h-[52px] flex items-center justify-between gap-2 px-4 py-3 rounded-[12px] bg-[#FFFFFF] hover:bg-[#FAF5EB] border border-[#E5E5E5] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.03)] transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-[8px] bg-[#FAF5EB] border border-[#E5E5E5] flex items-center justify-center shrink-0">
                    <Icon className={`w-4 h-4 ${pill.iconColor}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] sm:text-[15px] font-semibold text-[#111111] truncate">
                      {pill.label}
                    </p>
                    <p className="text-[13px] text-[#555555] truncate hidden sm:block">
                      {pill.subtext}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#111111] group-hover:text-[#E65100] group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
