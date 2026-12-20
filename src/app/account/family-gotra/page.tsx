"use client";

import React, { useState } from "react";
import { Plus, Save, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import { useAccount, FamilyMember } from "@/context/AccountContext";
import { EmptyState, FormField, VedaBadge, inputBaseClass } from "@/components/page";

const VEDIC_GOTRAS = [
  "Kashyap",
  "Bhardwaj",
  "Vashishta",
  "Shandilya",
  "Garg",
  "Gautam",
  "Parashar",
  "Kaushik",
  "Unknown / Kashyapa",
];

const RELATIONSHIPS: FamilyMember["relationship"][] = [
  "Self",
  "Spouse",
  "Father",
  "Mother",
  "Son",
  "Daughter",
  "Brother",
  "Sister",
  "Elder",
];

export default function FamilyGotraPage() {
  const {
    devotee,
    familyMembers,
    updateProfile,
    addFamilyMember,
    deleteFamilyMember,
  } = useAccount();

  const [primaryGotra, setPrimaryGotra] = useState(devotee?.primaryGotra || "Kashyap");
  const [name, setName] = useState("");
  const [relationship, setRelationship] = useState<FamilyMember["relationship"]>("Spouse");
  const [rashi, setRashi] = useState("");
  const [nakshatra, setNakshatra] = useState("");

  const handleSaveGotra = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ primaryGotra });
    toast.success("Primary family Gotra updated!");
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter family member's name.");
      return;
    }
    addFamilyMember({
      name: name.trim(),
      relationship,
      rashi: rashi.trim() || undefined,
      nakshatra: nakshatra.trim() || undefined,
    });
    toast.success(`${name.trim()} added to family Sankalp list!`);
    setName("");
    setRashi("");
    setNakshatra("");
  };

  const handleRemove = (member: FamilyMember) => {
    if (typeof window !== "undefined" && !window.confirm(`Remove ${member.name} from your family list?`)) {
      return;
    }
    deleteFamilyMember(member.id);
    toast.success("Family member removed");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-veda-serif text-2xl md:text-3xl font-bold text-[#7E0F15]">
          Family &amp; Gotra Registry
        </h1>
        <p className="text-sm text-[#6B5A4A]">
          Save your family Gotra and members once for quick Sankalp during puja bookings.
        </p>
      </div>

      {/* Primary Gotra Card */}
      <form
        onSubmit={handleSaveGotra}
        className="rounded-[16px] border border-[#E3D3B3] bg-white p-5 sm:p-6 space-y-4"
      >
        <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15]">Primary Family Gotra</h2>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
          <FormField id="primary-gotra" label="Select or Enter Gotra" className="flex-1">
            <select
              id="primary-gotra"
              value={primaryGotra}
              onChange={(e) => setPrimaryGotra(e.target.value)}
              className={inputBaseClass}
            >
              {VEDIC_GOTRAS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </FormField>
          <button
            type="submit"
            className="min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Save Gotra</span>
          </button>
        </div>
      </form>

      {/* Add Family Member */}
      <form
        onSubmit={handleAddMember}
        className="rounded-[16px] border border-[#E3D3B3] bg-white p-5 sm:p-6 space-y-4"
      >
        <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15]">Add Family Member</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <FormField id="fm-name" label="Full Name" required>
            <input
              id="fm-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sunita Devi"
              className={inputBaseClass}
            />
          </FormField>
          <FormField id="fm-rel" label="Relationship">
            <select
              id="fm-rel"
              value={relationship}
              onChange={(e) => setRelationship(e.target.value as FamilyMember["relationship"])}
              className={inputBaseClass}
            >
              {RELATIONSHIPS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </FormField>
          <FormField id="fm-rashi" label="Rashi (Optional)">
            <input
              id="fm-rashi"
              type="text"
              value={rashi}
              onChange={(e) => setRashi(e.target.value)}
              placeholder="e.g. Vrishabha"
              className={inputBaseClass}
            />
          </FormField>
          <FormField id="fm-nakshatra" label="Nakshatra (Optional)">
            <input
              id="fm-nakshatra"
              type="text"
              value={nakshatra}
              onChange={(e) => setNakshatra(e.target.value)}
              placeholder="e.g. Rohini"
              className={inputBaseClass}
            />
          </FormField>
        </div>

        <button
          type="submit"
          className="min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Member</span>
        </button>
      </form>

      {/* Family List */}
      {familyMembers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No Family Members Added"
          description="Add your spouse, parents, or children to include them quickly in Puja Sankalps."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {familyMembers.map((member) => (
            <div
              key={member.id}
              className="rounded-[12px] border border-[#E3D3B3] bg-white p-4 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-veda-serif text-base font-bold text-[#2A1A12] truncate">
                    {member.name}
                  </p>
                  <VedaBadge tone="gold">{member.relationship}</VedaBadge>
                </div>
                {(member.rashi || member.nakshatra) && (
                  <p className="text-xs text-[#6B5A4A] mt-0.5">
                    {[member.rashi, member.nakshatra].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleRemove(member)}
                aria-label={`Remove ${member.name}`}
                className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#991B1B] hover:bg-[#FEF2F2] shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
