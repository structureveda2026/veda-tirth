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
      className="py-10 sm:py-12 bg-[#FFFFFF] relative border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#C62828] mb-1">
              Kashi • Ayodhya • Vrindavan • Haridwar
            </p>
            <h2 className="font-sans text-[26px] sm:text-[36px] font-bold tracking-[-0.01em] text-[#111111] leading-tight">
              Book <span className="text-[#D9A441]">Sacred Vedic Puja</span> with Gotra Sankalp
            </h2>
          </div>
          <Link
            href="/all-pujas"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#111111] hover:text-[#E65100] transition min-h-[44px]"
          >
            <span>Explore All Pujas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Highlighted Pujas Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredPujas.map((puja) => {
            const onlineDakshina = getPujaStartingDakshina(puja, "online");
            const inPersonDakshina = getPujaStartingDakshina(puja, "in-person");

            return (
              <div
                key={puja.id}
                className="group bg-[#FFFFFF] rounded-[14px] overflow-hidden border border-[#E5E5E5] hover:border-[#D9A441] transition-all duration-200 shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_20px_rgba(17,17,17,0.08)] flex flex-col justify-between"
              >
                <div>
                  {/* Puja Image */}
                  <Link href={`/pujas/${puja.slug}`} className="block relative h-44 overflow-hidden bg-[#FAF5EB]">
                    <img
                      src={puja.image}
                      alt={puja.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-[#FFFFFF] border border-[#E5E5E5] text-[#111111] text-[13px] font-semibold px-2.5 py-0.5 rounded-[6px] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C62828]" />
                      <span>{puja.duration}</span>
                    </div>
                  </Link>

                  {/* Puja Body */}
                  <div className="p-4 space-y-2">
                    <Link href={`/pujas/${puja.slug}`} className="block">
                      <h3 className="font-sans text-[18px] sm:text-[20px] font-semibold leading-snug text-[#111111] group-hover:text-[#E65100] transition-colors line-clamp-2">
                        {puja.title}
                      </h3>
                    </Link>
                    <div className="flex items-start gap-1.5 text-[13px] font-semibold text-[#C62828]">
                      <MapPin className="w-4 h-4 text-[#C62828] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{puja.temple}</span>
                    </div>
                    <p className="text-[14px] text-[#555555] leading-relaxed line-clamp-2">
                      {puja.description}
                    </p>
                  </div>
                </div>

                {/* Pricing & Booking Buttons */}
                <div className="px-4 pb-4 pt-3 border-t border-[#E5E5E5] space-y-3">
                  <div className="flex items-center justify-between text-[13px] bg-[#FAF5EB] px-3 py-2 rounded-[8px] border border-[#E5E5E5]">
                    <div>
                      <span className="text-[13px] text-[#555555] block font-medium">
                        Online
                      </span>
                      <span className="text-[16px] font-bold text-[#111111]">
                        ₹{onlineDakshina.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[13px] text-[#555555] block font-medium">
                        In-Person
                      </span>
                      <span className="text-[16px] font-bold text-[#111111]">
                        ₹{inPersonDakshina.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/puja-booking?puja=${puja.id}&mode=online`}
                      className="inline-flex items-center justify-center gap-1.5 text-[14px] font-semibold min-h-[44px] px-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] transition-colors text-center whitespace-nowrap"
                    >
                      <Video className="w-4 h-4 shrink-0" />
                      <span>Online</span>
                    </Link>
                    <Link
                      href={`/puja-booking?puja=${puja.id}&mode=in-person`}
                      className="inline-flex items-center justify-center gap-1.5 text-[14px] font-semibold min-h-[44px] px-2.5 rounded-[10px] bg-[#E65100] hover:bg-[#BF360C] text-white transition-colors text-center whitespace-nowrap"
                    >
                      <ShieldCheck className="w-4 h-4 text-white shrink-0" />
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
