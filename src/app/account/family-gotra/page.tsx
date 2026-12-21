"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Gift,
  MapPin,
  Pencil,
  Plus,
  Save,
  Trash2,
  Truck,
  User,
  Users,
} from "lucide-react";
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

  const [fullName, setFullName] = useState(devotee?.fullName || "");
  const [email, setEmail] = useState(devotee?.email || "");
  const [phone, setPhone] = useState(devotee?.phone || "");
  const [primaryGotra, setPrimaryGotra] = useState(devotee?.primaryGotra || "Kashyap");

  const [name, setName] = useState("");
  const [relationship, setRelationship] = useState<FamilyMember["relationship"]>("Spouse");
  const [rashi, setRashi] = useState("");
  const [nakshatra, setNakshatra] = useState("");

  useEffect(() => {
    if (devotee) {
      setFullName(devotee.fullName || "");
      setEmail(devotee.email || "");
      setPhone(devotee.phone || "");
      setPrimaryGotra(devotee.primaryGotra || "Kashyap");
    }
  }, [devotee]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      toast.error("Please enter your full name.");
      return;
    }
    updateProfile({
      fullName: fullName.trim(),
      email: email.trim() || undefined,
      phone: phone.trim(),
      primaryGotra,
    });
    toast.success("Profile details & primary Gotra updated!");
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
      {/* Profile Details Card matching reference */}
      <section className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-7 shadow-[0_6px_20px_rgba(126,15,21,0.06)] space-y-6">
        <div>
          <h1 className="font-veda-serif text-2xl md:text-3xl font-bold text-[#7E0F15]">
            Profile Details
          </h1>
          <p className="text-sm text-[#6B5A4A]">
            Keep your information and primary family Gotra up to date.
          </p>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-b from-[#FCECD2] to-[#F3D299] border-2 border-[#D9A441] flex items-center justify-center text-[#7E0F15] shrink-0 shadow-sm">
              <User className="w-11 h-11" strokeWidth={1.6} aria-hidden="true" />
              <span className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#7E0F15] text-white flex items-center justify-center border-2 border-[#FFFDF8]">
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField id="prof-name" label="Full Name" required>
                <input
                  id="prof-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputBaseClass}
                />
              </FormField>
              <FormField id="prof-email" label="Email Address">
                <input
                  id="prof-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="devotee@example.com"
                  className={inputBaseClass}
                />
              </FormField>
              <FormField id="prof-phone" label="Mobile Number">
                <input
                  id="prof-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputBaseClass}
                />
              </FormField>
              <FormField id="primary-gotra" label="Primary Family Gotra">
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
            </div>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto min-w-[220px] min-h-[46px] px-7 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold shadow-[0_6px_16px_rgba(126,15,21,0.22)] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Update Profile</span>
          </button>
        </form>

        {/* Account Benefits */}
        <div className="pt-5 border-t border-[#EFE0C4]">
          <h2 className="font-veda-serif text-base font-bold text-[#7E0F15] mb-3">
            Account Benefits
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: "/account/orders", icon: Truck, label: "Track Your Orders" },
              { href: "/account/addresses", icon: MapPin, label: "Manage Addresses" },
              { href: "/all-pujas", icon: Gift, label: "Book Sacred Seva" },
            ].map(({ href, icon: Icon, label }) => (
              <Link
                key={href}
                href={href}
                className="rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-3.5 flex items-center gap-3 hover:border-[#D9A441] transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#B84A14] shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold text-[#2A1A12]">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Add Family Member */}
      <form
        onSubmit={handleAddMember}
        className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 space-y-4 shadow-[0_6px_20px_rgba(126,15,21,0.06)]"
      >
        <div>
          <h2 className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15]">
            Family Sankalp Members
          </h2>
          <p className="text-xs text-[#6B5A4A]">
            Save family members once for quick inclusion in Puja Sankalps.
          </p>
        </div>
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
          className="min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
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
              className="rounded-xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-4 flex items-center justify-between gap-3"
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
