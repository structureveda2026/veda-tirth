import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { PujaOffering, TirthDestination, getPujaStartingDakshina } from "@/data/pujaData";
import { VedaBadge, formatINR } from "@/components/page";
import { cardBase } from "@/components/home/shared";

const DESTINATION_LABELS: Record<TirthDestination, string> = {
  kashi: "Varanasi, Uttar Pradesh",
  ayodhya: "Ayodhya, Uttar Pradesh",
  vrindavan: "Vrindavan, Uttar Pradesh",
  haridwar: "Haridwar, Uttarakhand",
};

export function PujaCard({ puja }: { puja: PujaOffering }) {
  const startingPrice = getPujaStartingDakshina(puja);
  const location = DESTINATION_LABELS[puja.destination] || "Tirth Dham";
  const tagText = puja.tags?.[0] ?? puja.tag;

  return (
    <article className={`${cardBase} bg-white flex flex-col overflow-hidden group`}>
      <Link href={`/pujas/${puja.slug || puja.id}`} className="relative aspect-[16/10] overflow-hidden bg-[#FBEFD6] block">
        <img
          src={puja.image}
          alt={`${puja.title} at ${puja.temple}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {tagText && (
          <div className="absolute top-3 left-3">
            <VedaBadge tone="parchment">{tagText}</VedaBadge>
          </div>
        )}
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <Link href={`/pujas/${puja.slug || puja.id}`} className="block">
            <h3 className="font-veda-serif text-lg md:text-xl font-bold text-[#2A1A12] group-hover:text-[#7E0F15] transition-colors line-clamp-2">
              {puja.title}
            </h3>
          </Link>

          <div className="flex items-start gap-1.5 text-sm">
            <MapPin className="w-4 h-4 text-[#7E0F15] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-semibold text-[#7E0F15] leading-tight truncate">{puja.temple}</p>
              <p className="text-xs text-[#6B5A4A]">{location}</p>
            </div>
          </div>

          <p className="text-sm text-[#6B5A4A] leading-relaxed line-clamp-2">{puja.description}</p>
        </div>

        <div className="pt-3 border-t border-[#F1DDBB] space-y-3">
          <div className="flex items-center justify-between gap-2 text-sm">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs text-[#6B5A4A]">Starting at</span>
              <span className="text-lg font-bold text-[#7E0F15] tabular-nums">
                {formatINR(startingPrice)}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-[#6B5A4A] whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#B8893A]" aria-hidden="true" />
              {puja.duration}
              {puja.includesPrasad ? " · Prasad" : ""}
            </span>
          </div>

          <Link
            href={`/puja-booking?puja=${puja.id}`}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-full font-semibold text-[15px] flex items-center justify-center gap-2 bg-[#7E0F15] hover:bg-[#5A0A0F] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A]"
          >
            <span>Book Puja</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
