"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { ALL_PUJAS, PUJA_CATEGORIES, PujaOffering, TirthDestination, getPujaStartingDakshina } from "@/data/pujaData";
import {
  MapPin,
  Clock,
  Search,
  ArrowRight,
  Phone,
  Flame,
  X,
} from "lucide-react";

const DESTINATION_LABELS: Record<TirthDestination, string> = {
  kashi: "Varanasi, Uttar Pradesh",
  ayodhya: "Ayodhya, Uttar Pradesh",
  vrindavan: "Vrindavan, Uttar Pradesh",
  haridwar: "Haridwar, Uttarakhand",
};

const DHAM_FILTERS = [
  { id: "all", label: "All Temples", image: "/hero_vedic_altar_banner.jpg" },
  { id: "kashi", label: "Kashi Vishwanath", image: "/hero_kashi_temple.jpg" },
  { id: "ayodhya", label: "Ayodhya Dham", image: "/hero_ayodhya_ram_mandir_altar.jpg" },
  { id: "vrindavan", label: "Vrindavan Dham", image: "/hero_vrindavan_banke_bihari_altar.jpg" },
  { id: "haridwar", label: "Haridwar Dham", image: "/hero_haridwar_ganga_aarti_altar.jpg" },
];

function PujaCard({ puja }: { puja: PujaOffering }) {
  const startingPrice = getPujaStartingDakshina(puja);
  const location = DESTINATION_LABELS[puja.destination] || "Tirth Dham";
  const tagText = puja.tags?.[0] ?? puja.tag;

  return (
    <article className="bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] hover:border-[#D9A441] transition-all duration-200 flex flex-col overflow-hidden shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_18px_rgba(17,17,17,0.08)] group">
      <Link href={`/pujas/${puja.id}`} className="relative aspect-[16/10] overflow-hidden bg-[#FFFFFF] block">
        <img
          src={puja.image}
          alt={`${puja.title} at ${puja.temple}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {tagText && (
          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-[6px] bg-[#FFD21F] text-[#111111] text-[12px] leading-[18px] font-semibold">
            {tagText}
          </span>
        )}
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <Link href={`/pujas/${puja.id}`} className="block">
            <h3 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111] group-hover:text-[#E65100] transition">
              {puja.title}
            </h3>
          </Link>

          <div className="flex items-start gap-1.5 text-[14px] leading-[22px]">
            <MapPin className="w-4 h-4 text-[#C62828] shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-[#C62828] leading-tight">{puja.temple}</p>
              <p className="text-[14px] text-[#555555]">{location}</p>
            </div>
          </div>

          <p className="text-[14px] leading-[22px] text-[#555555] line-clamp-2">
            {puja.description}
          </p>
        </div>

        <div className="pt-3 border-t border-[#EAEAEA] space-y-3">
          <div className="flex items-center justify-between gap-2 text-[14px]">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[#555555]">From</span>
              <span className="text-[20px] font-bold text-[#111111]">
                ₹{startingPrice.toLocaleString("en-IN")}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[14px] text-[#555555] whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#555555]" />
              {puja.duration}{puja.includesPrasad ? " • Prasad Included" : ""}
            </span>
          </div>

          <Link
            href={`/puja-booking?puja=${puja.id}`}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-[10px] font-semibold text-[16px] flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white transition-colors"
          >
            <span>Book Puja</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function AllPujasContent() {
  const [activeDham, setActiveDham] = useState<string>("all");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const isFiltering =
    activeDham !== "all" || activeCategory !== "all" || searchQuery.trim().length > 0;

  const filteredPujas = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ALL_PUJAS.filter((puja) => {
      const matchesDham = activeDham === "all" || puja.destination === activeDham;
      const matchesCategory =
        activeCategory === "all" ||
        puja.categorySlug === activeCategory ||
        puja.category === activeCategory;
      const matchesSearch =
        !query ||
        puja.title.toLowerCase().includes(query) ||
        puja.hindiTitle.toLowerCase().includes(query) ||
        puja.temple.toLowerCase().includes(query) ||
        puja.deity.toLowerCase().includes(query) ||
        puja.description.toLowerCase().includes(query);

      return matchesDham && matchesCategory && matchesSearch;
    });
  }, [activeDham, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <Navbar />

      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-[#111111] text-white border-b border-[#EAEAEA] py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
        <img
          src="/banner_puja_hero.jpg"
          alt="Vedic Puja Sanctum Altar"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#111111]/65 pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <nav className="flex items-center justify-center gap-2 text-[14px] text-white/85 font-medium">
            <Link href="/" className="hover:text-[#FFD21F] transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">Vedic Pujas</span>
          </nav>

          <h1 className="font-sans text-[30px] leading-[38px] sm:text-[40px] sm:leading-[48px] font-bold text-white tracking-[-0.01em]">
            Online Vedic Pujas Across Tirths
          </h1>

          <p className="text-[16px] leading-[26px] text-white/90 max-w-2xl mx-auto">
            Book temple rituals performed in your family Gotra at Kashi, Ayodhya, Vrindavan, and Haridwar, with ritual video sharing and Prasad delivery.
          </p>

          {/* Search Console */}
          <div className="max-w-xl mx-auto pt-2">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555555]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Puja, Deity, or Temple..."
                aria-label="Search Pujas by name, deity, or temple"
                className="w-full pl-11 pr-10 py-3 rounded-[10px] border border-[#EAEAEA] bg-[#FFFFFF] text-[16px] text-[#111111] placeholder-[#555555] focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#FFD21F]/50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#555555] hover:text-[#111111] p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Temple & Category Filter Bar */}
      <section className="bg-[#FFFFFF] border-b border-[#EAEAEA] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          {/* Temple Filters */}
          <div className="relative">
            <div className="overflow-x-auto no-scrollbar pr-8">
              <div className="flex items-center gap-2 min-w-max">
                <span className="text-[14px] font-semibold text-[#555555] mr-1 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-[#C62828]" /> Temple:
                </span>
                {DHAM_FILTERS.map((dham) => {
                  const isActive = activeDham === dham.id;
                  const count =
                    dham.id === "all"
                      ? ALL_PUJAS.length
                      : ALL_PUJAS.filter((p) => p.destination === dham.id).length;

                  return (
                    <button
                      key={dham.id}
                      type="button"
                      onClick={() => setActiveDham(dham.id)}
                      className={`inline-flex items-center gap-2 pl-2 pr-3 py-2 min-h-[40px] rounded-[8px] text-[14px] font-semibold transition border whitespace-nowrap ${
                        isActive
                          ? "bg-[#FFD21F] text-[#111111] border-[#D9A441]"
                          : "bg-[#FFFFFF] text-[#111111] hover:bg-[#FFF8DB] border-[#EAEAEA]"
                      }`}
                    >
                      <img
                        src={dham.image}
                        alt={dham.label}
                        className="w-5 h-5 rounded-[4px] object-cover shrink-0 border border-[#EAEAEA]"
                      />
                      <span>{dham.label} ({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#FFFFFF] to-transparent md:hidden" />
          </div>

          {/* Category Filters with scroll fade hint */}
          <div className="relative pt-3 border-t border-[#EAEAEA]">
            <div className="overflow-x-auto no-scrollbar pr-10">
              <div className="flex items-center gap-2 min-w-max">
                <span className="text-[14px] font-semibold text-[#555555] mr-1 flex items-center gap-1">
                  <Flame className="w-4 h-4 text-[#E65100]" /> Category:
                </span>
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  className={`px-3 py-1.5 min-h-[40px] rounded-[8px] text-[14px] font-semibold transition whitespace-nowrap border ${
                    activeCategory === "all"
                      ? "bg-[#FFD21F] text-[#111111] border-[#D9A441]"
                      : "bg-[#FFFFFF] text-[#111111] border-[#EAEAEA] hover:bg-[#FFF8DB]"
                  }`}
                >
                  All ({ALL_PUJAS.length})
                </button>
                {PUJA_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.slug;
                  const count = ALL_PUJAS.filter(
                    (p) => p.categorySlug === cat.slug || p.category === cat.slug
                  ).length;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.slug)}
                      className={`px-3 py-1.5 min-h-[40px] rounded-[8px] text-[14px] font-semibold transition whitespace-nowrap border ${
                        isActive
                          ? "bg-[#FFD21F] text-[#111111] border-[#D9A441]"
                          : "bg-[#FFFFFF] text-[#111111] border-[#EAEAEA] hover:bg-[#FFF8DB]"
                      }`}
                    >
                      {cat.title} ({count})
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="pointer-events-none absolute right-0 top-3 bottom-0 w-12 bg-gradient-to-l from-[#FFFFFF] to-transparent" />
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-10">
        {/* Single Unified Grid */}
        <section className="space-y-5">
          <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
            <div>
              <h2 className="font-sans text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] font-bold text-[#111111]">
                {isFiltering ? "Matching Pujas" : "All Vedic Pujas"}
              </h2>
              <p className="text-[14px] leading-[22px] text-[#555555] mt-0.5">
                Showing {filteredPujas.length} {filteredPujas.length === 1 ? "Puja" : "Pujas"}
              </p>
            </div>
            {isFiltering && (
              <button
                type="button"
                onClick={() => {
                  setActiveDham("all");
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="text-[14px] font-semibold text-[#E65100] hover:underline"
              >
                Clear Filters
              </button>
            )}
          </div>

          {filteredPujas.length === 0 ? (
            <div className="text-center py-14 bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] p-8 space-y-3 max-w-lg mx-auto">
              <Search className="w-8 h-8 text-[#555555] mx-auto" />
              <h3 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111]">
                No Pujas Matched Your Search
              </h3>
              <p className="text-[14px] leading-[22px] text-[#555555]">
                Try clearing the temple or category filter, or search with a different deity or temple name.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveDham("all");
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="px-5 py-2.5 min-h-[44px] rounded-[10px] bg-[#FFD21F] text-[#111111] text-[14px] font-semibold transition"
              >
                Show All Pujas
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPujas.map((puja) => (
                <PujaCard key={puja.id} puja={puja} />
              ))}
            </div>
          )}
        </section>

        {/* Purohit Guidance Banner */}
        <section className="bg-[#FFF8DB] p-5 sm:p-6 rounded-[12px] border border-[#EAEAEA] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111]">
              Need Help Choosing the Right Puja?
            </h3>
            <p className="text-[14px] leading-[22px] text-[#555555] mt-0.5">
              Speak with our seva desk for guidance on Gotra Sankalp, dates, or specific temple rituals.
            </p>
          </div>
          <a
            href="tel:18008332847"
            className="px-5 py-2.5 min-h-[44px] rounded-[10px] bg-[#FFFFFF] border border-[#111111] text-[14px] font-semibold text-[#111111] hover:bg-[#FFD21F] transition whitespace-nowrap flex items-center gap-2 shrink-0"
          >
            <Phone className="w-4 h-4 text-[#111111]" />
            <span>1800-VEDA-TIRTH</span>
          </a>
        </section>
      </main>

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}

export default function AllPujasPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center text-[#555555] text-[16px] font-sans">
          Loading Vedic Pujas...
        </div>
      }
    >
      <AllPujasContent />
    </Suspense>
  );
}
