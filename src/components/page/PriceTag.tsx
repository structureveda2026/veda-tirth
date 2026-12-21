import React from "react";

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function PriceTag({
  amount,
  prefix,
  suffix,
  size = "md",
  className = "",
}: {
  amount: number;
  prefix?: string;
  suffix?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "lg"
      ? "text-2xl md:text-3xl font-bold"
      : size === "sm"
      ? "text-sm font-bold"
      : "text-lg font-bold";

  return (
    <span className={`inline-flex items-baseline gap-1 text-[#7E0F15] tabular-nums ${className}`}>
      {prefix && <span className="text-xs sm:text-sm font-medium text-[#6B5A4A]">{prefix}</span>}
      <span className={sizeClass}>{formatINR(amount)}</span>
      {suffix && <span className="text-xs sm:text-sm font-medium text-[#6B5A4A]">{suffix}</span>}
    </span>
  );
}

type BadgeTone = "maroon" | "gold" | "parchment" | "success" | "danger";

const TONE_MAP: Record<BadgeTone, string> = {
  maroon: "bg-[#7E0F15] text-white border-[#7E0F15]",
  gold: "bg-[#FBEFD6] text-[#7E0F15] border-[#D9A441]/60",
  parchment: "bg-[#FFF8EC] text-[#2A1A12] border-[#E3D3B3]",
  success: "bg-[#ECFDF5] text-[#166534] border-[#BBF7D0]",
  danger: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
};

export function VedaBadge({
  children,
  tone = "gold",
  className = "",
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-semibold leading-5 ${TONE_MAP[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
