"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame, HandHeart, Landmark, MapPin, ScrollText, ShieldCheck, Sparkles, Video } from "lucide-react";
import { HelpBand, HowItWorks } from "@/components/home/HomeSections";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { useChadhavaOfferings } from "@/hooks/useChadhavaOfferings";
import {
  CompactPhotoHero,
  SectionShell,
  OrnateHeading,
  CardGridSkeleton,
  EmptyState,
  formatINR,
  cardBase,
  FilterPanel,
  TrustStrip,
  chipClass,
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
    <main id="main-content" className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12]">
      <Navbar />

      <CompactPhotoHero
        compactMobile
        headingId="chadhava-heading"
        imageSrc="/banner_puja_hero.jpg"
        title="Temple Chadhava"
        description="Bilva Patra, Sindoor Chola, Ganga Deep Daan, or Shani Tel Abhishek, offered in your name and Gotra at India's revered temples."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Chadhava", href: "/chadhava" },
        ]}
      />

      <FilterPanel className="!mt-2 sm:!mt-3">
        <p className="mb-2 text-sm font-semibold">Filter by destination</p>
        <div className="flex items-center gap-2 overflow-x-auto veda-noscroll -mx-3 sm:-mx-4 px-3 sm:px-4" role="group" aria-label="Filter by temple">
          {TEMPLE_FILTERS.map((tab) => {
            const active = selectedFilter === tab.id;
            const count = tab.id === "all" ? offerings.length : offerings.filter((i) => i.destination === tab.id).length;
            if (offerings.length > 0 && tab.id !== "all" && count === 0) return null;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id)}
                aria-pressed={active}
                className={chipClass(active)}
              >
                {tab.label}
                {offerings.length > 0 && <span className={active ? "text-white/85" : "text-[#6B5A4A]"}>({count})</span>}
              </button>
            );
          })}
        </div>
      </FilterPanel>

      <SectionShell className="flex-1">
        {isLoading && offerings.length === 0 ? (
          <CardGridSkeleton count={8} cols={4} />
        ) : filteredOfferings.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="No chadhava offerings here yet"
            description="Try another temple to see its available offerings."
            actionLabel="Show all temples"
            onAction={() => setSelectedFilter("all")}
          />
        ) : (
          <div className="space-y-8 sm:space-y-10">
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
                  {group.title && <OrnateHeading title={group.title} />}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                    {groupItems.map((item) => (
                      <article key={item.id} className={`${cardBase} relative overflow-hidden flex flex-row sm:flex-col group`}>
                        <div className="relative w-[32%] shrink-0 sm:w-full sm:h-44 bg-[#FBEFD6] overflow-hidden">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 32vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                          />
                        </div>

                        <div className="min-w-0 p-3 sm:p-3.5 flex flex-col flex-1">
                          <h3 className="text-sm sm:text-[15px] font-bold text-[#2A1A12] leading-snug line-clamp-2">
                            <Link href={`/chadhava/${item.id}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:underline">
                              {item.name}
                            </Link>
                          </h3>
                          <p className="mt-1 text-sm text-[#6B5A4A] flex items-start gap-1">
                            <MapPin className="w-3.5 h-3.5 shrink-0 mt-px text-[#B8893A]" aria-hidden="true" />
                            <span className="break-words">{item.templeName}</span>
                          </p>
                          {(item.deityName || item.category) && (
                            <p className="mt-1 break-words text-xs text-[#7E0F15]">
                              {item.deityName || item.category}
                            </p>
                          )}
                          <p className="hidden sm:block mt-1.5 text-sm text-[#5A4634] leading-snug line-clamp-2">{item.description}</p>

                          <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                            <span className="text-base sm:text-lg font-bold text-[#7E0F15] tabular-nums">{formatINR(item.price)}</span>
                            <span
                              aria-hidden="true"
                              className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg bg-[#7E0F15] group-hover:bg-[#5A0A0F] text-white text-xs sm:text-sm font-semibold transition-colors"
                            >
                              View offering
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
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

      <TrustStrip
        items={[
          { icon: Landmark, title: "Offered at the Sanctum", desc: "By temple-appointed pujaris" },
          { icon: ScrollText, title: "Name & Gotra Sankalp", desc: "Taken before every offering" },
          { icon: Video, title: "Offering Video", desc: "Sent on WhatsApp" },
          { icon: ShieldCheck, title: "Secure Payment", desc: "UPI, cards and net banking" },
        ]}
      />
      <HowItWorks
        title="How Chadhava Works"
        showLinks={false}
        steps={[
          { title: "Choose Offering", desc: "Pick a temple and chadhava", icon: HandHeart },
          { title: "Share Sankalp", desc: "Name, Gotra and wish", icon: ScrollText },
          { title: "Offered at Mandir", desc: "Placed before the deity", icon: Flame },
          { title: "Video & Blessings", desc: "Video on WhatsApp within 24–48 hours", icon: Video },
        ]}
      />
      <HelpBand title="Need help choosing a chadhava?" subtitle="Our seva desk can suggest the right offering for your occasion." />

      <VedicFooter />

    </main>
  );
}
