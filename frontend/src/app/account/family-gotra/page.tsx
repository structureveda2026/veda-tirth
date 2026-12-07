"use client";

import React, { useState } from "react";
import { useAccount, FamilyMember } from "@/context/AccountContext";
import { toast } from "sonner";
import {
  Users,
  Flame,
  Sparkles,
  ShieldCheck,
  Plus,
  Trash2,
  Save,
  BookOpen,
  Info,
  Check,
  ChevronDown,
  UserPlus,
} from "lucide-react";
import { DiyaIcon, KalashIcon, OmIcon } from "@/components/icons/VedicIcons";

const VEDIC_GOTRAS = [
  { name: "Kashyap", hindi: "कश्यप" },
  { name: "Bhardwaj", hindi: "भारद्वाज" },
  { name: "Vashishta", hindi: "वशिष्ठ" },
  { name: "Shandilya", hindi: "शांडिल्य" },
  { name: "Garg", hindi: "गर्ग" },
  { name: "Gautam", hindi: "गौतम" },
  { name: "Parashar", hindi: "पराशर" },
  { name: "Kaushik", hindi: "कौशिक" },
  { name: "Custom Gotra", hindi: "अन्य गोत्र (Custom Gotra)" },
  { name: "Unknown / Kashyapa", hindi: "गोत्र ज्ञात नहीं (कश्यप गोत्र मान्य)" },
];

const VEDIC_NAKSHATRAS = [
  "Ashwini (अश्विनी)",
  "Bharani (भरणी)",
  "Krittika (कृत्तिका)",
  "Rohini (रोहिणी)",
  "Mrigashirsha (मृगशीर्षा)",
  "Ardra (आर्द्रा)",
  "Punarvasu (पुनर्वसु)",
  "Pushya (पुष्य)",
  "Ashlesha (आश्लेषा)",
  "Magha (मघा)",
  "Purva Phalguni (पूर्वाफाल्गुनी)",
  "Uttara Phalguni (उत्तराफाल्गुनी)",
  "Hasta (हस्त)",
  "Chitra (चित्रा)",
  "Swati (स्वाती)",
  "Vishakha (विशाखा)",
  "Anuradha (अनुराधा)",
  "Jyeshtha (ज्येष्ठा)",
  "Mula (मूल)",
  "Purva Ashadha (पूर्वाषाढ़ा)",
  "Uttara Ashadha (उत्तराषाढ़ा)",
  "Shravana (श्रवण)",
  "Dhanishta (धनिष्ठा)",
  "Shatabhisha (शतभिषा)",
  "Purva Bhadrapada (पूर्वाभाद्रपद)",
  "Uttara Bhadrapada (उत्तराभाद्रपद)",
  "Revati (रेवती)",
];

