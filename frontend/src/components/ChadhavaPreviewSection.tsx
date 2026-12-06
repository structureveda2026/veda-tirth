"use client";

import React from "react";
import Link from "next/link";
import { CHADHAVA_OFFERINGS } from "@/data/chadhavaData";
import { MapPin, ArrowRight, Flame } from "lucide-react";

export default function ChadhavaPreviewSection() {
  const featuredChadhavas = CHADHAVA_OFFERINGS.filter((item) => item.featured).slice(0, 4);

  return (
    <section
      id="chadhava-offerings"
      className="py-8 sm:py-10 bg-[#FDFBF7] border-b border-[#E8DFCE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E65100] mb-1">
              Sacred Micro-Offerings (₹101 – ₹501)
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#261612]">
              Offer Sacred <span className="text-[#7A1B1B]">Chadhava</span> at Mandirs
            </h2>
          </div>
          <Link
            href="/chadhava"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7A1B1B] hover:text-[#E65100] transition min-h-[44px]"
          >
            <span>Explore All Chadhava</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Featured Chadhava Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredChadhavas.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E8DFCE] hover:border-[#D4AF37] shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-40 bg-stone-900 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <p className="text-[11px] font-bold text-amber-300 uppercase tracking-wide">
                      {item.deityName || "Sacred Deity"}
                    </p>
                    <h3 className="font-serif text-base font-bold leading-snug">
                      {item.name}
                    </h3>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-start gap-1.5 text-xs text-[#7A1B1B] font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#E65100] shrink-0 mt-0.5" />
                    <span>
                      {item.templeName}
                      {item.templeLocation ? ` • ${item.templeLocation}` : ""}
                    </span>
                  </div>
                  <p className="text-xs text-[#59443D] line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-[#FAF5EB] flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-[#786861] block uppercase font-semibold">
                    Dakshina
                  </span>
                  <span className="text-lg font-black text-[#E65100]">₹{item.price}</span>
                </div>
                <Link
                  href={`/chadhava?offer=${item.id}`}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#E65100] to-[#BF360C] hover:from-[#BF360C] hover:to-[#9F2B07] text-white text-xs font-bold shadow-xs transition"
                >
                  <Flame className="w-3.5 h-3.5 text-amber-200 shrink-0" />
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
