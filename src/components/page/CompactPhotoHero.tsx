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
    <section aria-labelledby={headingId} className={`relative isolate grid content-center overflow-hidden border-b border-[#EBD7B0] bg-gradient-to-r from-[#FBEBD3] via-[#FCEFDB] to-[#F8E2C2] sm:min-h-[168px] ${compactMobile ? "min-h-[112px]" : "min-h-[148px]"}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-[56%] opacity-35 [mask-image:linear-gradient(to_right,transparent_0%,transparent_6%,rgba(0,0,0,0.1)_14%,rgba(0,0,0,0.35)_24%,rgba(0,0,0,0.72)_36%,black_48%)] sm:w-[72%] sm:opacity-70 lg:w-[76%] lg:opacity-100"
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
      <div className={`mx-auto w-full max-w-[1240px] px-4 sm:px-6 sm:py-4 ${compactMobile ? "py-2" : "py-3"}`}>
        <Breadcrumbs items={breadcrumbs} className="mb-1" />
        <h1 id={headingId} className="font-veda-serif text-[25px] leading-tight font-bold text-[#7E0F15] sm:text-[32px]">
          {title}
        </h1>
        <p className={`mt-1 max-w-[510px] text-sm font-medium text-[#1A0E08] sm:font-normal sm:text-[#2A1A12] sm:text-[15px] ${compactMobile ? "leading-snug sm:leading-relaxed" : "leading-relaxed"}`}>{description}</p>
      </div>
    </section>
  );
}
