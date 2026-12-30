"use client";

import React from "react";
import Link from "next/link";
import { PujaEnquiryLink } from "@/components/PujaEnquiryProvider";
import { getPujaStartingDakshina } from "@/data/pujaData";
import { usePujas } from "@/hooks/usePujas";
import {
  Clock,
  Video,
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
  const { pujas, isFromBackend } = usePujas();
  const featuredPujas = isFromBackend
    ? pujas.slice(0, 4)
    : FEATURED_PUJA_IDS.map((id) => pujas.find((p) => p.id === id)).filter(
        (p): p is NonNullable<typeof p> => Boolean(p)
      );

  return (
    <section
      id="popular-pujas"
      className="py-10 sm:py-12 bg-[#FFFFFF] relative border-b border-[#EAEAEA]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-sm font-medium text-[#555555] mb-1">
              Kashi • Ayodhya • Vrindavan • Haridwar
            </p>
            <h2 className="font-sans text-xl sm:text-3xl leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
              Vedic Puja with Gotra Sankalp
            </h2>
          </div>
          <Link
            href="/all-pujas"
            className="inline-flex items-center gap-1.5 text-base font-semibold text-[#111111] hover:underline transition min-h-[44px]"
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
                className="group bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#EAEAEA] hover:border-[#D9A441] transition-all duration-200 shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_18px_rgba(17,17,17,0.08)] flex flex-col justify-between"
              >
                <div>
                  {/* Puja Image (max 1 badge) */}
                  <Link href={`/pujas/${puja.slug}`} className="block relative h-44 overflow-hidden bg-[#FFFFFF]">
                    <img
                      src={puja.image}
                      alt={puja.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#FFFFFF] text-[#111111] border border-[#E5E5E5] text-sm leading-[20px] font-semibold px-2.5 py-0.5 rounded-[6px] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#111111]" />
                      <span>{puja.duration}</span>
                    </div>
                  </Link>

                  {/* Puja Body */}
                  <div className="p-4 space-y-2">
                    <Link href={`/pujas/${puja.slug}`} className="block">
                      <h3 className="font-sans text-lg sm:text-lg leading-[1.35] font-semibold text-[#111111] group-hover:text-[#C62828] transition-colors line-clamp-2">
                        {puja.title}
                      </h3>
                    </Link>
                    <div className="flex items-start gap-1.5 text-sm leading-[1.5] font-normal text-[#555555]">
                      <MapPin className="w-4 h-4 text-[#555555] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{puja.temple}</span>
                    </div>
                    <p className="text-sm leading-[22px] text-[#555555] line-clamp-2">
                      {puja.description}
                    </p>
                  </div>
                </div>

                {/* Pricing & Booking Buttons (1 Primary + 1 Outline) */}
                <div className="px-4 pb-4 pt-3 border-t border-[#EAEAEA] space-y-3">
                  <div className="flex items-center justify-between text-sm bg-[#FFF8DB] px-3 py-2 rounded-[8px] border border-[#EAEAEA]">
                    <div>
                      <span className="text-sm text-[#555555] block">
                        Online
                      </span>
                      <span className="text-base font-bold text-[#111111]">
                        ₹{onlineDakshina.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-[#555555] block">
                        In-Person
                      </span>
                      <span className="text-base font-bold text-[#111111]">
                        ₹{inPersonDakshina.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <PujaEnquiryLink pujaSlug={puja.slug}
                      href={`/puja-booking?puja=${puja.slug}&mode=online`}
                      className="inline-flex items-center justify-center gap-1.5 text-base font-semibold min-h-[44px] px-2.5 rounded-2xl bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] transition-colors text-center whitespace-nowrap"
                    >
                      <Video className="w-4 h-4 shrink-0" />
                      <span>Online</span>
                    </PujaEnquiryLink>
                    <PujaEnquiryLink pujaSlug={puja.slug}
                      href={`/puja-booking?puja=${puja.slug}&mode=in-person`}
                      className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold min-h-[44px] px-2.5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FFF8DB] border border-[#111111] text-[#111111] transition-colors text-center whitespace-nowrap"
                    >
                      <span>In-Person</span>
                    </PujaEnquiryLink>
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
