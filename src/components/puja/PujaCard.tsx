import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { PujaOffering, TirthDestination, getPujaStartingDakshina } from "@/data/pujaData";
import { formatINR } from "@/components/page";
import { cardBase } from "@/components/home/shared";
import { PujaEnquiryLink } from "@/components/PujaEnquiryProvider";

const DESTINATION_LABELS: Record<TirthDestination, string> = {
  kashi: "Kashi",
  ayodhya: "Ayodhya",
  vrindavan: "Vrindavan",
  haridwar: "Haridwar",
};

export function PujaCard({ puja, compactOnMobile = false }: { puja: PujaOffering; compactOnMobile?: boolean }) {
  const online = getPujaStartingDakshina(puja, "online");
  const inPerson = getPujaStartingDakshina(puja, "in-person");
  const dham = DESTINATION_LABELS[puja.destination] || "Tirth Dham";
  const tagText = puja.tags?.[0] ?? puja.tag;
  const detailHref = `/pujas/${puja.slug || puja.id}`;

  return (
    <article className={`${cardBase} relative flex overflow-hidden group ${compactOnMobile ? "flex-row sm:flex-col" : "flex-col"}`}>
      <div className={`relative overflow-hidden bg-[#FBEFD6] ${compactOnMobile ? "w-[31%] shrink-0 sm:w-full sm:h-44" : "h-44"}`}>
        <Image
          src={puja.image}
          alt=""
          fill
          sizes={compactOnMobile ? "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 31vw" : "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
        {tagText && (
          <span className={`absolute top-2.5 left-2.5 rounded-full bg-[#7E0F15] px-2.5 py-0.5 text-xs font-semibold text-white ${compactOnMobile ? "hidden sm:inline" : ""}`}>
            {tagText}
          </span>
        )}
        <span className={`absolute bottom-2.5 left-2.5 items-center gap-1 rounded-full bg-[#FFFBF3]/95 px-2.5 py-0.5 text-xs font-semibold text-[#7E0F15] ${compactOnMobile ? "hidden sm:inline-flex" : "inline-flex"}`}>
          <MapPin className="w-3 h-3" aria-hidden="true" />
          {dham}
        </span>
      </div>

      <div className="p-3.5 flex min-w-0 flex-col flex-1">
        <p className="text-[13px] font-semibold text-[#82560C] line-clamp-2 leading-snug">{puja.temple}</p>
        <h3 className="mt-1 text-[15px] font-bold text-[#2A1A12] leading-snug line-clamp-3">
          <Link href={detailHref} className="hover:text-[#7E0F15] focus-visible:outline-none focus-visible:underline">
            {puja.title}
          </Link>
        </h3>

        {compactOnMobile && (
          <p className="mt-1 text-sm text-[#5A4634] sm:hidden">Online from <strong className="text-[#7E0F15]">{formatINR(online)}</strong></p>
        )}
        <dl className={`mt-3 grid-cols-[1fr_1fr_auto] items-center gap-2 rounded-lg border border-[#F1DDBB] bg-[#FFF6E6] px-2.5 py-2 ${compactOnMobile ? "hidden sm:grid" : "grid"}`}>
          <div>
            <dt className="text-xs text-[#6B5A4A]">Online</dt>
            <dd className="text-[15px] font-bold text-[#2A1A12] tabular-nums">{formatINR(online)}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6B5A4A] whitespace-nowrap">In-person</dt>
            <dd className="text-[15px] font-bold text-[#2A1A12] tabular-nums">{formatINR(inPerson)}</dd>
          </div>
          <div className="flex items-center gap-1 text-xs text-[#5A4634] border-l border-[#F1DDBB] pl-2">
            <Clock className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
            <dt className="sr-only">Duration</dt>
            <dd className="leading-tight max-w-[72px]">{puja.duration}</dd>
          </div>
        </dl>

        <div className={`grid gap-2 mt-auto pt-3 ${compactOnMobile ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2"}`}>
          <Link
            href={detailHref}
            className="inline-flex items-center justify-center min-h-[42px] px-3 rounded-lg border border-[#7E0F15]/35 text-[#7E0F15] text-sm font-semibold hover:bg-[#FBEFD6] transition-colors"
          >
            View details
          </Link>
          <PujaEnquiryLink pujaSlug={puja.slug}
            href={`/puja-booking?puja=${puja.id}`}
            className={`items-center justify-center gap-1.5 min-h-[42px] px-3 rounded-lg bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] focus-visible:ring-offset-2 ${compactOnMobile ? "hidden sm:inline-flex" : "inline-flex"}`}
          >
            Book Puja
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </PujaEnquiryLink>
        </div>
      </div>
    </article>
  );
}
