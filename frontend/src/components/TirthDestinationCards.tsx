"use client";

import React from "react";
import Link from "next/link";
import { DESTINATIONS } from "@/data/tirthData";
import { ArrowRight, Sparkles, MapPin, Droplets, Clock, Flame, ShieldCheck } from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  DiyaIcon,
  KalashIcon,
} from "@/components/icons/VedicIcons";
import { Button } from "@/components/ui/button";

interface TirthDestinationCardsProps {
  onSelectDestination?: (id: string) => void;
  activeFilter?: string;
}

const TEMPLE_AARTI_SCHEDULES: Record<string, string> = {
  kashi: "Mangala Aarti 04:00 AM • Shayan Aarti 10:30 PM",
  ayodhya: "Shringar Aarti 06:30 AM • Sandhya Aarti 07:30 PM",
  vrindavan: "Rajbhog Aarti 11:30 AM • Shayan Darshan 08:30 PM",
  haridwar: "Maha Ganga Aarti 06:30 PM • Snan Darshan 05:00 AM",
};

export default function TirthDestinationCards({
  onSelectDestination,
  activeFilter,
}: TirthDestinationCardsProps) {
  return (
    <section className="py-8 sm:py-10 bg-gradient-to-b from-[#F5ECE0] via-[#FDFBF7] to-[#FAF6EE] relative border-b border-[#D4AF37]/30">
      {/* Subtle Background Watermark */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#E65100]" />
            Sacred Pilgrimage Dham • पवित्र तीर्थ द्वार
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#261612]">
            Shop Prasad by <span className="gold-foil-text font-black">Sacred Tirth</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Select your revered destination to receive consecrated temple prasad blessed at the deity’s lotus feet with authentic temple trust authorization.
          </p>
        </div>

        {/* 4 Royal Destination Gateways */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6">
          {DESTINATIONS.map((dest) => {
            const isSelected = activeFilter === dest.id;
            const aartiSchedule = TEMPLE_AARTI_SCHEDULES[dest.id] || "Conducted Daily by Temple Priests";

            return (
              <div
                key={dest.id}
                id={`tirth-${dest.id}`}
                className={`group relative rounded-3xl overflow-hidden bg-white border-2 transition-all duration-300 shadow-lg hover:shadow-2xl flex flex-col justify-between ${
                  isSelected
                    ? "border-[#E65100] ring-4 ring-orange-500/15 scale-[1.02]"
                    : "border-[#D4AF37]/50 hover:border-[#D4AF37]"
                }`}
              >
                {/* Destination Hero Image with Arch Frame */}
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                  {/* Top Badge: Sanskrit Mantra */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="font-devanagari text-xs font-bold text-amber-200 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-amber-300/40 shadow-sm">
                      {dest.mantra}
                    </span>
                  </div>

                  {/* Pilgrim Metric Gold Tag */}
                  <div className="absolute top-3.5 right-3.5">
                    <span className="text-[11px] font-bold text-amber-100 bg-[#7A1B1B]/90 backdrop-blur-sm px-2.5 py-1 rounded-full border border-[#D4AF37]/50 shadow">
                      {dest.pilgrimCountYearly} Pilgrims/yr
                    </span>
                  </div>

                  {/* Bottom Image Title */}
                  <div className="absolute bottom-3.5 left-4 right-4">
                    <p className="text-white font-serif text-2xl font-bold tracking-tight drop-shadow-md">
                      {dest.name}
                    </p>
                    <p className="font-devanagari text-amber-200 text-sm font-bold drop-shadow-sm">
                      {dest.hindiName}
                    </p>
                  </div>
                </div>

                {/* Card Body with Golden Filigree Trim */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    {/* Deity & Aarti Line */}
                    <div className="space-y-1.5 border-b border-amber-100 pb-2.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#7A1B1B]">
                        <MapPin className="w-3.5 h-3.5 text-[#E65100]" />
                        <span>Principal Deity: <strong className="text-stone-900">{dest.mainDeity}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500">
                        <Clock className="w-3 h-3 text-[#D4AF37]" />
                        <span className="truncate">{aartiSchedule}</span>
                      </div>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                      {dest.description}
                    </p>

                    {/* Features Badges */}
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {dest.id === "kashi" && (
                        <>
                          <span className="text-[11px] bg-amber-50 text-amber-950 px-2.5 py-1 rounded-lg border border-amber-200 font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <TrishulIcon className="w-3.5 h-3.5 text-[#7A1B1B]" /> Banarasi Lal Peda
                          </span>
                          <span className="text-[11px] bg-teal-50 text-teal-950 px-2.5 py-1 rounded-lg border border-teal-200 font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <Droplets className="w-3.5 h-3.5 text-teal-700" /> Ganga Jal & Bhasma
                          </span>
                        </>
                      )}
                      {dest.id === "ayodhya" && (
                        <>
                          <span className="text-[11px] bg-orange-50 text-orange-950 px-2.5 py-1 rounded-lg border border-orange-200 font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <BowArrowIcon className="w-3.5 h-3.5 text-[#E65100]" /> Pure Ghee Besan Laddoo
                          </span>
                          <span className="text-[11px] bg-amber-50 text-amber-950 px-2.5 py-1 rounded-lg border border-amber-200 font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Tulsi Mala & Sarayu Jal
                          </span>
                        </>
                      )}
                      {dest.id === "vrindavan" && (
                        <>
                          <span className="text-[11px] bg-emerald-50 text-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-200 font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <PeacockFeatherIcon className="w-3.5 h-3.5 text-emerald-700" /> Mathura Peda & Misri
                          </span>
                          <span className="text-[11px] bg-amber-50 text-amber-950 px-2.5 py-1 rounded-lg border border-amber-200 font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <DiyaIcon className="w-3.5 h-3.5 text-amber-600" /> Radha Chandan & Brajraj
                          </span>
                        </>
                      )}
                      {dest.id === "haridwar" && (
                        <>
                          <span className="text-[11px] bg-teal-50 text-teal-950 px-2.5 py-1 rounded-lg border border-teal-200 font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <Droplets className="w-3.5 h-3.5 text-teal-700" /> Brahma Kund Gangajal
                          </span>
                          <span className="text-[11px] bg-amber-50 text-amber-950 px-2.5 py-1 rounded-lg border border-amber-200 font-semibold inline-flex items-center gap-1.5 shadow-2xs">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Mansa Devi Raksha Sutra
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Dual Action: Dedicated Dham Page & Consecrated Prasad */}
                  <div className="pt-3 border-t border-amber-200/60 flex items-center gap-2">
                    <Link
                      href={`/tirthas#dham-${dest.id}`}
                      className="flex-1 min-h-[44px] px-2.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#7A1B1B] hover:bg-[#8F2222] text-amber-100 flex items-center justify-center gap-1.5 transition shadow-sm group/btn text-center"
                    >
                      <span>Explore {dest.id === "kashi" ? "Kashi" : dest.id === "ayodhya" ? "Ayodhya" : dest.id === "vrindavan" ? "Vrindavan" : "Haridwar"} Dham</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-300 transition-transform shrink-0 group-hover/btn:translate-x-0.5" />
                    </Link>
                    <a
                      href="#prasad-store"
                      onClick={() => {
                        if (onSelectDestination) {
                          onSelectDestination(dest.id);
                        }
                        const elem = document.getElementById("prasad-store");
                        if (elem) elem.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-3 min-h-[44px] rounded-xl text-xs font-bold border border-[#D4AF37]/60 text-[#7A1B1B] hover:bg-amber-50 flex items-center justify-center transition whitespace-nowrap cursor-pointer"
                    >
                      Prasad
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
