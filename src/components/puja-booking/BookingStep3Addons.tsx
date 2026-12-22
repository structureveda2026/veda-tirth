import React from "react";
import { Check } from "lucide-react";
import { ChadhavaOffering } from "@/data/chadhavaData";
import { FormField, formatINR, inputBaseClass } from "@/components/page";

interface BookingStep3AddonsProps {
  templeChadhava: ChadhavaOffering[];
  selectedChadhavaIds: string[];
  onToggleChadhava: (id: string) => void;
  includesPrasad: boolean;
  mode: "online" | "in-person";
  wantPrasadShipping: boolean;
  onTogglePrasadShipping: (v: boolean) => void;
  needsPrasadAddress: boolean;
  onCopySameAsDevotee: () => void;
  recipientName: string;
  onChangeRecipientName: (v: string) => void;
  recipientPhone: string;
  onChangeRecipientPhone: (v: string) => void;
  addressLine: string;
  onChangeAddressLine: (v: string) => void;
  city: string;
  onChangeCity: (v: string) => void;
  pincode: string;
  onChangePincode: (v: string) => void;
  attendeeCount: number;
  onChangeAttendeeCount: (v: number) => void;
  errors: Record<string, string>;
}

export function BookingStep3Addons({
  templeChadhava,
  selectedChadhavaIds,
  onToggleChadhava,
  includesPrasad,
  mode,
  wantPrasadShipping,
  onTogglePrasadShipping,
  needsPrasadAddress,
  onCopySameAsDevotee,
  recipientName,
  onChangeRecipientName,
  recipientPhone,
  onChangeRecipientPhone,
  addressLine,
  onChangeAddressLine,
  city,
  onChangeCity,
  pincode,
  onChangePincode,
  attendeeCount,
  onChangeAttendeeCount,
  errors,
}: BookingStep3AddonsProps) {
  return (
    <div className="space-y-6">
      {mode === "in-person" && (
        <div className="rounded-2xl border border-[#E3D3B3] bg-[#FBEFD6] p-4 space-y-3">
          <FormField id="field-attendeeCount" label="Number of attendees at temple">
            <input id="field-attendeeCount" name="attendeeCount" type="number" inputMode="numeric" min={1} max={20} value={attendeeCount} onChange={(e) => onChangeAttendeeCount(Math.max(1, Number(e.target.value) || 1))} className={`${inputBaseClass} max-w-[140px]`} />
          </FormField>
          {includesPrasad && (
            <label className="flex items-center gap-2.5 min-h-[44px] text-sm font-medium text-[#2A1A12] cursor-pointer">
              <input name="prasadShipping" type="checkbox" checked={wantPrasadShipping} onChange={(e) => onTogglePrasadShipping(e.target.checked)} className="w-4 h-4 accent-[#7E0F15]" />
              <span>Also ship consecrated prasad to my home address</span>
            </label>
          )}
        </div>
      )}

      {needsPrasadAddress && (
        <div className="rounded-xl border border-[#E3D3B3] bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15]">Prasad delivery address</h2>
            <button type="button" onClick={onCopySameAsDevotee} className="min-h-[44px] px-2 text-sm font-semibold text-[#7E0F15] underline underline-offset-4">Use devotee name and phone</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField id="field-recipientName" label="Recipient name" required error={errors.recipientName}><input id="field-recipientName" name="recipientName" type="text" autoComplete="name" value={recipientName} onChange={(e) => onChangeRecipientName(e.target.value)} className={inputBaseClass} /></FormField>
            <FormField id="field-recipientPhone" label="Recipient mobile" required error={errors.recipientPhone}><input id="field-recipientPhone" name="recipientPhone" type="tel" inputMode="numeric" autoComplete="tel" spellCheck={false} value={recipientPhone} onChange={(e) => onChangeRecipientPhone(e.target.value)} className={inputBaseClass} /></FormField>
          </div>
          <FormField id="field-addressLine" label="Full address (house number, street, landmark)" required error={errors.addressLine}><input id="field-addressLine" name="addressLine" type="text" autoComplete="street-address" value={addressLine} onChange={(e) => onChangeAddressLine(e.target.value)} className={inputBaseClass} /></FormField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField id="field-city" label="City" required error={errors.city}><input id="field-city" name="city" type="text" autoComplete="address-level2" value={city} onChange={(e) => onChangeCity(e.target.value)} className={inputBaseClass} /></FormField>
            <FormField id="field-pincode" label="6-digit pincode" required error={errors.pincode}><input id="field-pincode" name="pincode" type="text" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={pincode} onChange={(e) => onChangePincode(e.target.value.replace(/\D/g, ""))} className={inputBaseClass} /></FormField>
          </div>
        </div>
      )}

      {templeChadhava.length > 0 && (
        <fieldset className="space-y-3">
          <legend className="font-veda-serif text-lg font-bold text-[#7E0F15]">Add sacred Chadhava (optional)</legend>
          <p className="text-sm text-[#5A4634]">You can continue without adding Chadhava.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Optional Chadhava">
            {templeChadhava.map((item) => {
              const checked = selectedChadhavaIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={checked}
                  aria-label={`${item.name}, ${formatINR(item.price)}`}
                  onClick={() => onToggleChadhava(item.id)}
                  className={`min-h-[64px] p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A] ${checked ? "border-[#7E0F15] bg-[#FBEFD6]" : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"}`}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[#2A1A12] break-words">{item.name}</span>
                    <span className="block text-xs text-[#6B5A4A] tabular-nums">+{formatINR(item.price)}</span>
                  </span>
                  <span aria-hidden="true" className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${checked ? "bg-[#7E0F15] border-[#7E0F15] text-white" : "border-[#E3D3B3] bg-white"}`}>
                    {checked && <Check className="w-3.5 h-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

    </div>
  );
}
