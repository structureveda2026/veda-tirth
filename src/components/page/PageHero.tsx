import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, BreadcrumbItem } from "./Breadcrumbs";

interface PageHeroProps {
  title: string;
  description?: string;
  hindiEyebrow?: string;
  breadcrumbs: BreadcrumbItem[];
  imageSrc?: string;
  imageAlt?: string;
  primaryCta?: { label: string; href?: string; onClick?: () => void };
  secondaryCta?: { label: string; href?: string; onClick?: () => void };
  meta?: React.ReactNode;
}

export function PageHero({
  title,
  description,
  hindiEyebrow,
  breadcrumbs,
  imageSrc,
  imageAlt = "",
  primaryCta,
  secondaryCta,
  meta,
}: PageHeroProps) {
  const hasImage = Boolean(imageSrc);

  return (
    <section
      className={`relative isolate overflow-hidden ${
        hasImage
          ? "bg-[#5A0A0F] text-[#FFF9EF]"
          : "bg-[#FBEFD6] text-[#2A1A12] border-b border-[#E3D3B3]"
      }`}
    >
      {imageSrc && (
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A0507]/75 via-[#3D0A0A]/30 via-45% to-transparent" />
        </div>
      )}

      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
          hasImage ? "py-6 md:py-9 [text-shadow:0_1px_3px_rgba(42,5,7,0.8)]" : "py-4 md:py-6"
        }`}
      >
        <Breadcrumbs items={breadcrumbs} variant={hasImage ? "dark" : "light"} className="mb-2" />

        <div className="max-w-3xl">
          {hindiEyebrow && (
            <p
              className={`font-devanagari text-sm font-semibold mb-0.5 ${
                hasImage ? "text-[#F3D58A]" : "text-[#9A6B16]"
              }`}
            >
              {hindiEyebrow}
            </p>
          )}
          <h1
            className={`font-veda-serif font-bold leading-tight tracking-tight ${
              hasImage
                ? "text-3xl md:text-4xl text-white"
                : "text-2xl md:text-3xl text-[#7E0F15]"
            }`}
          >
            {title}
          </h1>
          {description && (
            <p
              className={`mt-1.5 text-sm md:text-base leading-relaxed max-w-prose ${
                hasImage ? "text-[#FFF9EF]/90" : "text-[#5A4634]"
              }`}
            >
              {description}
            </p>
          )}
          {meta && (
            <div
              className={`mt-2.5 flex flex-wrap items-center gap-3 text-sm ${
                hasImage ? "text-[#F3D58A]" : "text-[#7E0F15]"
              }`}
            >
              {meta}
            </div>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {primaryCta &&
                (primaryCta.href ? (
                  <Link
                    href={primaryCta.href}
                    className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] ${
                      hasImage
                        ? "bg-[#F3D58A] hover:bg-[#D9A441] text-[#3D0A0A]"
                        : "bg-[#7E0F15] hover:bg-[#5A0A0F] text-white"
                    }`}
                  >
                    {primaryCta.label}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={primaryCta.onClick}
                    className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] ${
                      hasImage
                        ? "bg-[#F3D58A] hover:bg-[#D9A441] text-[#3D0A0A]"
                        : "bg-[#7E0F15] hover:bg-[#5A0A0F] text-white"
                    }`}
                  >
                    {primaryCta.label}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ))}

              {secondaryCta &&
                (secondaryCta.href ? (
                  <Link
                    href={secondaryCta.href}
                    className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full border text-sm font-semibold transition-colors ${
                      hasImage
                        ? "border-[#F3D58A]/60 bg-white/5 hover:bg-white/10 text-white"
                        : "border-[#7E0F15]/40 bg-white hover:bg-[#FFF9EF] text-[#7E0F15]"
                    }`}
                  >
                    {secondaryCta.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={secondaryCta.onClick}
                    className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full border text-sm font-semibold transition-colors ${
                      hasImage
                        ? "border-[#F3D58A]/60 bg-white/5 hover:bg-white/10 text-white"
                        : "border-[#7E0F15]/40 bg-white hover:bg-[#FFF9EF] text-[#7E0F15]"
                    }`}
                  >
                    {secondaryCta.label}
                  </button>
                ))}
            </div>
          )}
        </div>
      </div>
      {hasImage && (
        <div className="h-1 bg-gradient-to-r from-[#7E0F15] via-[#D9A441] to-[#7E0F15]" aria-hidden="true" />
      )}
    </section>
  );
}
