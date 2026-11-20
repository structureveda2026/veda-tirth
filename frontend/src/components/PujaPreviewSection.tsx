"use client";

import React from "react";
import Link from "next/link";
import { ACTIVE_PUJAS } from "@/data/tirthData";
import {
  Flame,
  Clock,
  Video,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Package,
  Calendar,
  Sparkles,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  DiyaIcon,
} from "@/components/icons/VedicIcons";

export default function PujaPreviewSection() {
  return (
    <section className="py-7 sm:py-8 bg-gradient-to-b from-[#FDFBF7] via-[#FAF6EE] to-[#F5ECE0] relative border-t-2 border-[#D4AF37]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Compact Spacing */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-7 space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-[#7A1B1B] text-[11px] font-bold uppercase tracking-wider border border-[#D4AF37]">
            <Flame className="w-3.5 h-3.5 text-[#E65100]" />
            Live Vedic Puja & Sankalp • नित्य वैदिक पूजा सेवा
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#261612]">
            Book <span className="gold-foil-text font-black">Sacred Vedic Puja</span> with Gotra Sankalp
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Personalized ritual performed in your family Gotra with 1080p WhatsApp video proof and consecrated prasad delivered to your home.
          </p>
        </div>

        {/* 3 Main Highlighted Pujas - Compact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {ACTIVE_PUJAS.map((puja) => (
            <div
              key={puja.id}
              className="group relative bg-white rounded-2xl overflow-hidden border border-amber-200/90 hover:border-[#D4AF37] transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between"
            >
              {/* Puja Image - Compact Height */}
              <div className="relative h-40 sm:h-44 overflow-hidden bg-stone-900">
                <img
                  src={puja.image}
                  alt={puja.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute top-2.5 left-2.5">
                  <span className="text-[10px] font-bold bg-[#E65100] text-white px-2.5 py-0.5 rounded-full shadow-xs">
                    {puja.tag}
                  </span>
                </div>

                <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-xs text-amber-200 text-[11px] font-medium px-2 py-0.5 rounded-full border border-amber-300/30 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-300" /> {puja.duration}
                </div>

                <div className="absolute bottom-2.5 left-3 right-3 text-white z-10">
                  <p className="font-serif text-base sm:text-lg font-bold leading-snug drop-shadow-xs">
                    {puja.title}
                  </p>
                  <p className="font-devanagari text-[11px] text-amber-300 font-semibold drop-shadow-xs mt-0.5">
                    {puja.hindiTitle}
                  </p>
                </div>
              </div>

              {/* Puja Body - Compact Spacing */}
              <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7A1B1B] bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/60">
                    <span>Sanctum:</span>
                    <strong className="text-stone-900 truncate">{puja.temple}</strong>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                    {puja.description}
                  </p>

                  {/* Puja Inclusions List - Compact 2 Items */}
                  <div className="space-y-1 pt-1.5 border-t border-amber-100">
                    <div className="flex items-center gap-1.5 text-[11px] text-stone-800 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span className="truncate">Gotra & Family Sankalp by Vedic Brahmins</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-stone-800 font-medium">
                      <Video className="w-3.5 h-3.5 text-[#E65100] shrink-0" />
                      <span className="truncate">1080p WhatsApp Video Proof & Prasad Kit</span>
                    </div>
                  </div>
                </div>

                {/* Pricing & Single-Row Active Booking Buttons */}
                <div className="pt-2.5 border-t border-amber-100 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs bg-amber-50/60 px-2.5 py-1 rounded-lg border border-amber-100">
                    <div>
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">
                        Online Seva
                      </span>
                      <span className="text-base sm:text-lg font-black text-[#E65100]">
                        ₹{puja.onlinePrice || puja.startingPrice}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">
                        In-Person Visit
                      </span>
                      <span className="text-base sm:text-lg font-black text-[#7A1B1B]">
                        ₹{puja.inPersonPrice || Math.round(puja.startingPrice * 1.6)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <Link
                      href={`/puja-booking?puja=${puja.id}&mode=online`}
                      className="inline-flex items-center justify-center gap-1 text-xs font-bold min-h-[36px] h-9 px-2 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#E65100] border border-[#E65100]/40 transition active:scale-95 cursor-pointer shadow-2xs text-center whitespace-nowrap"
                    >
                      <Video className="w-3.5 h-3.5 shrink-0" />
                      <span className="whitespace-nowrap">Book Online</span>
                    </Link>
                    <Link
                      href={`/puja-booking?puja=${puja.id}&mode=in-person`}
                      className="inline-flex items-center justify-center gap-1 text-xs font-bold min-h-[36px] h-9 px-2 rounded-lg bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#581010] hover:from-[#581010] hover:to-[#7A1B1B] text-amber-100 shadow-xs transition active:scale-95 cursor-pointer text-center ring-1 ring-[#D4AF37]/50 whitespace-nowrap"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span className="whitespace-nowrap">In-Person</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Banner - Compact Spacing */}
        <div className="mt-7 bg-gradient-to-r from-[#FAF6EE] via-white to-[#FAF6EE] rounded-2xl p-4 sm:p-5 border border-[#D4AF37]/50 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 border border-[#D4AF37] text-[#7A1B1B] flex items-center justify-center shrink-0 shadow-2xs">
              <ShieldCheck className="w-5 h-5 text-[#7A1B1B]" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-stone-900">
                100% Vedic Pandit Authentication & Sanctity Guarantee
              </p>
              <p className="text-[11px] text-stone-600 mt-0.5">
                Every ritual strictly performed by certified traditional acharyas with personalized Gotra dedication.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Link
              href="/puja-booking#all-pujas"
              className="flex-1 sm:flex-initial px-3.5 py-2 rounded-lg bg-[#7A1B1B] hover:bg-[#581010] text-amber-100 text-xs font-bold transition flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer shadow-xs text-center border border-[#D4AF37]"
            >
              <DiyaIcon className="w-3 h-3 text-amber-200" />
              <span>All Pujas</span>
            </Link>
            <Link
              href="/puja-booking"
              className="btn-gold-luxury flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-white text-xs font-bold transition flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer text-center shadow-xs"
            >
              <span>Booking Portal</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
