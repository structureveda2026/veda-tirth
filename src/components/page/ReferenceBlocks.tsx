import React from "react";
import type { LucideIcon } from "lucide-react";

/** Pill-shaped filter chip used on listing pages. */
export function chipClass(active: boolean) {
  return `inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full text-sm font-semibold whitespace-nowrap border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] ${
    active
      ? "bg-[#7E0F15] text-white border-[#7E0F15] shadow-[0_4px_12px_rgba(126,15,21,0.22)]"
      : "bg-[#FFFBF3] text-[#2A1A12] border-[#EBD7B0] hover:border-[#D9A441] hover:text-[#7E0F15]"
  }`;
}

/** Search and filter controls for listings. */
export function FilterPanel({ children, className = "", overlap = true }: { children: React.ReactNode; className?: string; overlap?: boolean }) {
  return (
    <div className={`relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-6 ${overlap ? "mt-2 sm:mt-4 lg:-mt-7" : ""} ${className}`}>
      <div className="rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] shadow-[0_10px_28px_rgba(126,15,21,0.10)] p-2.5 sm:p-4">
        {children}
      </div>
    </div>
  );
}

export interface TrustItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

/** Horizontal trust band (four assurances) in parchment with gold dividers. */
export function TrustStrip({ items }: { items: TrustItem[] }) {
  return (
    <section className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
      <ul className="grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-[#EBD7B0] bg-gradient-to-r from-[#FBEBD3] to-[#FDF3E2] overflow-hidden">
        {items.map(({ icon: Icon, title, desc }, i) => (
          <li
            key={title}
            className={`flex items-center gap-3 p-3.5 sm:p-5 ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${
              i === 2 ? "lg:border-l" : ""
            } border-[#EBD7B0]`}
          >
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#7E0F15] text-[#F3D58A] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm sm:text-[15px] font-bold text-[#2A1A12] leading-tight">{title}</span>
              <span className="block mt-0.5 text-xs sm:text-[13px] text-[#5A4634] leading-snug">{desc}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
