"use client";

import React from "react";
import { DESTINATIONS } from "@/data/tirthData";
import { ArrowRight, Sparkles, MapPin, Droplets, CheckCircle2 } from "lucide-react";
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

export default function TirthDestinationCards({
  onSelectDestination,
  activeFilter,
}: TirthDestinationCardsProps) {
  return (
    <section className="pt-6 sm:pt-8 pb-8 sm:pb-10 bg-[#FDFBF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/50">
            <Sparkles className="w-3.5 h-3.5 text-[#E65100]" />
            Sacred Pilgrimage Dham • पवित्र तीर्थ
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#261612]">
            Shop Prasad by Sacred Tirth
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Select your revered destination to receive consecrated temple prasad blessed at the deity’s lotus feet.
          </p>
        </div>

        {/* 3 Destination Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {DESTINATIONS.map((dest) => {
            const isSelected = activeFilter === dest.id;
            return (
              <div
                key={dest.id}
                id={`tirth-${dest.id}`}
                className={`group relative rounded-3xl overflow-hidden bg-white border-2 transition-all duration-300 shadow-md hover:shadow-2xl flex flex-col justify-between ${
                  isSelected
                    ? "border-[#E65100] ring-4 ring-orange-500/10 scale-[1.02]"
                    : "border-stone-200/90 hover:border-[#D4AF37]"
                }`}
              >
                {/* Destination Hero Image with Gradient */}
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Top Badge: Sanskrit Mantra */}
                  <div className="absolute top-4 left-4">
                    <span className="font-devanagari text-xs font-bold text-amber-200 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-amber-300/30">
                      {dest.mantra}
                    </span>
                  </div>

                  {/* Pilgrim metric */}
                  <div className="absolute top-4 right-4">
                    <span className="text-[11px] font-semibold text-white bg-amber-600/90 px-2.5 py-0.5 rounded-full shadow">
                      {dest.pilgrimCountYearly} Pilgrims/yr
                    </span>
                  </div>

                  {/* Bottom Image Title */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-serif text-2xl font-bold tracking-tight">
                      {dest.name}
                    </p>
                    <p className="font-devanagari text-amber-200 text-sm font-semibold">
                      {dest.hindiName}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#7A1B1B]">
                      <MapPin className="w-3.5 h-3.5 text-[#E65100]" />
                      <span>Main Deity: <strong>{dest.mainDeity}</strong></span>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed">
                      {dest.description}
                    </p>

                    {/* Features Chips */}
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {dest.id === "kashi" && (
                        <>
                          <span className="text-[11px] bg-amber-50 text-amber-900 px-2.5 py-1 rounded-md border border-amber-200 font-medium inline-flex items-center gap-1.5">
                            <TrishulIcon className="w-3 h-3 text-[#7A1B1B]" /> Banarasi Lal Peda
                          </span>
                          <span className="text-[11px] bg-amber-50 text-amber-900 px-2.5 py-1 rounded-md border border-amber-200 font-medium inline-flex items-center gap-1.5">
                            <Droplets className="w-3 h-3 text-teal-600" /> Ganga Jal & Bhasma
                          </span>
                        </>
                      )}
                      {dest.id === "ayodhya" && (
                        <>
                          <span className="text-[11px] bg-amber-50 text-amber-900 px-2.5 py-1 rounded-md border border-amber-200 font-medium inline-flex items-center gap-1.5">
                            <BowArrowIcon className="w-3 h-3 text-[#E65100]" /> Pure Ghee Besan Laddoo
                          </span>
                          <span className="text-[11px] bg-amber-50 text-amber-900 px-2.5 py-1 rounded-md border border-amber-200 font-medium inline-flex items-center gap-1.5">
                            <Droplets className="w-3 h-3 text-teal-600" /> Tulsi Mala & Sarayu Jal
                          </span>
                        </>
                      )}
                      {dest.id === "vrindavan" && (
                        <>
                          <span className="text-[11px] bg-amber-50 text-amber-900 px-2.5 py-1 rounded-md border border-amber-200 font-medium inline-flex items-center gap-1.5">
                            <PeacockFeatherIcon className="w-3 h-3 text-emerald-700" /> Mathura Peda & Misri
                          </span>
                          <span className="text-[11px] bg-amber-50 text-amber-900 px-2.5 py-1 rounded-md border border-amber-200 font-medium inline-flex items-center gap-1.5">
                            <DiyaIcon className="w-3 h-3 text-amber-600" /> Radha Chandan & Brajraj
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="pt-4 border-t border-stone-100">
                    <button
                      onClick={() => {
                        if (onSelectDestination) {
                          onSelectDestination(dest.id);
                        }
                        const elem = document.getElementById("prasad-store");
                        if (elem) elem.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#F8F2E4] hover:bg-[#E65100] text-[#7A1B1B] hover:text-white font-bold text-xs py-3 px-4 rounded-xl transition-all duration-200 group-hover:bg-[#E65100] group-hover:text-white"
                    >
                      <span>Explore {dest.name} Prasad</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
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
