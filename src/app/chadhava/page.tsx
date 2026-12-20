"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useChadhavaOfferings } from "@/hooks/useChadhavaOfferings";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  CardGridSkeleton,
  EmptyState,
  VedaBadge,
  formatINR,
  cardBase,
} from "@/components/page";

const TEMPLE_FILTERS = [
  { id: "all", label: "All Mandirs" },
  { id: "kashi", label: "Kashi Vishwanath" },
  { id: "ayodhya", label: "Ayodhya Dham" },
  { id: "vrindavan", label: "Vrindavan" },
  { id: "haridwar", label: "Har Ki Pauri" },
  { id: "shani-shingnapur", label: "Shani Shingnapur" },
];

export default function ChadhavaPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const { offerings, isLoading } = useChadhavaOfferings();

  const filteredOfferings =
    selectedFilter === "all"
      ? offerings
      : offerings.filter((item) => item.destination === selectedFilter);

  const groups =
    selectedFilter === "all"
      ? [
          { key: "kashi", title: "Kashi Vishwanath" },
          { key: "ayodhya", title: "Ayodhya Dham" },
          { key: "vrindavan", title: "Vrindavan" },
          { key: "haridwar", title: "Har Ki Pauri, Haridwar" },
          { key: "other", title: "Other Mandirs" },
        ]
      : [{ key: selectedFilter, title: "" }];

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Mandir Chadhava Offerings"
        hindiEyebrow="॥ मंदिर चढ़ावा एवं अर्पण ॥"
        description="Offer Bilva Patra, Sindoor Chola, Ganga Deep Daan, or Shani Tel Abhishek directly at India's revered temples in your Gotra."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Chadhava", href: "/chadhava" },
        ]}
        imageSrc="/banner_chadhava_hero.jpg"
        imageAlt="Mandir Chadhava Sanctum Offerings"
      />

      {/* Temple Filter Bar */}
      <section className="bg-[#FBEFD6] border-b border-[#F1DDBB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 overflow-x-auto veda-noscroll">
          {TEMPLE_FILTERS.map((tab) => {
            const active = selectedFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id)}
                className={`min-h-[40px] px-4 rounded-full text-sm font-semibold whitespace-nowrap border transition-colors ${
                  active
                    ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                    : "bg-white text-[#2A1A12] border-[#E3D3B3] hover:border-[#B8893A]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      <SectionShell className="flex-1">
        {isLoading && offerings.length === 0 ? (
          <CardGridSkeleton count={8} cols={4} />
        ) : filteredOfferings.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="No Chadhava Offerings Found"
            description="Try selecting a different temple filter to view available offerings."
            actionLabel="Show All Mandirs"
            onAction={() => setSelectedFilter("all")}
          />
        ) : (
          <div className="space-y-10">
            {groups.map((group) => {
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
                <div key={group.key}>
                  {group.title && (
                    <OrnateHeading
                      title={group.title}
                      subtitle={`${groupItems.length} sacred ${
                        groupItems.length === 1 ? "offering" : "offerings"
                      }`}
                    />
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {groupItems.map((item) => (
                      <article
                        key={item.id}
                        className={`${cardBase} bg-white overflow-hidden flex flex-col justify-between group`}
                      >
                        <div>
                          <Link
                            href={`/chadhava/${item.id}`}
                            className="relative aspect-[16/10] bg-[#FBEFD6] overflow-hidden block"
                          >
                            <img
                              src={item.image}
                              alt={`${item.name} at ${item.templeName}`}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-3 left-3">
                              <VedaBadge tone="parchment">
                                {item.deityName || item.category}
                              </VedaBadge>
                            </div>
                          </Link>

                          <div className="p-4 space-y-2">
                            <Link href={`/chadhava/${item.id}`} className="block">
                              <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15] transition-colors line-clamp-2">
                                {item.name}
                              </h3>
                            </Link>
                            <p className="text-xs font-semibold text-[#7E0F15] flex items-start gap-1">
                              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                              <span className="line-clamp-1">
                                {item.templeName}
                                {item.templeLocation ? ` · ${item.templeLocation}` : ""}
                              </span>
                            </p>
                            <p className="text-sm text-[#6B5A4A] leading-relaxed line-clamp-2">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 pb-4 pt-3 border-t border-[#F1DDBB] flex items-center justify-between gap-3">
                          <span className="text-lg font-bold text-[#7E0F15] tabular-nums">
                            {formatINR(item.price)}
                          </span>
                          <Link
                            href={`/chadhava/${item.id}`}
                            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold transition-colors"
                          >
                            <span>Offer Chadhava</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
