import React from "react";
import Link from "next/link";
import Image from "next/image";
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
  compactImage?: boolean;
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
  compactImage = false,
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
        <div className="absolute inset-y-0 right-0 h-full w-[80%]">
          <Image
            src={imageSrc!}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="object-cover object-center [mask-image:linear-gradient(to_right,transparent_0%,transparent_6%,rgba(0,0,0,0.1)_14%,rgba(0,0,0,0.35)_24%,rgba(0,0,0,0.72)_36%,black_48%)]"
          />
        </div>
      </div>

      <div className={`max-w-[1240px] mx-auto px-4 sm:px-6 ${compactImage ? "pt-3 lg:py-6" : "pt-4 sm:pt-6 lg:py-12"}`}>
        <Breadcrumbs items={breadcrumbs} className="mb-3" />
        <div className="max-w-[560px]">
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9A6B16] mb-1.5">{eyebrow}</p>
          )}
          <h1 className={`font-veda-serif font-bold leading-[1.1] text-[#7E0F15] tracking-normal ${compactImage ? "text-[26px] sm:text-[34px]" : "text-[28px] sm:text-[38px] lg:text-[44px]"}`}>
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

      <div className={`lg:hidden relative w-full ${compactImage ? "mt-2 h-16 sm:h-24" : "mt-3 h-[108px] sm:h-[168px]"}`}>
        <Image
          src={imageSrc!}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.2)_12%,rgba(0,0,0,0.65)_24%,black_36%)]"
        />
      </div>
    </section>
  );
}
