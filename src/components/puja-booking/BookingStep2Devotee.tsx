import React from "react";
import { Plus, X } from "lucide-react";
import { FormField, inputBaseClass } from "@/components/page";

interface SavedMember {
  id: string;
  name: string;
  relationship: string;
}

interface BookingStep2DevoteeProps {
  devoteeName: string;
  onChangeName: (v: string) => void;
  devoteePhone: string;
  onChangePhone: (v: string) => void;
  devoteeEmail: string;
  onChangeEmail: (v: string) => void;
  gotra: string;
  onChangeGotra: (v: string) => void;
  familyList: string[];
  familyMemberInput: string;
  onChangeFamilyInput: (v: string) => void;
  onAddFamilyMember: () => void;
  onRemoveFamilyMember: (name: string) => void;
  savedFamily: SavedMember[];
  onQuickAddSavedMember: (member: SavedMember) => void;
  sankalpWish: string;
  onChangeSankalpWish: (v: string) => void;
  sankalpWishes: string[];
  ritualType: string;
  ancestorName: string;
  onChangeAncestorName: (v: string) => void;
  ancestorRelation: string;
  onChangeAncestorRelation: (v: string) => void;
  ancestorTithi: string;
  onChangeAncestorTithi: (v: string) => void;
  birthDate: string;
  onChangeBirthDate: (v: string) => void;
  birthTime: string;
  onChangeBirthTime: (v: string) => void;
  birthPlace: string;
  onChangeBirthPlace: (v: string) => void;
  errors: Record<string, string>;
}

