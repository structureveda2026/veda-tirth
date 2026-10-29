"use client";

import React from "react";
import Link from "next/link";
import { ACTIVE_PUJAS, UPCOMING_PUJAS } from "@/data/tirthData";
import { useCart } from "@/context/CartContext";
import {
  Sparkles,
  Clock,
  Video,
  CheckCircle2,
  Flame,
  ArrowRight,
  ShieldCheck,
  Package,
  Award,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  DiyaIcon,
} from "@/components/icons/VedicIcons";

export default function PujaPreviewSection() {
  const { openPujaBooking } = useCart();
  const pujas = ACTIVE_PUJAS || UPCOMING_PUJAS;

  const getDhamIcon = (dest: string) => {
    if (dest === "kashi") return <TrishulIcon className="w-4 h-4 text-amber-300" />;
    if (dest === "ayodhya") return <BowArrowIcon className="w-4 h-4 text-amber-300" />;
    return <PeacockFeatherIcon className="w-4 h-4 text-amber-300" />;
  };

  return (
    <section id="puja-services" className="pt-8 sm:pt-12 pb-12 sm:pb-16 bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EB] to-[#FFFDF9] border-t border-[#D4AF37]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-emerald-100 to-amber-100 text-emerald-950 text-xs font-bold uppercase tracking-wider border border-emerald-400/60 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
            <Flame className="w-3.5 h-3.5 text-[#E65100]" />
            लाइव ऑनलाइन पूजा एवं व्यक्तिगत संकल्प सेवा
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#261612] tracking-tight">
            Online Vedic Puja & <span className="text-[#8B1D1D] font-black underline decoration-[#D4AF37] decoration-2 underline-offset-6">Gotra Sankalp</span> Booking
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Participate remotely in authentic Vedic rituals conducted by registered temple Pandits.
            Chanted personally with your family <strong>Name & Gotra</strong>. Receive <strong>WhatsApp video darshan</strong> and consecrated prasad box delivered to your home.
          </p>
        </div>

        {/* 3 Featured Active Live Pujas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pujas.map((puja) => (
            <div
              key={puja.id}
              className="group relative bg-white rounded-3xl overflow-hidden border-2 border-[#D4AF37]/50 hover:border-[#D4AF37] shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Puja Image */}
              <div className="relative h-60 sm:h-64 overflow-hidden">
                <img
                  src={puja.image}
                  alt={puja.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Tag on image */}
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="text-[11px] font-bold bg-[#7A1B1B] text-amber-100 px-3 py-1 rounded-full shadow-md flex items-center gap-1.5 border border-[#D4AF37]/60">
                    {getDhamIcon(puja.destination)}
                    <span>{puja.tag}</span>
                  </span>
                </div>

                <div className="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/20 z-10">
                  <Clock className="w-3 h-3 text-amber-300" /> {puja.duration}
                </div>

                <div className="absolute bottom-3.5 left-4 right-4 text-white z-10">
                  <p className="font-serif text-lg sm:text-xl font-bold leading-snug drop-shadow-md">
                    {puja.title}
                  </p>
                  <p className="font-devanagari text-xs text-amber-300 font-bold drop-shadow-sm mt-0.5">
                    {puja.hindiTitle}
                  </p>
                </div>
              </div>

              {/* Puja Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#7A1B1B] bg-amber-50/80 px-2.5 py-1 rounded-lg border border-amber-200/60">
                    <span>Sanctum:</span>
                    <strong className="text-stone-900 truncate">{puja.temple}</strong>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                    {puja.description}
                  </p>

                  {/* Puja Inclusions List */}
                  <div className="space-y-2 pt-2 border-t border-amber-100">
                    <div className="flex items-center gap-2 text-xs text-stone-800 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                      <span>Gotra & Family Sankalp with 11 Vedic Brahmins</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-stone-800 font-medium">
                      <Video className="w-3.5 h-3.5 text-[#E65100] flex-shrink-0" />
                      <span>100% WhatsApp Video Call Proof & HD Video</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-stone-800 font-medium">
                      <Package className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                      <span>Consecrated Temple Prasad Box Shipped Home</span>
                    </div>
                  </div>
                </div>

                {/* Pricing & Active Booking Buttons */}
                <div className="pt-4 border-t border-amber-100 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs bg-amber-50/50 p-2 rounded-xl border border-amber-100">
                    <div>
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">
                        Online Seva
                      </span>
                      <span className="text-xl font-black text-[#E65100]">
                        ₹{puja.onlinePrice || puja.startingPrice}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">
                        In-Person Dham Visit
                      </span>
                      <span className="text-xl font-black text-[#7A1B1B]">
                        ₹{puja.inPersonPrice || Math.round(puja.startingPrice * 1.6)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/puja-booking?puja=${puja.id}&mode=online`}
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#E65100] border-2 border-[#E65100]/40 transition active:scale-95 cursor-pointer shadow-xs text-center"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Book Online</span>
                    </Link>
                    <Link
                      href={`/puja-booking?puja=${puja.id}&mode=in-person`}
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#581010] hover:from-[#581010] hover:to-[#7A1B1B] text-amber-100 shadow-md transition active:scale-95 cursor-pointer text-center ring-1 ring-[#D4AF37]/50"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                      <span>Book In-Person</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Banner with Royal Velvet Gold Trim */}
        <div className="mt-10 bg-gradient-to-r from-[#FAF6EE] via-white to-[#FAF6EE] rounded-3xl p-5 sm:p-6 border-2 border-[#D4AF37]/60 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 border border-[#D4AF37] text-[#7A1B1B] flex items-center justify-center flex-shrink-0 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-[#7A1B1B]" />
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-stone-900">
                100% Vedic Pandit Authentication & Shastra Sanctity Guarantee
              </p>
              <p className="text-xs text-stone-600 mt-0.5">
                Every ritual strictly performed by certified traditional acharyas adhering to Vedic Agamas with personalized Gotra dedication.
              </p>
            </div>
          </div>
          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => openPujaBooking()}
              className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-[#7A1B1B] hover:bg-[#581010] text-amber-100 text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer shadow-md text-center border border-[#D4AF37]"
            >
              <DiyaIcon className="w-3.5 h-3.5 text-amber-200" />
              <span>Quick Puja Drawer</span>
            </button>
            <Link
              href="/puja-booking"
              className="btn-gold-luxury flex-1 sm:flex-initial px-5 py-3 rounded-xl text-white text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer text-center shadow-md"
            >
              <span>Full Booking Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
