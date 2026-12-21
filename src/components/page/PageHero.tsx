import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, BreadcrumbItem } from "./Breadcrumbs";

interface HeroCta {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface PageHeroProps {
  title: string;
  description?: string;
  /** Kept for API compatibility; no longer rendered (reduces repeated decorative text). */
  hindiEyebrow?: string;
  /** Small label above the title, e.g. "Sacred Chadhava". */
  eyebrow?: string;
  breadcrumbs: BreadcrumbItem[];
  imageSrc?: string;
  imageAlt?: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  meta?: React.ReactNode;
  /** Extra content under the text, e.g. a search bar. */
  children?: React.ReactNode;
}

const primaryCls =
  "inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm sm:text-[15px] font-semibold shadow-[0_8px_20px_rgba(126,15,21,0.25)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] focus-visible:ring-offset-2";
const secondaryCls =
  "inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-[#7E0F15]/35 bg-[#FFFBF3] hover:bg-white text-[#7E0F15] text-sm sm:text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]";

function Cta({ cta, primary }: { cta: HeroCta; primary: boolean }) {
  const cls = primary ? primaryCls : secondaryCls;
  const inner = (
    <>
      {cta.label}
      {primary && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
    </>
  );
  return cta.href ? (
    <Link href={cta.href} className={cls}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={cta.onClick} className={cls}>
      {inner}
    </button>
  );
}

/**
 * Reference-style page hero: parchment text panel on the left, temple photograph
 * fading in from the right (desktop) or shown as a band under the text (mobile).
 */
export function PageHero({
  title,
  description,
  eyebrow,
  breadcrumbs,
  imageSrc,
  imageAlt = "",
  primaryCta,
  secondaryCta,
  meta,
  children,
}: PageHeroProps) {
  const hasImage = Boolean(imageSrc);

  if (!hasImage) {
    return (
      <section className="bg-gradient-to-b from-[#FBEBD3] to-[#FFF8EC] border-b border-[#EBD7B0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5 sm:py-7">
          <Breadcrumbs items={breadcrumbs} className="mb-2" />
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9A6B16] mb-1">{eyebrow}</p>
          )}
          <h1 className="font-veda-serif text-[26px] sm:text-[34px] font-bold leading-tight text-[#7E0F15] tracking-normal">
            {title}
          </h1>
          {description && (
            <p className="mt-1.5 text-sm sm:text-base text-[#4A3A2C] leading-relaxed max-w-2xl">{description}</p>
          )}
          {meta && <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#7E0F15]">{meta}</div>}
          {(primaryCta || secondaryCta) && (
            <div className="mt-4 flex flex-wrap gap-3">
              {primaryCta && <Cta cta={primaryCta} primary />}
              {secondaryCta && <Cta cta={secondaryCta} primary={false} />}
            </div>
          )}
          {children && <div className="mt-4">{children}</div>}
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#FBEBD3] via-[#FCEFDB] to-[#F8E2C2] border-b border-[#EBD7B0]">
      <div className="hidden lg:block absolute inset-0 -z-10" aria-hidden="true">
        <img
          src={imageSrc}
          alt=""
          fetchPriority="high"
          className="absolute inset-y-0 right-0 h-full w-[66%] object-cover object-center [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_22%,black_45%)]"
        />
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-5 sm:pt-7 lg:py-12">
        <Breadcrumbs items={breadcrumbs} className="mb-3" />
        <div className="max-w-[560px]">
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9A6B16] mb-1.5">{eyebrow}</p>
          )}
          <h1 className="font-veda-serif text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.1] text-[#7E0F15] tracking-normal">
            {title}
          </h1>
          {description && (
            <p className="mt-2.5 text-[15px] sm:text-base text-[#3E2E22] leading-relaxed">{description}</p>
          )}
          {meta && <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#7E0F15]">{meta}</div>}
          {(primaryCta || secondaryCta) && (
            <div className="mt-5 flex flex-wrap gap-3">
              {primaryCta && <Cta cta={primaryCta} primary />}
              {secondaryCta && <Cta cta={secondaryCta} primary={false} />}
            </div>
          )}
          {children && <div className="mt-5">{children}</div>}
        </div>
      </div>

      <img
        src={imageSrc}
        alt={imageAlt}
        fetchPriority="high"
        className="lg:hidden mt-5 w-full h-[150px] sm:h-[240px] object-cover object-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_30%)]"
      />
    </section>
  );
}
