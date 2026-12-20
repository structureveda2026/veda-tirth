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
  return (
    <section className="relative isolate overflow-hidden bg-[#3D0A0A] text-[#FBE9D0]">
      {imageSrc && (
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3D0A0A]/80 via-[#3D0A0A]/35 via-50% to-transparent" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Breadcrumbs items={breadcrumbs} variant="dark" className="mb-3" />

        <div className="max-w-3xl">
          {hindiEyebrow && (
            <p className="font-devanagari text-sm md:text-base font-semibold text-[#F3D58A] mb-1">
              {hindiEyebrow}
            </p>
          )}
          <h1 className="font-veda-serif text-3xl md:text-5xl font-bold text-white leading-tight tracking-normal">
            {title}
          </h1>
          {description && (
            <p className="mt-2.5 text-[15px] md:text-base text-[#FBE9D0]/90 leading-relaxed max-w-prose">
              {description}
            </p>
          )}
          {meta && <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#F3D58A]">{meta}</div>}

          {(primaryCta || secondaryCta) && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {primaryCta &&
                (primaryCta.href ? (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-[#F3D58A] hover:bg-[#D9A441] text-[#3D0A0A] text-[15px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D58A]"
                  >
                    {primaryCta.label}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={primaryCta.onClick}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-[#F3D58A] hover:bg-[#D9A441] text-[#3D0A0A] text-[15px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D58A]"
                  >
                    {primaryCta.label}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ))}

              {secondaryCta &&
                (secondaryCta.href ? (
                  <Link
                    href={secondaryCta.href}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-[#F3D58A]/60 bg-white/5 hover:bg-white/10 text-white text-[15px] font-semibold transition-colors"
                  >
                    {secondaryCta.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={secondaryCta.onClick}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-[#F3D58A]/60 bg-white/5 hover:bg-white/10 text-white text-[15px] font-semibold transition-colors"
                  >
                    {secondaryCta.label}
                  </button>
                ))}
            </div>
          )}
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-[#7E0F15] via-[#D9A441] to-[#7E0F15]" aria-hidden="true" />
    </section>
  );
}
