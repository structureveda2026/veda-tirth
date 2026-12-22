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
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
}

export function StickyCTA({
  label,
  price,
  priceLabel = "Starting at",
  onAction,
  disabled = false,
  secondaryNote,
  secondaryLabel,
  onSecondaryAction,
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
        <div className="flex min-w-0 items-center gap-2">
          {secondaryLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="min-h-[44px] shrink-0 px-3 rounded-full border border-[#D9A441] bg-[#FFF9EF] text-[#7E0F15] text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A]"
            >
              {secondaryLabel}
            </button>
          )}
          <button
            type="button"
            onClick={onAction}
            disabled={disabled}
            className="min-h-[46px] px-3 py-2 sm:px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] disabled:opacity-60 text-white text-sm font-semibold leading-tight shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A]"
          >
            {label}
          </button>
        </div>
      </div>
    </div>
  );
}
