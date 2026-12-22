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
  onEdit: (step: 1 | 2 | 3) => void;
}

function ReviewSection({ title, onEdit, children }: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[#E3D3B3] bg-[#FFF9EF] px-4 pb-4 text-sm text-[#2A1A12]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-veda-serif text-base font-bold text-[#7E0F15]">{title}</h3>
        <button type="button" onClick={onEdit} aria-label={`Edit ${title}`} className="min-h-[44px] px-2 font-semibold text-[#7E0F15] underline underline-offset-4">
          Edit
        </button>
      </div>
      <div className="space-y-1">{children}</div>
    </section>
  );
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
  onEdit,
}: BookingStep4ReviewProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-3 text-sm">
        <ReviewSection title="Puja and date" onEdit={() => onEdit(1)}>
          <p className="font-semibold">{puja.title}</p>
          <p>{puja.temple}</p>
          <p>{selectedPackage?.name} / {mode === "in-person" ? "In person" : "Online"}</p>
          <p>{formattedDate || "Festival Tithi"} / <span className="capitalize">{pujaSlot}</span></p>
        </ReviewSection>
        <ReviewSection title="Devotee details" onEdit={() => onEdit(2)}>
          <p className="font-semibold">{devoteeName}</p>
          <p>WhatsApp: {devoteePhone}</p>
          {gotra && <p>Gotra: {gotra}</p>}
          <p>Sankalp: {sankalpWish}</p>
          {familyList.length > 0 && <p>Family members: {familyList.join(", ")}</p>}
        </ReviewSection>
        <ReviewSection title="Prasad and add-ons" onEdit={() => onEdit(3)}>
          {needsPrasadAddress && <p>Prasad delivery: {addressSummary}</p>}
          <p>Chadhava: {chadhavaTotal > 0 ? formatINR(chadhavaTotal) : "Not added"}</p>
        </ReviewSection>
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
          The next step shows payment options. You can submit your booking request and pay later.
        </p>
      </div>
    </div>
  );
}
