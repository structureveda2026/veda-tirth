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
  action,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  id?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div id={id} className="scroll-mt-24 mb-4 sm:mb-5 flex items-end justify-between gap-4">
      <div className="min-w-0">
        {eyebrow && <p className="font-devanagari text-[14px] font-semibold text-[#9A6B16] leading-tight">{eyebrow}</p>}
        <h2 className="font-veda-serif text-[22px] sm:text-[28px] font-bold text-[#7E0F15] leading-tight tracking-normal">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-[14px] sm:text-[15px] text-[#6B5A4A] leading-snug">{subtitle}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="shrink-0 inline-flex items-center gap-1 min-h-[44px] text-[14px] sm:text-[15px] font-semibold text-[#7E0F15] hover:underline underline-offset-4"
        >
          {action.label}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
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
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-7 sm:py-10">{children}</div>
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
