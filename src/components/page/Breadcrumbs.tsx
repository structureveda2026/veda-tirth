import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "dark" | "light";
  darkBelow?: "sm" | "lg";
  className?: string;
}

export function Breadcrumbs({ items, variant = "light", darkBelow, className = "" }: BreadcrumbsProps) {
  const isDark = variant === "dark";
  const textBase =
    darkBelow === "sm"
      ? "text-[#FFF3DA] sm:text-[#5A4634]"
      : darkBelow === "lg"
        ? "text-[#FFF3DA] lg:text-[#5A4634]"
        : isDark
          ? "text-[#FFF3DA]"
          : "text-[#5A4634]";
  const linkHover =
    darkBelow === "sm"
      ? "hover:text-[#F3D58A] sm:hover:text-[#7E0F15]"
      : darkBelow === "lg"
        ? "hover:text-[#F3D58A] lg:hover:text-[#7E0F15]"
        : isDark
          ? "hover:text-[#F3D58A]"
          : "hover:text-[#7E0F15]";
  const activeText =
    darkBelow === "sm"
      ? "text-[#F3D58A] sm:text-[#7E0F15] font-semibold"
      : darkBelow === "lg"
        ? "text-[#F3D58A] lg:text-[#7E0F15] font-semibold"
        : isDark
          ? "text-[#F3D58A] font-semibold"
          : "text-[#7E0F15] font-semibold";
  const sepColor =
    darkBelow === "sm"
      ? "text-[#F3D58A]/80 sm:text-[#82560C]"
      : darkBelow === "lg"
        ? "text-[#F3D58A]/80 lg:text-[#82560C]"
        : isDark
          ? "text-[#F3D58A]/80"
          : "text-[#82560C]";
  const collapseMiddleOnMobile = items.length > 3;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `https://vedatirth.com${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={`text-sm ${textBase} ${className}`}>
        <ol className="flex flex-nowrap sm:flex-wrap items-center gap-1 min-w-0">
          {items.map((item, index) => {
            const isFirst = index === 0;
            const isLast = index === items.length - 1;
            const isMiddle = !isFirst && !isLast;
            const hideMiddleMobile = collapseMiddleOnMobile && isMiddle;
            return (
              <React.Fragment key={`${item.label}-${index}`}>
                {collapseMiddleOnMobile && index === 1 && (
                  <li className="inline-flex sm:hidden items-center gap-1 shrink-0" aria-hidden="true">
                    <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${sepColor}`} />
                    <span className="px-1">…</span>
                  </li>
                )}
                <li
                  className={`items-center gap-1 ${
                    isLast
                      ? "inline-flex min-w-0 flex-1 sm:flex-initial"
                      : hideMiddleMobile
                        ? "hidden sm:inline-flex shrink-0"
                        : "inline-flex shrink-0"
                  }`}
                >
                  {index > 0 && <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${sepColor}`} aria-hidden="true" />}
                  {isLast || !item.href ? (
                    <span aria-current={isLast ? "page" : undefined} className={`min-w-0 truncate sm:whitespace-normal sm:break-words py-1 ${activeText}`}>
                      {item.label}
                    </span>
                  ) : (
                    <Link
                      href={item.href}
                      className={`inline-flex items-center min-h-[32px] px-1 -mx-0.5 whitespace-nowrap transition-colors underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] rounded ${linkHover}`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
