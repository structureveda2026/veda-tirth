import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* Shared building blocks for the Veda-theme pages (same look as Veda Library). */

export const VEDA = {
  bg: "#FEF7E7",
  surface: "#FFF9EF",
  maroon: "#7E0F15",
  maroonDark: "#5A0A0F",
  gold: "#D9A441",
  goldDeep: "#B8893A",
  text: "#2A1A12",
  muted: "#6B5A4A",
  border: "#E3D3B3",
};

export function OrnateHeading({
  title,
  subtitle,
  eyebrow,
  id,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  id?: string;
}) {
  return (
    <div id={id} className="scroll-mt-24 mb-6 sm:mb-8 text-center">
      {eyebrow && (
        <p className="font-devanagari text-[14px] font-semibold text-[#9A6B16] mb-1">{eyebrow}</p>
      )}
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <span className="hidden sm:block h-px w-16 md:w-28 bg-gradient-to-r from-transparent to-[#D9A441]" aria-hidden="true" />
        <span className="text-[#D9A441] text-sm" aria-hidden="true">❖</span>
        <h2 className="font-veda-serif text-[24px] sm:text-[30px] font-bold text-[#7E0F15] leading-tight tracking-normal">
          {title}
        </h2>
        <span className="text-[#D9A441] text-sm" aria-hidden="true">❖</span>
        <span className="hidden sm:block h-px w-16 md:w-28 bg-gradient-to-l from-transparent to-[#D9A441]" aria-hidden="true" />
      </div>
      {subtitle && (
        <p className="mt-2 text-[15px] sm:text-[16px] text-[#6B5A4A] max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

export function SectionShell({
  children,
  id,
  className = "",
  tint = false,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  tint?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 ${tint ? "bg-[#FBEFD6] border-y border-[#F1DDBB]" : ""} ${className}`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">{children}</div>
    </section>
  );
}

export function GoldLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full border border-[#D9A441] bg-[#FFF9EF] hover:bg-[#FFF1D6] text-[15px] font-semibold text-[#7E0F15] transition-colors"
    >
      {children}
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </Link>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[15px] font-semibold shadow-sm transition-colors";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-[#7E0F15]/40 bg-[#FFF9EF] hover:bg-[#FFF1D6] text-[#7E0F15] text-[15px] font-semibold transition-colors";
export const cardBase =
  "bg-[#FFF9EF] rounded-[12px] border border-[#E3D3B3] shadow-[0_2px_8px_rgba(120,60,10,0.06)] hover:border-[#B8893A] hover:shadow-[0_8px_20px_rgba(120,60,10,0.12)] transition-all duration-200";
