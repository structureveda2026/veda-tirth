import React from "react";
import { ShieldCheck } from "lucide-react";
import { PujaOffering, PujaOfferingPackage } from "@/data/pujaData";
import { formatINR } from "@/components/page";

interface BookingStep4ReviewProps {
  puja: PujaOffering;
  mode: "online" | "in-person";
  selectedPackage?: PujaOfferingPackage;
  formattedDate: string;
  pujaSlot: string;
  devoteeName: string;
  devoteePhone: string;
  gotra: string;
  familyList: string[];
  sankalpWish: string;
  needsPrasadAddress: boolean;
  addressSummary: string;
  totalDakshina: number;
}

export function BookingStep4Review({
  puja,
  mode,
  selectedPackage,
  formattedDate,
  pujaSlot,
  devoteeName,
  devoteePhone,
  gotra,
  familyList,
  sankalpWish,
  needsPrasadAddress,
  addressSummary,
  totalDakshina,
}: BookingStep4ReviewProps) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E3D3B3] bg-[#FFF9EF] p-5 space-y-3 text-sm">
        <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15]">Review your Sankalp &amp; booking</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="min-w-0"><p className="text-xs text-[#6B5A4A]">Puja &amp; temple</p><p className="font-semibold text-[#2A1A12] break-words">{puja.title}</p><p className="text-xs text-[#6B5A4A] break-words">{puja.temple}</p></div>
          <div className="min-w-0"><p className="text-xs text-[#6B5A4A]">Package &amp; mode</p><p className="font-semibold text-[#2A1A12] break-words">{selectedPackage?.name} ({mode === "in-person" ? "In-Person" : "Online"})</p></div>
          <div><p className="text-xs text-[#6B5A4A]">Date &amp; muhurat</p><p className="font-semibold text-[#2A1A12] break-words">{formattedDate || "Festival Tithi"} · <span className="capitalize">{pujaSlot}</span></p></div>
          <div className="min-w-0"><p className="text-xs text-[#6B5A4A]">Devotee &amp; Gotra</p><p className="font-semibold text-[#2A1A12] break-words">{devoteeName} ({gotra || "Not specified"})</p><p className="text-xs text-[#6B5A4A] break-words">WhatsApp: {devoteePhone}</p></div>
          <div><p className="text-xs text-[#6B5A4A]">Sankalp purpose</p><p className="font-semibold text-[#2A1A12] break-words">{sankalpWish}</p></div>
          {familyList.length > 0 && <div className="min-w-0"><p className="text-xs text-[#6B5A4A]">Family members</p><p className="font-semibold text-[#2A1A12] break-words">{familyList.join(", ")}</p></div>}
        </div>
        {needsPrasadAddress && <div className="pt-2 border-t border-[#F1DDBB]"><p className="text-xs text-[#6B5A4A]">Prasad delivery address</p><p className="font-semibold text-[#2A1A12] break-words">{addressSummary}</p></div>}
        <div className="pt-3 border-t border-[#F1DDBB] flex items-baseline justify-between gap-3"><span className="font-semibold text-[#2A1A12]">Estimated total</span><span className="text-xl font-bold text-[#7E0F15] tabular-nums">{formatINR(totalDakshina)}</span></div>
      </div>
      <div className="rounded-2xl border border-[#E3D3B3] bg-[#FBEFD6] p-4 flex items-start gap-3 text-sm text-[#2A1A12]"><ShieldCheck className="w-5 h-5 text-[#7E0F15] shrink-0 mt-0.5" aria-hidden="true" /><p>Once you submit, our temple seva desk will confirm your Muhurat slot and share payment &amp; Sankalp details on WhatsApp.</p></div>
    </div>
  );
}
