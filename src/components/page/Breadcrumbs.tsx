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
      ? "text-[#FFF9EF]/85 sm:text-[#6B5A4A]"
      : darkBelow === "lg"
        ? "text-[#FFF9EF]/85 lg:text-[#6B5A4A]"
        : isDark
          ? "text-[#FFF9EF]/80"
          : "text-[#6B5A4A]";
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
      ? "text-[#F3D58A]/70 sm:text-[#9A6B16]"
      : darkBelow === "lg"
        ? "text-[#F3D58A]/70 lg:text-[#9A6B16]"
        : isDark
          ? "text-[#F3D58A]/60"
          : "text-[#9A6B16]";
  const parentIndex = items.length - 2;
  const compactOnMobile = parentIndex > 0 && Boolean(items[parentIndex]?.href);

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
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            const hideOnMobile = compactOnMobile && index < parentIndex;
            const isMobileParent = compactOnMobile && index === parentIndex;
            return (
              <li key={`${item.label}-${index}`} className={`min-w-0 max-w-full items-center gap-1.5 ${hideOnMobile ? "hidden sm:inline-flex" : "inline-flex"}`}>
                {index > 0 && <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${sepColor} ${isMobileParent ? "hidden sm:block" : ""}`} aria-hidden="true" />}
                {isLast || !item.href ? (
                  <span aria-current={isLast ? "page" : undefined} className={`min-w-0 break-words ${activeText}`}>
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={`min-w-0 truncate transition-colors underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A] rounded ${linkHover}`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
