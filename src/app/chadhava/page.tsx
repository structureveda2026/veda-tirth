"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useChadhavaOfferings } from "@/hooks/useChadhavaOfferings";
import { MapPin, Flame, Sparkles } from "lucide-react";

function ChadhavaContent() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const { offerings } = useChadhavaOfferings();

  const filteredOfferings =
    selectedFilter === "all"
      ? offerings
      : offerings.filter((item) => item.destination === selectedFilter);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />

      {/* Header Banner */}
      <section className="relative overflow-hidden bg-[#111111] text-white py-12 sm:py-16 border-b border-[#EAEAEA]">
        <img
          src="/banner_chadhava_hero.jpg"
          alt="Mandir Chadhava Sacred Sanctum Offerings"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/70 via-[#111111]/60 to-[#111111]/75 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#FFD21F] text-[#111111] text-[14px] leading-[20px] font-semibold shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
            <span>Direct Sanctum Offerings • Starting ₹101</span>
          </div>
          <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold text-white tracking-[-0.02em] drop-shadow-sm">
            Mandir Chadhava
          </h1>
          <p className="text-white/90 text-[16px] leading-[26px] max-w-2xl mx-auto">
            Offer Bilva Patra, Sindoor Chola, Ganga Deep Daan, or Shani Tel Abhishek directly at India&apos;s revered temples in your Gotra.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#FFF8DB] border-b border-[#EAEAEA] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "All Mandirs" },
            { id: "kashi", label: "Kashi Vishwanath" },
            { id: "ayodhya", label: "Ayodhya Dham" },
            { id: "vrindavan", label: "Vrindavan" },
            { id: "haridwar", label: "Har Ki Pauri" },
            { id: "shani-shingnapur", label: "Shani Shingnapur" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedFilter(tab.id)}
              className={`min-h-[44px] px-4 py-2 rounded-[10px] text-[14px] font-semibold transition cursor-pointer ${
                selectedFilter === tab.id
                  ? "bg-[#FFD21F] text-[#111111] border border-[#D9A441]"
                  : "bg-[#FFFFFF] text-[#111111] border border-[#EAEAEA] hover:border-[#D9A441]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Chadhava Grid (Grouped by Mandir when All is selected) */}
      <section className="py-8 sm:py-10 flex-1 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {(selectedFilter === "all"
            ? [
                { key: "kashi", title: "Kashi Vishwanath" },
                { key: "ayodhya", title: "Ayodhya Dham" },
                { key: "vrindavan", title: "Vrindavan" },
                { key: "haridwar", title: "Har Ki Pauri, Haridwar" },
                { key: "other", title: "Other Mandirs" },
              ]
            : [{ key: selectedFilter, title: "" }]
          ).map((group) => {
            const groupItems =
              selectedFilter === "all"
                ? group.key === "other"
                  ? filteredOfferings.filter(
                      (i) => !["kashi", "ayodhya", "vrindavan", "haridwar"].includes(i.destination)
                    )
                  : filteredOfferings.filter((i) => i.destination === group.key)
                : filteredOfferings;

            if (groupItems.length === 0) return null;

            return (
              <div key={group.key} className="space-y-4">
                {group.title && (
                  <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2">
                    <h2 className="font-sans text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] font-bold text-[#111111]">
                      {group.title}
                    </h2>
                    <span className="text-[14px] text-[#555555] font-medium">
                      {groupItems.length} Offerings
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {groupItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_18px_rgba(17,17,17,0.08)] transition-all overflow-hidden flex flex-col justify-between"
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
                              {item.deityName || item.category}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 space-y-2">
                          <h3 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111]">
                            {item.name}
                          </h3>
                          <div className="flex items-start gap-1.5 text-[14px] leading-[22px] font-semibold text-[#C62828]">
                            <MapPin className="w-4 h-4 text-[#C62828] shrink-0 mt-1" />
                            <span>
                              {item.templeName}
                              {item.templeLocation ? ` • ${item.templeLocation}` : ""}
                            </span>
                          </div>
                          <p className="text-[14px] leading-[22px] text-[#555555] line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 pt-3 border-t border-[#EAEAEA] space-y-3">
                        <div className="flex items-baseline justify-between">
                          <span className="text-[14px] text-[#555555]">
                            Dakshina
                          </span>
                          <span className="text-[20px] font-bold text-[#111111]">
                            ₹{item.price}
                          </span>
                        </div>
                        <Link
                          href={`/chadhava/${item.id}`}
                          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[16px] px-4 py-2.5 rounded-[10px] transition-colors cursor-pointer"
                        >
                          <Flame className="w-4 h-4 text-[#111111] shrink-0" />
                          <span>Arpan Karein</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}

export default function ChadhavaPage() {
  return <ChadhavaContent />;
}
