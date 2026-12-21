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
  packageDakshina: number;
  chadhavaTotal: number;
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
  packageDakshina,
  chadhavaTotal,
}: BookingStep4ReviewProps) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E3D3B3] bg-[#FFF9EF] p-5 space-y-3 text-sm">
        <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15]">
          Review Your Sankalp &amp; Booking
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <p className="text-xs text-[#6B5A4A]">Puja &amp; Temple</p>
            <p className="font-semibold text-[#2A1A12]">{puja.title}</p>
            <p className="text-xs text-[#6B5A4A]">{puja.temple}</p>
          </div>
          <div>
            <p className="text-xs text-[#6B5A4A]">Package &amp; Mode</p>
            <p className="font-semibold text-[#2A1A12]">
              {selectedPackage?.name} ({mode === "in-person" ? "In-Person" : "Online"})
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B5A4A]">Date &amp; Muhurat</p>
            <p className="font-semibold text-[#2A1A12]">
              {formattedDate || "Festival Tithi"} · <span className="capitalize">{pujaSlot}</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B5A4A]">Devotee &amp; Gotra</p>
            <p className="font-semibold text-[#2A1A12]">
              {devoteeName} ({gotra || "Kashyap"})
            </p>
            <p className="text-xs text-[#6B5A4A]">WhatsApp: {devoteePhone}</p>
          </div>
          <div>
            <p className="text-xs text-[#6B5A4A]">Sankalp Purpose</p>
            <p className="font-semibold text-[#2A1A12]">{sankalpWish}</p>
          </div>
          {familyList.length > 0 && (
            <div>
              <p className="text-xs text-[#6B5A4A]">Family Members</p>
              <p className="font-semibold text-[#2A1A12]">{familyList.join(", ")}</p>
            </div>
          )}
        </div>

        {needsPrasadAddress && (
          <div className="pt-2 border-t border-[#F1DDBB]">
            <p className="text-xs text-[#6B5A4A]">Prasad Delivery Address</p>
            <p className="font-semibold text-[#2A1A12]">{addressSummary}</p>
          </div>
        )}

        <div className="pt-3 border-t border-[#F1DDBB] space-y-1.5">
          <div className="flex justify-between gap-3">
            <span className="text-[#6B5A4A]">Selected package</span>
            <span className="font-medium tabular-nums">{formatINR(packageDakshina)}</span>
          </div>
          {chadhavaTotal > 0 && (
            <div className="flex justify-between gap-3">
              <span className="text-[#6B5A4A]">Optional chadhava</span>
              <span className="font-medium tabular-nums">{formatINR(chadhavaTotal)}</span>
            </div>
          )}
        </div>
        <div className="pt-2 border-t border-[#F1DDBB] flex items-baseline justify-between">
          <span className="font-semibold text-[#2A1A12]">Total due after confirmation</span>
          <span className="text-xl font-bold text-[#7E0F15] tabular-nums">
            {formatINR(totalDakshina)}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E3D3B3] bg-[#FBEFD6] p-4 flex items-start gap-3 text-sm text-[#2A1A12]">
        <ShieldCheck className="w-5 h-5 text-[#7E0F15] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Submitting sends a booking request; it does not charge you. Our temple seva desk will
          confirm your preferred time and contact you on WhatsApp with next steps and payment
          options. Your booking is confirmed after the seva desk completes that process.
        </p>
      </div>
    </div>
  );
}
