"use client";

import React from "react";
import Link from "next/link";
import { useTirthDestinations } from "@/hooks/useTirthDestinations";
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
  const { destinations } = useTirthDestinations();

  return (
    <section className="py-7 sm:py-8 bg-[#FFF8DB] via-[#FFFFFF] to-[#FFF8DB] relative border-b border-[#D9A441]/30">
      {/* Subtle Background Watermark */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#D9A441_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Compact Spacing */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-7 space-y-1.5">
          <h2 className="font-sans text-xl sm:text-2xl lg:text-3xl font-bold text-[#111111]">
            Shop Prasad by Temple
          </h2>
          <p className="text-[#555555] text-[14px] sm:text-sm max-w-lg mx-auto leading-relaxed">
            Select your revered destination to receive consecrated temple prasad blessed at the deity’s lotus feet.
          </p>
        </div>

        {/* 4 Royal Destination Cards - Compact Height */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {destinations.map((dest) => {
            const isSelected = activeFilter === dest.id;
            const aartiSchedule = TEMPLE_AARTI_SCHEDULES[dest.id] || "Conducted Daily by Temple Priests";

            const { destinations } = useTirthDestinations();

  return (
              <div
                key={dest.id}
                id={`tirth-${dest.id}`}
                className={`group relative rounded-xl overflow-hidden bg-white border transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between ${
                  isSelected
                    ? "border-[#111111] ring-2 ring-[#FFD21F]"
                    : "border-[#D9A441]/40 hover:border-[#D9A441]"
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

                  {/* Bottom Image Title */}
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="text-white font-sans text-lg sm:text-xl font-bold tracking-tight drop-shadow-sm leading-tight">
                      {dest.name}
                    </p>
                    <p className="font-devanagari text-[#111111] text-[14px] font-semibold drop-shadow-xs">
                      {dest.hindiName}
                    </p>
                  </div>
                </div>

                {/* Card Body - Clean & Concise */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#C62828]">
                      <MapPin className="w-3.5 h-3.5 text-[#C62828] shrink-0" />
                      <span className="truncate">{dest.mainDeity}</span>
                    </div>

                    <p className="text-[14px] text-[#555555] leading-relaxed line-clamp-2">
                      {dest.description}
                    </p>
                  </div>

                  {/* Dual Action: Strictly Single-Row Buttons (No 2-Row Breaking) */}
                  <div className="pt-2 border-t border-[#EAEAEA] flex items-center gap-1.5 flex-nowrap">
                    <Link
                      href={`/tirthas#dham-${dest.id}`}
                      className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-[8px] text-[14px] font-semibold bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] flex items-center justify-center gap-1 transition whitespace-nowrap text-center cursor-pointer"
                    >
                      <span className="whitespace-nowrap">Explore Dham</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#111111] shrink-0" />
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
                      className="min-h-[38px] px-3 py-1.5 rounded-lg text-[14px] font-bold border border-[#D9A441]/70 text-[#C62828] hover:bg-[#FFF8DB] flex items-center justify-center transition whitespace-nowrap cursor-pointer shrink-0"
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
