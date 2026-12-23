import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

export function CompactPhotoHero({
  headingId,
  title,
  description,
  breadcrumbs,
  imageSrc,
  compactMobile = false,
}: {
  headingId: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  imageSrc: string;
  compactMobile?: boolean;
}) {
  return (
    <section aria-labelledby={headingId} className={`relative isolate grid content-center overflow-hidden border-b border-[#EBD7B0] bg-[#140A06] sm:bg-gradient-to-r sm:from-[#FBEBD3] sm:via-[#FCEFDB] sm:to-[#F8E2C2] ${compactMobile ? "min-h-[112px] sm:min-h-[168px]" : "min-h-[164px] sm:min-h-[192px]"}`}>
      {/* Mobile background photo with dark scrim */}
      <div aria-hidden="true" className="sm:hidden absolute inset-0 -z-10">
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_57%]"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Tablet & desktop photo fading seamlessly into parchment */}
      <div
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 -z-10 sm:w-[72%] sm:opacity-70 lg:w-[76%] lg:opacity-100 [mask-image:linear-gradient(to_right,transparent_0%,transparent_6%,rgba(0,0,0,0.1)_14%,rgba(0,0,0,0.35)_24%,rgba(0,0,0,0.72)_36%,black_48%)]"
      >
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 76vw, 72vw"
          className="object-cover object-[center_57%]"
        />
      </div>

      <div className={`mx-auto w-full max-w-[1240px] px-4 sm:px-6 sm:pt-3 sm:pb-4 ${compactMobile ? "pt-2.5 pb-3.5" : "pt-3 pb-4"}`}>
        <Breadcrumbs items={breadcrumbs} darkBelow="sm" className="mb-1" />
        <h1 id={headingId} className="font-veda-serif text-[24px] leading-tight font-bold text-white sm:text-[#7E0F15] sm:text-[32px]">
          {title}
        </h1>
        <p className={`mt-1 max-w-[510px] text-sm text-white/90 sm:text-[#2A1A12] sm:text-[15px] ${compactMobile ? "leading-snug sm:leading-relaxed" : "leading-relaxed"}`}>{description}</p>
      </div>
    </section>
  );
}
