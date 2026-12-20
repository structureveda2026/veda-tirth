"use client";

import React from "react";
import { formatINR } from "./PriceTag";

interface StickyCTAProps {
  label: string;
  price: number;
  priceLabel?: string;
  onAction: () => void;
  disabled?: boolean;
  secondaryNote?: string;
}

export function StickyCTA({
  label,
  price,
  priceLabel = "Starting at",
  onAction,
  disabled = false,
  secondaryNote,
}: StickyCTAProps) {
  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#E3D3B3] bg-[#FFF9EF]/95 backdrop-blur-sm px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(61,10,10,0.08)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-[#6B5A4A] leading-tight">{priceLabel}</p>
          <p className="text-lg font-bold text-[#7E0F15] tabular-nums leading-tight">
            {formatINR(price)}
          </p>
          {secondaryNote && (
            <p className="text-xs text-[#6B5A4A] truncate">{secondaryNote}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onAction}
          disabled={disabled}
          className="shrink-0 min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] disabled:opacity-60 text-white text-[15px] font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A]"
        >
          {label}
        </button>
      </div>
    </div>
  );
}
