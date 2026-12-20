import React from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw } from "lucide-react";
import { btnPrimary } from "@/components/home/shared";

export function CardGridSkeleton({ count = 6, cols = 3 }: { count?: number; cols?: 2 | 3 | 4 }) {
  const gridCols =
    cols === 4
      ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      : cols === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid ${gridCols} gap-4 md:gap-6`} aria-busy="true" aria-label="Loading content">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-[12px] border border-[#F1DDBB] bg-white overflow-hidden animate-pulse motion-reduce:animate-none"
        >
          <div className="aspect-[16/10] bg-[#FBEFD6]" />
          <div className="p-4 space-y-3">
            <div className="h-4 w-24 rounded bg-[#FBEFD6]" />
            <div className="h-5 w-3/4 rounded bg-[#F1DDBB]" />
            <div className="h-4 w-1/2 rounded bg-[#FBEFD6]" />
            <div className="pt-2 flex items-center justify-between">
              <div className="h-5 w-20 rounded bg-[#F1DDBB]" />
              <div className="h-9 w-24 rounded-full bg-[#FBEFD6]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-[16px] border border-[#E3D3B3] bg-white p-8 md:p-12 text-center max-w-lg mx-auto my-6">
      <div className="w-12 h-12 mx-auto rounded-full bg-[#FBEFD6] border border-[#E3D3B3] flex items-center justify-center text-[#7E0F15] mb-4">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="font-veda-serif text-xl font-bold text-[#2A1A12]">{title}</h3>
      <p className="mt-2 text-sm md:text-[15px] text-[#6B5A4A] leading-relaxed">{description}</p>
      {actionLabel && actionHref && (
        <div className="mt-5">
          <Link href={actionHref} className={btnPrimary}>
            {actionLabel}
          </Link>
        </div>
      )}
      {actionLabel && !actionHref && onAction && (
        <div className="mt-5">
          <button type="button" onClick={onAction} className={btnPrimary}>
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}

export function ErrorState({
  message = "Something went wrong while loading this section.",
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-[16px] border border-[#FECACA] bg-[#FEF2F2] p-6 md:p-8 text-center max-w-lg mx-auto my-6"
    >
      <AlertCircle className="w-8 h-8 text-[#991B1B] mx-auto mb-3" aria-hidden="true" />
      <p className="text-[15px] font-semibold text-[#991B1B]">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold transition-colors"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          Retry
        </button>
      )}
    </div>
  );
}
