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
            value={selectedPujaId}
            onChange={(e) => onSelectPuja(e.target.value)}
            className={inputBaseClass}
          >
            {ALL_PUJAS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} — {p.temple}
              </option>
            ))}
          </select>
        </FormField>
      )}

      {/* Participation Mode */}
      <div className="space-y-2">
        <p className="text-sm font-semibold text-[#2A1A12]">How would you like to participate?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(
            [
              {
                id: "online" as const,
                title: "Online Sankalp",
                desc: "Your Sankalp is recited at the temple. We share a WhatsApp video; prasad is shipped when included in your package.",
              },
              {
                id: "in-person" as const,
                title: "In-Person at Temple",
                desc: "Attend the temple in person. Our seva desk coordinates your visit; home delivery is optional when prasad is included.",
              },
            ] as const
          ).map((opt) => {
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectMode(opt.id)}
                className={`p-4 rounded-2xl border text-left transition-colors ${
                  active
                    ? "border-[#7E0F15] bg-[#FBEFD6]"
                    : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-veda-serif text-base font-bold text-[#2A1A12]">
                    {opt.title}
                  </span>
                  {active && <VedaBadge tone="maroon">Selected</VedaBadge>}
                </div>
                <p className="mt-1 text-sm text-[#6B5A4A]">{opt.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Packages */}
      {packages.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#2A1A12]">Select Seva Package</p>
          <div className="space-y-2.5">
            {packages.map((pkg) => {
              const active = selectedPackage?.id === pkg.id;
              const price = getPackagePrice(pkg, mode);
              return (
                <button
                  key={pkg.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start justify-between gap-3 transition-colors ${
                    active
                      ? "border-[#7E0F15] bg-[#FBEFD6]"
                      : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-veda-serif text-base font-bold text-[#2A1A12]">
                        {pkg.name}
                      </span>
                      {pkg.recommended && <VedaBadge tone="gold">Recommended</VedaBadge>}
                    </div>
                    <p className="mt-0.5 text-sm text-[#6B5A4A]">{pkg.description}</p>
                  </div>
                  <span className="text-base font-bold text-[#7E0F15] tabular-nums shrink-0">
                    {formatINR(price)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Date */}
      {ritualType === "festival" ? (
        <div className="rounded-2xl border border-[#E3D3B3] bg-[#FBEFD6] p-4 text-sm text-[#2A1A12]">
          <strong>Festival Tithi:</strong> {selectedPuja.fixedFestivalDate || "Auspicious Festival Date"}
        </div>
      ) : (
        <FormField
          id="field-pujaDate"
          label="Preferred Puja Date"
          required
          error={errors.pujaDate}
        >
          <input
            id="field-pujaDate"
            type="date"
            min={todayIso}
            value={pujaDate}
            onChange={(e) => onChangeDate(e.target.value)}
            className={inputBaseClass}
          />
        </FormField>
      )}

      {/* Muhurat Slot */}
      <FormField
        id="field-pujaSlot"
        label="Preferred time (India Standard Time)"
        required
        error={errors.pujaSlot}
      >
        <div id="field-pujaSlot" className="grid grid-cols-1 gap-2.5">
          {timeSlots.map((slot) => {
            const disabled = isSlotDisabled(slot.id, slot.cutoffHour);
            const active = pujaSlot === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                disabled={disabled}
                onClick={() => onChangeSlot(slot.id)}
                className={`min-h-[48px] px-4 py-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors disabled:opacity-50 ${
                  active
                    ? "border-[#7E0F15] bg-[#FBEFD6]"
                    : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"
                }`}
              >
                <span className="text-sm font-medium text-[#2A1A12]">{slot.label}</span>
                {active && <Check className="w-4 h-4 text-[#7E0F15] shrink-0" />}
              </button>
            );
          })}
        </div>
        <p className="mt-1 text-xs text-[#6B5A4A]">This is your preferred time. The seva desk will confirm availability on WhatsApp.</p>
      </FormField>
    </div>
  );
}
