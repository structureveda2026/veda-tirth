"use client";

import React from "react";
import Link from "next/link";
import { useChadhavaOfferings } from "@/hooks/useChadhavaOfferings";
import { MapPin, ArrowRight, Flame } from "lucide-react";

export default function ChadhavaPreviewSection() {
  const { offerings } = useChadhavaOfferings();
  const featured = offerings.filter((item) => item.featured);
  const featuredChadhavas = (featured.length > 0 ? featured : offerings).slice(0, 4);

  return (
    <section
      id="chadhava-offerings"
      className="py-10 sm:py-12 bg-[#FFF8DB] border-b border-[#EAEAEA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-[14px] font-medium text-[#555555] mb-1">
              Micro-Offerings (₹101 – ₹501)
            </p>
            <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
              Mandir mein Chadhava chadhayein
            </h2>
          </div>
          <Link
            href="/chadhava"
            className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#111111] hover:underline transition min-h-[44px]"
          >
            <span>Explore All Chadhava</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile horizontal snap-scroll, Desktop 4-col grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:pb-0">
          {featuredChadhavas.map((item) => (
            <div
              key={item.id}
              className="w-[82vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_18px_rgba(17,17,17,0.08)] transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 bg-[#FFFFFF] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-block bg-[#FFFFFF] text-[#111111] border border-[#E5E5E5] text-[14px] leading-[20px] font-semibold px-2.5 py-0.5 rounded-[6px]">
                      {item.deityName || "Deity"}
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-sans text-[17px] sm:text-[18px] leading-[1.35] font-semibold text-[#111111] line-clamp-2">
                    {item.name}
                  </h3>
                  <div className="flex items-start gap-1.5 text-[14px] leading-[1.5] text-[#555555] font-normal">
                    <MapPin className="w-4 h-4 text-[#555555] shrink-0 mt-0.5" />
                    <span className="line-clamp-1">
                      {item.templeName}
                      {item.templeLocation ? ` • ${item.templeLocation}` : ""}
                    </span>
                  </div>
                  <p className="text-[14px] leading-[22px] text-[#555555] line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-[#EAEAEA] flex items-center justify-between gap-2">
                <div>
                  <span className="text-[14px] text-[#555555] block">
                    Dakshina
                  </span>
                  <span className="text-[20px] font-bold text-[#111111]">₹{item.price}</span>
                </div>
                <Link
                  href={`/chadhava/${item.id}`}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] text-[16px] font-semibold transition-colors"
                >
                  <Flame className="w-4 h-4 text-white shrink-0" />
                  <span>Arpan Karein</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
