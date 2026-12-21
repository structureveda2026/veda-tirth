import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* Shared building blocks for the Veda-theme pages (same look as Veda Library). */

export const VEDA = {
  bg: "#FFF9EF",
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
        {eyebrow && <p className="font-devanagari text-sm font-semibold text-[#9A6B16] leading-tight">{eyebrow}</p>}
        <h2 className="font-veda-serif text-xl sm:text-3xl font-bold text-[#7E0F15] leading-tight tracking-normal">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-sm sm:text-sm text-[#6B5A4A] leading-snug">{subtitle}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="shrink-0 inline-flex items-center gap-1 min-h-[44px] text-sm sm:text-sm font-semibold text-[#7E0F15] hover:underline underline-offset-4"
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
      className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full border border-[#D9A441] bg-[#FFF9EF] hover:bg-[#FFF9EF] text-sm font-semibold text-[#7E0F15] transition-colors"
    >
      {children}
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </Link>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold shadow-sm transition-colors";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-[#7E0F15]/40 bg-[#FFF9EF] hover:bg-[#FFF9EF] text-[#7E0F15] text-sm font-semibold transition-colors";
export const cardBase =
  "bg-[#FFF9EF] rounded-2xl border border-[#E3D3B3] shadow-[0_2px_8px_rgba(120,60,10,0.06)] hover:border-[#B8893A] hover:shadow-[0_8px_20px_rgba(120,60,10,0.12)] transition-all duration-200";

/* ------------------------------------------------------------------ */
/* Homepage (reference theme) primitives                               */
/* ------------------------------------------------------------------ */

/** Centered serif heading with thin gold rules, as in the reference designs. */
export function TempleHeading({
  title,
  subtitle,
  action,
  id,
}: {
  title: string;
  subtitle?: string;
  action?: { href: string; label: string };
  id?: string;
}) {
  return (
    <div id={id} className="scroll-mt-28 mb-5 sm:mb-7">
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <span className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-transparent to-[#C9973F]" aria-hidden="true" />
        <span className="hidden sm:block w-1.5 h-1.5 rotate-45 bg-[#C9973F]" aria-hidden="true" />
        <h2 className="font-veda-serif text-[22px] sm:text-[28px] lg:text-[32px] font-bold text-[#7E0F15] leading-tight text-center tracking-normal">
          {title}
        </h2>
        <span className="hidden sm:block w-1.5 h-1.5 rotate-45 bg-[#C9973F]" aria-hidden="true" />
        <span className="h-px flex-1 max-w-[180px] bg-gradient-to-l from-transparent to-[#C9973F]" aria-hidden="true" />
      </div>
      {(subtitle || action) && (
        <p className="mt-1.5 text-center text-sm text-[#6B5A4A]">
          {subtitle}
          {subtitle && action && <span className="mx-2 text-[#D9A441]" aria-hidden="true">·</span>}
          {action && (
            <Link
              href={action.href}
              className="inline-flex items-center gap-1 font-semibold text-[#7E0F15] hover:underline underline-offset-4"
            >
              {action.label}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
        </p>
      )}
    </div>
  );
}

/** Parchment card used across the homepage. */
export const parchmentCard =
  "bg-[#FFFBF3] rounded-xl border border-[#EBD7B0] shadow-[0_4px_14px_rgba(126,15,21,0.07)] hover:shadow-[0_10px_24px_rgba(126,15,21,0.13)] hover:border-[#D9A441] transition-all duration-200";

/** Solid maroon button used inside homepage cards. */
export const maroonBtn =
  "inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-lg bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] focus-visible:ring-offset-2";

export function HomeSection({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-28 ${className}`}>
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-7 sm:py-9">{children}</div>
    </section>
  );
}
