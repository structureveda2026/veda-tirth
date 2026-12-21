import React from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { PujaOffering, PujaOfferingPackage } from "@/data/pujaData";
import { formatINR } from "@/components/page";

interface BookingSummaryCardProps {
  puja: PujaOffering;
  mode: "online" | "in-person";
  selectedPackage?: PujaOfferingPackage;
  packageDakshina: number;
  chadhavaCount: number;
  chadhavaTotal: number;
  totalDakshina: number;
  pujaDate: string;
  pujaSlot: string;
}

export function BookingSummaryCard({
  puja,
  mode,
  selectedPackage,
  packageDakshina,
  chadhavaCount,
  chadhavaTotal,
  totalDakshina,
  pujaDate,
  pujaSlot,
}: BookingSummaryCardProps) {
  return (
    <section
      aria-labelledby="booking-summary-title"
      className="rounded-2xl border border-[#E3D3B3] bg-white p-5 sm:p-6 shadow-[0_6px_24px_rgba(61,10,10,0.06)] space-y-4"
    >
      <div className="flex items-start gap-3">
        <img
          src={puja.image}
          alt=""
          width={64}
          height={64}
          className="w-16 h-16 rounded-2xl object-cover border border-[#E3D3B3] shrink-0"
        />
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#9A6B16]">
            Seva summary
          </p>
          <h2
            id="booking-summary-title"
            className="font-veda-serif text-lg font-bold text-[#2A1A12] leading-snug break-words"
          >
            {puja.title}
          </h2>
          <p className="text-xs text-[#6B5A4A] flex items-center gap-1 mt-0.5 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#7E0F15] shrink-0" aria-hidden="true" />
            <span className="truncate">{puja.temple}</span>
          </p>
        </div>
      </div>

      <div className="space-y-2 py-3.5 border-y border-[#F1DDBB] text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-[#6B5A4A]">Mode</span>
          <span className="font-semibold text-[#2A1A12] text-right break-words">
            {mode === "in-person" ? "In-Person" : "Online Sankalp"}
          </span>
        </div>
        {selectedPackage && (
          <div className="flex justify-between gap-3">
            <span className="text-[#6B5A4A]">Package</span>
            <span className="font-semibold text-[#2A1A12] text-right break-words">
              {selectedPackage.name}
            </span>
          </div>
        )}
        {pujaDate && (
          <div className="flex justify-between gap-3">
            <span className="text-[#6B5A4A] inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" /> Date
            </span>
            <span className="font-semibold text-[#2A1A12] text-right">{pujaDate}</span>
          </div>
        )}
        {pujaSlot && (
          <div className="flex justify-between gap-3">
            <span className="text-[#6B5A4A] inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" /> Slot
            </span>
            <span className="font-semibold text-[#2A1A12] capitalize text-right">{pujaSlot}</span>
          </div>
        )}
        <div className="flex justify-between gap-3 pt-1">
          <span className="text-[#6B5A4A]">Puja package</span>
          <span className="font-semibold text-[#2A1A12] tabular-nums">{formatINR(packageDakshina)}</span>
        </div>
        {chadhavaTotal > 0 && (
          <div className="flex justify-between gap-3">
            <span className="text-[#6B5A4A]">Chadhava ({chadhavaCount})</span>
            <span className="font-semibold text-[#2A1A12] tabular-nums">{formatINR(chadhavaTotal)}</span>
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <div>
          <span className="text-sm font-semibold text-[#2A1A12]">Estimated total</span>
          <p className="text-xs text-[#6B5A4A]">Updates with your selections</p>
        </div>
        <span
          aria-live="polite"
          className="text-2xl font-bold text-[#7E0F15] tabular-nums text-right"
        >
          {formatINR(totalDakshina)}
        </span>
      </div>
    </section>
  );
}