const VEDIC_RASHIS = [
  "Mesha (मेष - Aries)",
  "Vrishabha (वृषभ - Taurus)",
  "Mithuna (मिथुन - Gemini)",
  "Karka (कर्क - Cancer)",
  "Simha (सिंह - Leo)",
  "Kanya (कन्या - Virgo)",
  "Tula (तुला - Libra)",
  "Vrishchika (वृश्चिक - Scorpio)",
  "Dhanu (धनु - Sagittarius)",
  "Makara (मकर - Capricorn)",
  "Kumbha (कुंभ - Aquarius)",
  "Meena (मीन - Pisces)",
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
  const { devotee, updateProfile, familyMembers, addFamilyMember, deleteFamilyMember } = useAccount();

  // Local form state for profile lineage
  const [primaryGotra, setPrimaryGotra] = useState(devotee?.primaryGotra || "Kashyap");
  const [customGotra, setCustomGotra] = useState(devotee?.customGotra || "");
  const [kuldevi, setKuldevi] = useState(devotee?.kuldevi || "Maa Durga");
  const [kuldevta, setKuldevta] = useState(devotee?.kuldevta || "Mahadev");
  const [nakshatra, setNakshatra] = useState(devotee?.nakshatra || "Rohini");
  const [rashi, setRashi] = useState(devotee?.rashi || "Vrishabha (Taurus)");

  // Local form state for adding member
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberRel, setNewMemberRel] = useState<FamilyMember["relationship"]>("Son");
  const [newMemberNakshatra, setNewMemberNakshatra] = useState("");
  const [newMemberRashi, setNewMemberRashi] = useState("");
  const [isAddingMemberOpen, setIsAddingMemberOpen] = useState(false);

  // Save profile Gotra & lineage
  const handleSaveLineage = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      primaryGotra,
      customGotra: primaryGotra === "Custom Gotra" ? customGotra : "",
      kuldevi,
      kuldevta,
      nakshatra,
      rashi,
    });
    toast.success("Vedic Gotra & Astrological Lineage updated successfully!");
  };

  // Add new family member
  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim()) {
      toast.error("Please enter family member's name");
      return;
    }

    addFamilyMember({
      name: newMemberName.trim(),
      relationship: newMemberRel,
      nakshatra: newMemberNakshatra || undefined,
      rashi: newMemberRashi || undefined,
    });

    setNewMemberName("");
    setNewMemberNakshatra("");
    setNewMemberRashi("");
    setIsAddingMemberOpen(false);
    toast.success(`${newMemberName.trim()} added to annual family Sankalp roster!`);
  };

  const handleDeleteMember = (id: string, name: string) => {
    deleteFamilyMember(id);
    toast.info(`${name} removed from family list`);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Card with Shastric Quote */}
      <div className="rounded-2xl bg-white border border-[#D9A441]/40 shadow-sm p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#C62828] to-[#B33925] text-amber-200 flex items-center justify-center shrink-0 shadow">
            <Flame className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold font-sans text-[#111111]">
              Vedic Gotra, Kuldevi & Lineage Registry • कुल गोत्र व वंश
            </h2>
            <p className="text-[13px] text-stone-600 mt-0.5">
              Accurate Gotra and Nakshatra chanting ensures the divine vibrations of temple pujas and sankalps directly reach you and your ancestors.
            </p>
          </div>
        </div>

        {/* Shastric Callout */}
        <div className="mt-4 p-3.5 rounded-xl bg-[#FAF5EB] to-[#FFFFFF] border border-amber-300/80 text-[13px] text-amber-950 flex items-start gap-3">
          <span className="text-xl shrink-0 mt-0.5">📜</span>
          <div className="space-y-1">
            <p className="font-sans font-bold text-[#C62828]">
              ॥ अज्ञाते काश्यपो गोत्रः — Dharmashastra Canon ॥
            </p>
            <p className="text-stone-700 leading-relaxed text-[13px]">
              According to Parashara Smriti and canonical Dharmashastras, devotees unaware of their biological Vedic Gotra are reverently consecrated under <strong>Sage Kashyapa Gotra (कश्यप गोत्र)</strong>, universal father and progenitor of humanity.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Lineage Configuration Form */}
      <div className="rounded-2xl bg-white border border-[#D9A441]/40 shadow-sm p-4 sm:p-5">
        <h3 className="text-[13px] font-bold uppercase tracking-wider text-stone-700 mb-4 pb-2 border-b border-stone-200">
          Devotee Lineage & Astrological Attributes (गोत्र एवं नक्षत्र)
        </h3>

        <form onSubmit={handleSaveLineage} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Primary Gotra */}
            <div>
              <label
                htmlFor="primary-gotra"
                className="block text-[13px] font-bold text-stone-700 mb-1"
              >
                Primary Gotra (मूल गोत्र) *
              </label>
              <select
                id="primary-gotra"
                value={primaryGotra}
                onChange={(e) => setPrimaryGotra(e.target.value)}
                className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] text-[#111111] focus:border-[#B33925] focus:ring-1 focus:ring-[#B33925] outline-none"
              >
                {VEDIC_GOTRAS.map((g) => (
                  <option key={g.name} value={g.name}>
                    {g.name} ({g.hindi})
                  </option>
                ))}
              </select>
            </div>

            {/* Custom Gotra input if chosen */}
            {primaryGotra === "Custom Gotra" && (
              <div>
                <label
                  htmlFor="custom-gotra"
                  className="block text-[13px] font-bold text-stone-700 mb-1"
                >
                  Enter Custom Gotra Name (अपना गोत्र लिखें) *
                </label>
                <input
                  id="custom-gotra"
                  type="text"
                  value={customGotra}
                  onChange={(e) => setCustomGotra(e.target.value)}
                  placeholder="e.g. Mudgala, Atri, Upamanyu"
                  className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] text-[#111111] focus:border-[#B33925] outline-none"
                  required
                />
              </div>
            )}

            {/* Kuldevi */}
            <div>
              <label
                htmlFor="devotee-kuldevi"
                className="block text-[13px] font-bold text-stone-700 mb-1"
              >
                Kuldevi / Patron Goddess (कुलदेवी)
              </label>
              <input
                id="devotee-kuldevi"
                type="text"
                value={kuldevi}
                onChange={(e) => setKuldevi(e.target.value)}
                placeholder="e.g. Maa Durga Bhavani, Maa Kamakhya, Maa Sharda"
                className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] text-[#111111] focus:border-[#B33925] outline-none"
              />
            </div>

            {/* Kuldevta */}
            <div>
              <label
                htmlFor="devotee-kuldevta"
                className="block text-[13px] font-bold text-stone-700 mb-1"
              >
                Kuldevta / Family Deity (कुलदेवता)
              </label>
              <input
                id="devotee-kuldevta"
                type="text"
                value={kuldevta}
                onChange={(e) => setKuldevta(e.target.value)}
                placeholder="e.g. Devadhidev Mahadev, Prabhu Shri Ram, Hanuman Ji"
                className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] text-[#111111] focus:border-[#B33925] outline-none"
              />
            </div>

            {/* Janma Nakshatra */}
            <div>
              <label
                htmlFor="devotee-nakshatra"
                className="block text-[13px] font-bold text-stone-700 mb-1"
              >
                Janma Nakshatra (जन्म नक्षत्र)
              </label>
              <select
                id="devotee-nakshatra"
                value={nakshatra}
                onChange={(e) => setNakshatra(e.target.value)}
                className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] text-[#111111] focus:border-[#B33925] outline-none"
              >
                <option value="">Select Nakshatra (Optional)</option>
                {VEDIC_NAKSHATRAS.map((nak) => (
                  <option key={nak} value={nak.split(" ")[0]}>
                    {nak}
                  </option>
                ))}
              </select>
            </div>

            {/* Janma Rashi */}
            <div>
              <label
                htmlFor="devotee-rashi"
                className="block text-[13px] font-bold text-stone-700 mb-1"
              >
                Janma Rashi (जन्म राशि)
              </label>
              <select
                id="devotee-rashi"
                value={rashi}
                onChange={(e) => setRashi(e.target.value)}
                className="w-full px-3 py-2 text-[13px] font-medium rounded-xl border border-stone-300 bg-[#FFFFFF] text-[#111111] focus:border-[#B33925] outline-none"
              >
                <option value="">Select Rashi (Optional)</option>
                {VEDIC_RASHIS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#C62828] to-[#942718] text-amber-100 text-[13px] font-bold shadow-sm hover:opacity-95 transition-all whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5 text-amber-300" />
              <span className="whitespace-nowrap">Save Gotra & Lineage (संरक्षित करें)</span>
            </button>
          </div>
        </form>
      </div>

      {/* 3. Family Members Sankalp Roster */}
      <div className="rounded-2xl bg-white border border-[#D9A441]/40 shadow-sm p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-stone-200">
          <div>
            <h3 className="text-[13px] sm:text-sm font-bold uppercase tracking-wider text-[#111111]">
              Annual Family Sankalp Roster • परिवारजन सूची ({familyMembers.length})
            </h3>
            <p className="text-[13px] text-stone-500 mt-0.5">
              These family members are audibly recited by Mandir Acharyas during holy Vedic Pujas and rituals.
            </p>
          </div>

          <button
            onClick={() => setIsAddingMemberOpen(!isAddingMemberOpen)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-[#C62828] text-[13px] font-bold border border-[#D9A441]/50 transition-all whitespace-nowrap shadow-sm"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span className="whitespace-nowrap">
              {isAddingMemberOpen ? "Close Form" : "Add Family Member (सदस्य जोड़ें)"}
            </span>
          </button>
        </div>

        {/* Zero-Modal Inline Collapsible Add Member Form */}
        {isAddingMemberOpen && (
          <form
            onSubmit={handleAddMember}
            className="mt-4 p-4 rounded-xl bg-[#FFFFFF] border border-amber-300/80 shadow-inner space-y-3"
          >
            <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#C62828]">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Enroll New Family Member in Sankalp Roster</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-[13px] font-bold text-stone-700 mb-1">
                  Full Name (पूरा नाम) *
                </label>
                <input
                  type="text"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  placeholder="e.g. Sharda Sharma"
                  className="w-full px-3 py-2 text-[13px] font-medium rounded-lg border border-stone-300 bg-white text-[#111111] outline-none focus:border-[#B33925]"
                  autoFocus
                  required
                />
              </div>

              <div>
                <label className="block text-[13px] font-bold text-stone-700 mb-1">
                  Relationship (सम्बन्ध) *
                </label>
                <select
                  value={newMemberRel}
                  onChange={(e) => setNewMemberRel(e.target.value as FamilyMember["relationship"])}
                  className="w-full px-3 py-2 text-[13px] font-medium rounded-lg border border-stone-300 bg-white text-[#111111] outline-none focus:border-[#B33925]"
                >
                  {RELATIONSHIPS.map((rel) => (
                    <option key={rel} value={rel}>
                      {rel}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-stone-700 mb-1">
                  Nakshatra (नक्षत्र)
                </label>
                <select
                  value={newMemberNakshatra}
                  onChange={(e) => setNewMemberNakshatra(e.target.value)}
                  className="w-full px-3 py-2 text-[13px] font-medium rounded-lg border border-stone-300 bg-white text-[#111111] outline-none focus:border-[#B33925]"
                >
                  <option value="">Optional</option>
                  {VEDIC_NAKSHATRAS.map((nak) => (
                    <option key={nak} value={nak.split(" ")[0]}>
                      {nak}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-stone-700 mb-1">
                  Rashi (राशि)
                </label>
                <select
                  value={newMemberRashi}
                  onChange={(e) => setNewMemberRashi(e.target.value)}
                  className="w-full px-3 py-2 text-[13px] font-medium rounded-lg border border-stone-300 bg-white text-[#111111] outline-none focus:border-[#B33925]"
                >
                  <option value="">Optional</option>
                  {VEDIC_RASHIS.map((r) => (
                    <option key={r} value={r.split(" ")[0]}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingMemberOpen(false)}
                className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-stone-700 text-[13px] font-semibold whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#C62828] to-[#942718] text-amber-100 text-[13px] font-bold shadow whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span className="whitespace-nowrap">Add Member to List</span>
              </button>
            </div>
          </form>
        )}

        {/* Members Table / List */}
        <div className="mt-4 divide-y divide-stone-100">
          {familyMembers.map((member) => (
            <div
              key={member.id}
              className="py-3 flex items-center justify-between gap-3 flex-wrap"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[8px] bg-amber-100 text-[#C62828] font-bold flex items-center justify-center text-[13px] font-sans shrink-0">
                  {member.name.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-[13px] sm:text-sm font-bold text-[#111111]">
                      {member.name}
                    </h4>
                    <span className="px-2 py-0.5 rounded-[8px] text-[13px] font-semibold bg-stone-100 text-stone-700 border border-stone-200 whitespace-nowrap">
                      {member.relationship}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[13px] text-stone-500 mt-0.5">
                    {member.nakshatra && (
                      <span className="whitespace-nowrap">
                        Nakshatra: <strong>{member.nakshatra}</strong>
                      </span>
                    )}
                    {member.nakshatra && member.rashi && <span>•</span>}
                    {member.rashi && (
                      <span className="whitespace-nowrap">
                        Rashi: <strong>{member.rashi}</strong>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div>
                <button
                  type="button"
                  onClick={() => handleDeleteMember(member.id, member.name)}
                  className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title={`Remove ${member.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {familyMembers.length === 0 && (
            <div className="py-8 text-center text-[13px] text-stone-500">
              No family members registered yet. Click &quot;Add Family Member&quot; to enroll your family in the annual Sankalp roster.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