export function BookingStep2Devotee({
  devoteeName,
  onChangeName,
  devoteePhone,
  onChangePhone,
  devoteeEmail,
  onChangeEmail,
  gotra,
  onChangeGotra,
  familyList,
  familyMemberInput,
  onChangeFamilyInput,
  onAddFamilyMember,
  onRemoveFamilyMember,
  savedFamily,
  onQuickAddSavedMember,
  sankalpWish,
  onChangeSankalpWish,
  sankalpWishes,
  ritualType,
  ancestorName,
  onChangeAncestorName,
  ancestorRelation,
  onChangeAncestorRelation,
  ancestorTithi,
  onChangeAncestorTithi,
  birthDate,
  onChangeBirthDate,
  birthTime,
  onChangeBirthTime,
  birthPlace,
  onChangeBirthPlace,
  errors,
}: BookingStep2DevoteeProps) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="field-devoteeName"
          label="Primary Devotee Name (यजमान नाम)"
          required
          error={errors.devoteeName}
        >
          <input
            id="field-devoteeName"
            type="text"
            autoComplete="name"
            value={devoteeName}
            onChange={(e) => onChangeName(e.target.value)}
            placeholder="Full name for Sankalp"
            className={inputBaseClass}
          />
        </FormField>

        <FormField
          id="field-devoteePhone"
          label="WhatsApp Number (for Puja Video)"
          required
          error={errors.devoteePhone}
        >
          <input
            id="field-devoteePhone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={devoteePhone}
            onChange={(e) => onChangePhone(e.target.value)}
            placeholder="10-digit mobile number"
            className={inputBaseClass}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="field-gotra"
          label="Family Gotra (गोत्र)"
          hint="Leave blank if unknown — Kashyap Gotra will be used."
          error={errors.gotra}
        >
          <input
            id="field-gotra"
            type="text"
            value={gotra}
            onChange={(e) => onChangeGotra(e.target.value)}
            placeholder="e.g. Bharadwaj, Kashyap"
            className={inputBaseClass}
          />
        </FormField>

        <FormField id="field-devoteeEmail" label="Email Address (Optional)">
          <input
            id="field-devoteeEmail"
            type="email"
            autoComplete="email"
            value={devoteeEmail}
            onChange={(e) => onChangeEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputBaseClass}
          />
        </FormField>
      </div>

      {/* Family Members */}
      <div className="space-y-2.5">
        <label htmlFor="field-familyMember" className="block text-sm font-semibold text-[#2A1A12]">
          Additional Family Members in Sankalp (Optional)
        </label>

        {savedFamily.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {savedFamily.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onQuickAddSavedMember(m)}
                className="min-h-[36px] px-3 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-xs font-semibold text-[#7E0F15]"
              >
                + {m.name} ({m.relationship})
              </button>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <input
            id="field-familyMember"
            type="text"
            value={familyMemberInput}
            onChange={(e) => onChangeFamilyInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onAddFamilyMember();
              }
            }}
            placeholder="Add spouse, parents, or children"
            className={inputBaseClass}
          />
          <button
            type="button"
            onClick={onAddFamilyMember}
            aria-label="Add family member"
            className="shrink-0 min-h-[44px] px-4 rounded-[10px] bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>

        {familyList.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {familyList.map((member) => (
              <span
                key={member}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBEFD6] border border-[#E3D3B3] text-sm font-medium text-[#2A1A12]"
              >
                <span>{member}</span>
                <button
                  type="button"
                  onClick={() => onRemoveFamilyMember(member)}
                  aria-label={`Remove ${member}`}
                  className="text-[#7E0F15] hover:text-[#5A0A0F]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Sankalp Wish */}
      <FormField id="field-sankalpWish" label="Sankalp Purpose (संकल्प उद्देश्य)">
        <select
          id="field-sankalpWish"
          value={sankalpWish}
          onChange={(e) => onChangeSankalpWish(e.target.value)}
          className={inputBaseClass}
        >
          {sankalpWishes.map((w) => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>
      </FormField>

      {/* Pitru Ritual Fields */}
      {ritualType === "pitru" && (
        <div className="rounded-[12px] border border-[#E3D3B3] bg-[#FBEFD6] p-4 space-y-4">
          <p className="font-veda-serif text-base font-bold text-[#7E0F15]">
            Pitru Sankalp Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField
              id="field-ancestorName"
              label="Ancestor Name"
              required
              error={errors.ancestorName}
            >
              <input
                id="field-ancestorName"
                type="text"
                value={ancestorName}
                onChange={(e) => onChangeAncestorName(e.target.value)}
                className={inputBaseClass}
              />
            </FormField>
            <FormField
              id="field-ancestorRelation"
              label="Relation"
              required
              error={errors.ancestorRelation}
            >
              <input
                id="field-ancestorRelation"
                type="text"
                value={ancestorRelation}
                onChange={(e) => onChangeAncestorRelation(e.target.value)}
                placeholder="e.g. Grandfather"
                className={inputBaseClass}
              />
            </FormField>
            <FormField id="field-ancestorTithi" label="Tithi (Optional)">
              <input
                id="field-ancestorTithi"
                type="text"
                value={ancestorTithi}
                onChange={(e) => onChangeAncestorTithi(e.target.value)}
                placeholder="e.g. Amavasya"
                className={inputBaseClass}
              />
            </FormField>
          </div>
        </div>
      )}

      {/* Dosh Ritual Fields */}
      {ritualType === "dosh" && (
        <div className="rounded-[12px] border border-[#E3D3B3] bg-[#FBEFD6] p-4 space-y-4">
          <p className="font-veda-serif text-base font-bold text-[#7E0F15]">
            Birth Details for Dosh Nivaran
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormField
              id="field-birthDate"
              label="Birth Date"
              required
              error={errors.birthDate}
            >
              <input
                id="field-birthDate"
                type="date"
                value={birthDate}
                onChange={(e) => onChangeBirthDate(e.target.value)}
                className={inputBaseClass}
              />
            </FormField>
            <FormField id="field-birthTime" label="Birth Time (Optional)">
              <input
                id="field-birthTime"
                type="time"
                value={birthTime}
                onChange={(e) => onChangeBirthTime(e.target.value)}
                className={inputBaseClass}
              />
            </FormField>
            <FormField
              id="field-birthPlace"
              label="Birth Place"
              required
              error={errors.birthPlace}
            >
              <input
                id="field-birthPlace"
                type="text"
                value={birthPlace}
                onChange={(e) => onChangeBirthPlace(e.target.value)}
                placeholder="City, State"
                className={inputBaseClass}
              />
            </FormField>
          </div>
        </div>
      )}
    </div>
  );
}
