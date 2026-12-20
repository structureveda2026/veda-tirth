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
    <div className="rounded-[16px] border border-[#E3D3B3] bg-white p-5 sm:p-6 shadow-[0_6px_24px_rgba(61,10,10,0.06)] space-y-4">
      <div className="flex items-start gap-3">
        <img
          src={puja.image}
          alt={puja.title}
          className="w-16 h-16 rounded-[10px] object-cover border border-[#E3D3B3] shrink-0"
        />
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#B8893A]">
            Seva Summary
          </p>
          <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12] leading-snug">
            {puja.title}
          </h3>
          <p className="text-xs text-[#6B5A4A] flex items-center gap-1 mt-0.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#7E0F15] shrink-0" aria-hidden="true" />
            <span className="truncate">{puja.temple}</span>
          </p>
        </div>
      </div>

      <div className="space-y-2 py-3.5 border-y border-[#F1DDBB] text-sm">
        <div className="flex justify-between gap-2">
          <span className="text-[#6B5A4A]">Mode</span>
          <span className="font-semibold text-[#2A1A12]">
            {mode === "in-person" ? "In-Person" : "Online Sankalp"}
          </span>
        </div>
        {selectedPackage && (
          <div className="flex justify-between gap-2">
            <span className="text-[#6B5A4A]">Package</span>
            <span className="font-semibold text-[#2A1A12] text-right">
              {selectedPackage.name}
            </span>
          </div>
        )}
        {pujaDate && (
          <div className="flex justify-between gap-2">
            <span className="text-[#6B5A4A] inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" /> Date
            </span>
            <span className="font-semibold text-[#2A1A12]">{pujaDate}</span>
          </div>
        )}
        {pujaSlot && (
          <div className="flex justify-between gap-2">
            <span className="text-[#6B5A4A] inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" /> Slot
            </span>
            <span className="font-semibold text-[#2A1A12] capitalize">{pujaSlot}</span>
          </div>
        )}
        <div className="flex justify-between gap-2 pt-1">
          <span className="text-[#6B5A4A]">Package Dakshina</span>
          <span className="font-semibold text-[#2A1A12] tabular-nums">
            {formatINR(packageDakshina)}
          </span>
        </div>
        {chadhavaTotal > 0 && (
          <div className="flex justify-between gap-2">
            <span className="text-[#6B5A4A]">Chadhava ({chadhavaCount})</span>
            <span className="font-semibold text-[#2A1A12] tabular-nums">
              {formatINR(chadhavaTotal)}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-semibold text-[#2A1A12]">Total Dakshina</span>
        <span className="text-2xl font-bold text-[#7E0F15] tabular-nums">
          {formatINR(totalDakshina)}
        </span>
      </div>
    </div>
  );
}
