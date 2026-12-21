import React from "react";
import { Check } from "lucide-react";
import {
  ALL_PUJAS,
  PujaOffering,
  PujaOfferingPackage,
  getPackagePrice,
} from "@/data/pujaData";
import { FormField, VedaBadge, formatINR, inputBaseClass } from "@/components/page";

interface BookingStep1PujaProps {
  isPreselectedPuja: boolean;
  selectedPuja: PujaOffering;
  selectedPujaId: string;
  onSelectPuja: (id: string) => void;
  mode: "online" | "in-person";
  onSelectMode: (mode: "online" | "in-person") => void;
  packages: PujaOfferingPackage[];
  selectedPackage?: PujaOfferingPackage;
  onSelectPackage: (id: string) => void;
  ritualType: string;
  pujaDate: string;
  onChangeDate: (val: string) => void;
  todayIso: string;
  pujaSlot: string;
  onChangeSlot: (id: string) => void;
  timeSlots: { id: string; label: string; cutoffHour: number }[];
  isSlotDisabled: (id: string, cutoffHour: number) => boolean;
  errors: Record<string, string>;
}

export function BookingStep1Puja({
  isPreselectedPuja,
  selectedPuja,
  selectedPujaId,
  onSelectPuja,
  mode,
  onSelectMode,
  packages,
  selectedPackage,
  onSelectPackage,
  ritualType,
  pujaDate,
  onChangeDate,
  todayIso,
  pujaSlot,
  onChangeSlot,
  timeSlots,
  isSlotDisabled,
  errors,
}: BookingStep1PujaProps) {
  return (
    <div className="space-y-6">
      {!isPreselectedPuja && (
        <FormField id="field-pujaSelect" label="Select Vedic Puja" required>
          <select
            id="field-pujaSelect"
            name="puja"
            value={selectedPujaId}
            onChange={(e) => onSelectPuja(e.target.value)}
            className={inputBaseClass}
          >
            {ALL_PUJAS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} · {p.temple}
              </option>
            ))}
          </select>
        </FormField>
      )}

      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-[#2A1A12]">Participation mode</legend>
        <div role="radiogroup" aria-label="Participation mode" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(
            [
              {
                id: "online" as const,
                title: "Online Sankalp",
                desc: "Performed in your Gotra with WhatsApp HD video and prasad.",
              },
              {
                id: "in-person" as const,
                title: "In-Person at Temple",
                desc: "Attend personally at the mandir with pandit coordination.",
              },
            ] as const
          ).map((opt) => {
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                aria-describedby={`mode-${opt.id}-description`}
                onClick={() => onSelectMode(opt.id)}
                className={`p-4 rounded-2xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A] ${
                  active
                    ? "border-[#7E0F15] bg-[#FBEFD6]"
                    : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-veda-serif text-base font-bold text-[#2A1A12]">{opt.title}</span>
                  {active && <VedaBadge tone="maroon">Selected</VedaBadge>}
                </div>
                <p id={`mode-${opt.id}-description`} className="mt-1 text-sm text-[#6B5A4A]">
                  {opt.desc}
                </p>
              </button>
            );
          })}
        </div>
      </fieldset>

      {packages.length > 0 && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#2A1A12]">Select seva package</legend>
          <div role="radiogroup" aria-label="Seva package" className="space-y-2.5">
            {packages.map((pkg) => {
              const active = selectedPackage?.id === pkg.id;
              const price = getPackagePrice(pkg, mode);
              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-describedby={`package-${pkg.id}-description`}
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A] ${
                    active
                      ? "border-[#7E0F15] bg-[#FBEFD6]"
                      : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-veda-serif text-base font-bold text-[#2A1A12] break-words">{pkg.name}</span>
                      {pkg.recommended && <VedaBadge tone="gold">Recommended</VedaBadge>}
                    </span>
                    <span id={`package-${pkg.id}-description`} className="mt-0.5 block text-sm text-[#6B5A4A]">
                      {pkg.description}
                    </span>
                  </span>
                  <span className="text-base font-bold text-[#7E0F15] tabular-nums shrink-0">{formatINR(price)}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {ritualType === "festival" ? (
        <div className="rounded-2xl border border-[#E3D3B3] bg-[#FBEFD6] p-4 text-sm text-[#2A1A12]">
          <strong>Festival Tithi:</strong> {selectedPuja.fixedFestivalDate || "Auspicious Festival Date"}
        </div>
      ) : (
        <FormField id="field-pujaDate" label="Preferred puja date" required error={errors.pujaDate}>
          <input
            id="field-pujaDate"
            name="pujaDate"
            type="date"
            autoComplete="off"
            min={todayIso}
            value={pujaDate}
            onChange={(e) => onChangeDate(e.target.value)}
            aria-invalid={Boolean(errors.pujaDate)}
            aria-describedby={errors.pujaDate ? "field-pujaDate-error" : undefined}
            className={inputBaseClass}
          />
        </FormField>
      )}

      <FormField id="field-pujaSlot" label="Muhurat time slot" required error={errors.pujaSlot}>
        <div
          id="field-pujaSlot"
          role="radiogroup"
          aria-label="Muhurat time slot"
          aria-invalid={Boolean(errors.pujaSlot)}
          aria-describedby={errors.pujaSlot ? "field-pujaSlot-error" : undefined}
          className="grid grid-cols-1 gap-2.5"
        >
          {timeSlots.map((slot) => {
            const disabled = isSlotDisabled(slot.id, slot.cutoffHour);
            const active = pujaSlot === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={disabled}
                onClick={() => onChangeSlot(slot.id)}
                className={`min-h-[48px] px-4 py-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A] disabled:opacity-50 ${
                  active
                    ? "border-[#7E0F15] bg-[#FBEFD6]"
                    : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"
                }`}
              >
                <span className="text-sm font-medium text-[#2A1A12]">{slot.label}</span>
                {active && <Check className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
        <p className="mt-1 text-xs text-[#6B5A4A]">The seva desk will confirm availability on WhatsApp.</p>
      </FormField>
    </div>
  );
}
