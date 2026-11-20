"use client";

import React from "react";
import Link from "next/link";
import { DESTINATIONS } from "@/data/tirthData";
import { ArrowRight, Sparkles, MapPin, Droplets, Clock } from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  DiyaIcon,
} from "@/components/icons/VedicIcons";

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
    <section className="py-7 sm:py-8 bg-gradient-to-b from-[#F5ECE0] via-[#FDFBF7] to-[#FAF6EE] relative border-b border-[#D4AF37]/30">
      {/* Subtle Background Watermark */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Compact Spacing */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-7 space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-[#7A1B1B] text-[11px] font-bold uppercase tracking-wider border border-[#D4AF37]">
            <Sparkles className="w-3.5 h-3.5 text-[#E65100]" />
            Sacred Pilgrimage Dham • पवित्र तीर्थ द्वार
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#261612]">
            Shop Prasad by <span className="gold-foil-text font-black">Sacred Tirth</span>
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Select your revered destination to receive consecrated temple prasad blessed at the deity’s lotus feet.
          </p>
        </div>

        {/* 4 Royal Destination Cards - Compact Height */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {DESTINATIONS.map((dest) => {
            const isSelected = activeFilter === dest.id;
            const aartiSchedule = TEMPLE_AARTI_SCHEDULES[dest.id] || "Conducted Daily by Temple Priests";

            return (
              <div
                key={dest.id}
                id={`tirth-${dest.id}`}
                className={`group relative rounded-xl overflow-hidden bg-white border transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between ${
                  isSelected
                    ? "border-[#E65100] ring-2 ring-orange-500/20"
                    : "border-[#D4AF37]/40 hover:border-[#D4AF37]"
                }`}
              >
                {/* Destination Hero Image - Compact Height */}
                <div className="relative h-40 sm:h-44 overflow-hidden bg-stone-900">
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5">
                    <span className="font-devanagari text-[10px] font-bold text-amber-200 bg-black/60 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-amber-300/40">
                      {dest.mantra}
                    </span>
                  </div>

                  <div className="absolute top-2.5 right-2.5">
                    <span className="text-[10px] font-bold text-amber-100 bg-[#7A1B1B]/90 backdrop-blur-xs px-2 py-0.5 rounded-full border border-[#D4AF37]/50">
                      {dest.pilgrimCountYearly} Pilgrims/yr
                    </span>
                  </div>

                  {/* Bottom Image Title */}
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="text-white font-serif text-lg sm:text-xl font-bold tracking-tight drop-shadow-sm leading-tight">
                      {dest.name}
                    </p>
                    <p className="font-devanagari text-amber-200 text-xs font-semibold drop-shadow-xs">
                      {dest.hindiName}
                    </p>
                  </div>
                </div>

                {/* Card Body - Compact Padding & Single-Row Buttons */}
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    {/* Deity & Aarti Line */}
                    <div className="space-y-1 border-b border-amber-100/80 pb-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7A1B1B]">
                        <MapPin className="w-3.5 h-3.5 text-[#E65100] shrink-0" />
                        <span className="truncate">Deity: <strong className="text-stone-900 font-bold">{dest.mainDeity}</strong></span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-stone-500 font-medium">
                        <Clock className="w-3 h-3 text-[#D4AF37] shrink-0" />
                        <span className="truncate">{aartiSchedule}</span>
                      </div>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                      {dest.description}
                    </p>

                    {/* Features Badges - Compact Tag Row */}
                    <div className="pt-0.5 flex flex-wrap gap-1">
                      {dest.id === "kashi" && (
                        <>
                          <span className="text-[11px] bg-amber-50 text-amber-950 px-2 py-0.5 rounded border border-amber-200 font-medium inline-flex items-center gap-1">
                            <TrishulIcon className="w-3 h-3 text-[#7A1B1B]" /> Lal Peda
                          </span>
                          <span className="text-[11px] bg-teal-50 text-teal-950 px-2 py-0.5 rounded border border-teal-200 font-medium inline-flex items-center gap-1">
                            <Droplets className="w-3 h-3 text-teal-700" /> Ganga Jal & Bhasma
                          </span>
                        </>
                      )}
                      {dest.id === "ayodhya" && (
                        <>
                          <span className="text-[11px] bg-orange-50 text-orange-950 px-2 py-0.5 rounded border border-orange-200 font-medium inline-flex items-center gap-1">
                            <BowArrowIcon className="w-3 h-3 text-[#E65100]" /> Besan Laddoo
                          </span>
                          <span className="text-[11px] bg-amber-50 text-amber-950 px-2 py-0.5 rounded border border-amber-200 font-medium inline-flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-600" /> Sarayu Jal
                          </span>
                        </>
                      )}
                      {dest.id === "vrindavan" && (
                        <>
                          <span className="text-[11px] bg-emerald-50 text-emerald-950 px-2 py-0.5 rounded border border-emerald-200 font-medium inline-flex items-center gap-1">
                            <PeacockFeatherIcon className="w-3 h-3 text-emerald-700" /> Mathura Peda
                          </span>
                          <span className="text-[11px] bg-amber-50 text-amber-950 px-2 py-0.5 rounded border border-amber-200 font-medium inline-flex items-center gap-1">
                            <DiyaIcon className="w-3 h-3 text-amber-600" /> Brajraj Sandalwood
                          </span>
                        </>
                      )}
                      {dest.id === "haridwar" && (
                        <>
                          <span className="text-[11px] bg-teal-50 text-teal-950 px-2 py-0.5 rounded border border-teal-200 font-medium inline-flex items-center gap-1">
                            <Droplets className="w-3 h-3 text-teal-700" /> Brahma Kund Jal
                          </span>
                          <span className="text-[11px] bg-amber-50 text-amber-950 px-2 py-0.5 rounded border border-amber-200 font-medium inline-flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-600" /> Raksha Sutra
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Dual Action: Strictly Single-Row Buttons (No 2-Row Breaking) */}
                  <div className="pt-2 border-t border-amber-100 flex items-center gap-1.5 flex-nowrap">
                    <Link
                      href={`/tirthas#dham-${dest.id}`}
                      className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#7A1B1B] hover:bg-[#8F2222] text-amber-100 flex items-center justify-center gap-1 transition shadow-xs whitespace-nowrap text-center cursor-pointer"
                    >
                      <span className="whitespace-nowrap">Explore Dham</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0" />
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
                      className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold border border-[#D4AF37]/70 text-[#7A1B1B] hover:bg-amber-50 flex items-center justify-center transition whitespace-nowrap cursor-pointer shrink-0"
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
