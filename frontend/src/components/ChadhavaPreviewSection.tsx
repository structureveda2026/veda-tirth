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
      className="py-10 sm:py-12 bg-[#FFFFFF] border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#C62828] mb-1">
              Sacred Micro-Offerings (₹101 – ₹501)
            </p>
            <h2 className="font-sans text-[26px] sm:text-[36px] font-bold tracking-[-0.01em] text-[#111111] leading-tight">
              Offer Sacred <span className="text-[#D9A441]">Chadhava</span> at Mandirs
            </h2>
          </div>
          <Link
            href="/chadhava"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#111111] hover:text-[#E65100] transition min-h-[44px]"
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
              className="bg-[#FFFFFF] rounded-[14px] border border-[#E5E5E5] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_20px_rgba(17,17,17,0.08)] transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 bg-[#FAF5EB] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-block bg-[#FFFFFF] text-[#111111] border border-[#E5E5E5] text-[13px] font-semibold px-2.5 py-0.5 rounded-[6px]">
                      {item.deityName || "Sacred Deity"}
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-sans text-[18px] sm:text-[20px] font-semibold leading-snug text-[#111111]">
                    {item.name}
                  </h3>
                  <div className="flex items-start gap-1.5 text-[13px] text-[#C62828] font-semibold">
                    <MapPin className="w-4 h-4 text-[#C62828] shrink-0 mt-0.5" />
                    <span>
                      {item.templeName}
                      {item.templeLocation ? ` • ${item.templeLocation}` : ""}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#555555] line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-[#E5E5E5] flex items-center justify-between gap-2">
                <div>
                  <span className="text-[13px] text-[#555555] block font-medium">
                    Dakshina
                  </span>
                  <span className="text-[20px] font-bold text-[#111111]">₹{item.price}</span>
                </div>
                <Link
                  href={`/chadhava?offer=${item.id}`}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#E65100] hover:bg-[#BF360C] text-white text-[16px] font-semibold transition-colors"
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
