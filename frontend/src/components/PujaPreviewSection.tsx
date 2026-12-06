"use client";

import React from "react";
import Link from "next/link";
import {
  ALL_PUJAS,
  getPujaStartingDakshina,
} from "@/data/pujaData";
import {
  Clock,
  Video,
  ShieldCheck,
  ArrowRight,
  MapPin,
} from "lucide-react";

const FEATURED_PUJA_IDS = [
  "rudrabhishek-kashi",
  "ram-lalla-archana",
  "banke-bihari-chhappan-bhog-seva",
  "ganga-aarti-sankalp-haridwar",
];

export default function PujaPreviewSection() {
  const featuredPujas = FEATURED_PUJA_IDS.map((id) =>
    ALL_PUJAS.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="popular-pujas"
      className="py-8 sm:py-10 bg-gradient-to-b from-[#FDFBF7] via-[#FAF6EE] to-[#F5ECE0] relative border-b border-[#E8DFCE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header - Matches Chadhava Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E65100] mb-1">
              Kashi • Ayodhya • Vrindavan • Haridwar
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#261612]">
              Book <span className="text-[#7A1B1B]">Sacred Vedic Puja</span> with Gotra Sankalp
            </h2>
          </div>
          <Link
            href="/all-pujas"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7A1B1B] hover:text-[#E65100] transition min-h-[44px]"
          >
            <span>Explore All Pujas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Highlighted Pujas Grid - Matches Chadhava 4-Card Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredPujas.map((puja) => {
            const onlineDakshina = getPujaStartingDakshina(puja, "online");
            const inPersonDakshina = getPujaStartingDakshina(puja, "in-person");

            return (
              <div
                key={puja.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#E8DFCE] hover:border-[#D4AF37] transition-all duration-200 shadow-2xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Puja Image */}
                  <Link href={`/pujas/${puja.slug}`} className="block relative h-40 overflow-hidden bg-stone-900">
                    <img
                      src={puja.image}
                      alt={puja.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                    <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-xs text-amber-200 text-[11px] font-medium px-2 py-0.5 rounded-full border border-amber-300/30 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-300" />
                      <span>{puja.duration}</span>
                    </div>

                    <div className="absolute bottom-2.5 left-3 right-3 text-white z-10">
                      <p className="font-serif text-base font-bold leading-snug line-clamp-2">
                        {puja.title}
                      </p>
                    </div>
                  </Link>

                  {/* Puja Body */}
                  <div className="p-4 space-y-2">
                    <div className="flex items-start gap-1.5 text-xs font-semibold text-[#7A1B1B]">
                      <MapPin className="w-3.5 h-3.5 text-[#E65100] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{puja.temple}</span>
                    </div>
                    <p className="text-xs text-[#59443D] leading-relaxed line-clamp-2">
                      {puja.description}
                    </p>
                  </div>
                </div>

                {/* Pricing & Booking Buttons */}
                <div className="px-4 pb-4 pt-2 border-t border-[#FAF5EB] space-y-2.5">
                  <div className="flex items-center justify-between text-xs bg-[#FAF5EB] px-2.5 py-1.5 rounded-lg border border-[#E8DFCE]">
                    <div>
                      <span className="text-[10px] text-[#786861] uppercase block font-semibold">
                        Online Dakshina
                      </span>
                      <span className="text-base font-black text-[#E65100]">
                        ₹{onlineDakshina.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-[#786861] uppercase block font-semibold">
                        In-Person
                      </span>
                      <span className="text-base font-black text-[#7A1B1B]">
                        ₹{inPersonDakshina.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <Link
                      href={`/puja-booking?puja=${puja.id}&mode=online`}
                      className="inline-flex items-center justify-center gap-1 text-xs font-bold min-h-[44px] px-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#E65100] border border-[#E65100]/40 transition text-center whitespace-nowrap"
                    >
                      <Video className="w-3.5 h-3.5 shrink-0" />
                      <span>Online</span>
                    </Link>
                    <Link
                      href={`/puja-booking?puja=${puja.id}&mode=in-person`}
                      className="inline-flex items-center justify-center gap-1 text-xs font-bold min-h-[44px] px-2 rounded-xl bg-gradient-to-r from-[#7A1B1B] to-[#581010] hover:from-[#581010] hover:to-[#7A1B1B] text-amber-100 shadow-xs transition text-center whitespace-nowrap"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>In-Person</span>
                    </Link>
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
