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
  Sparkles,
  X,
} from "lucide-react";
import {
  BowArrowIcon,
  TrishulIcon,
  PeacockFeatherIcon,
  DiyaIcon,
  KalashIcon,
} from "@/components/icons/VedicIcons";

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

const POPULAR_PUJA_IDS = new Set([
  "rudrabhishek-kashi",
  "ram-lalla-archana",
  "banke-bihari-chhappan-bhog-seva",
]);

const SPECIAL_PUJA_IDS = new Set([
  "haridwar-ganga-aarti-deepdaan",
  "kashi-mahamrityunjaya-jaap",
  "ayodhya-sundarkand-path",
]);

function PujaCard({
  puja,
  badgeLabel,
}: {
  puja: PujaOffering;
  badgeLabel?: string;
}) {
  const startingPrice = getPujaStartingDakshina(puja);
  const location = DESTINATION_LABELS[puja.destination] || "Sacred Tirth Dham";
  const tagText = badgeLabel || (puja.tags?.[0] ?? puja.tag);

  return (
    <article className="bg-[#FFFFFF] rounded-[14px] border border-[#E5E5E5] hover:border-[#D9A441] transition-all duration-200 flex flex-col overflow-hidden shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_20px_rgba(17,17,17,0.08)] group">
      <Link href={`/pujas/${puja.id}`} className="relative aspect-[16/10] overflow-hidden bg-stone-100 block">
        <img
          src={puja.image}
          alt={`${puja.title} at ${puja.temple}`}
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/45" />

        {tagText && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[6px] bg-[#FFD21F] text-[#111111] text-[13px] font-semibold">
            {tagText}
          </span>
        )}

        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-[#111111] text-white text-[13px] font-medium">
          <Clock className="w-3.5 h-3.5 text-[#FFD21F]" />
          {puja.duration}
        </span>

        <div className="absolute bottom-3 left-3 right-3 text-white">
          <p className="text-[13px] font-semibold text-amber-200 truncate">
            {puja.deity}
          </p>
        </div>
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div>
            <Link href={`/pujas/${puja.id}`} className="block">
              <h3 className="font-sans text-lg font-bold text-[#111111] leading-snug group-hover:text-[#E65100] transition">
                {puja.title}
              </h3>
            </Link>
            <p className="font-devanagari text-[13px] text-[#C62828] font-medium mt-0.5">
              {puja.hindiTitle}
            </p>
          </div>

          <div className="flex items-start gap-1.5 text-[13px] text-stone-600">
            <MapPin className="w-3.5 h-3.5 text-[#E65100] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-stone-800 leading-tight">{puja.temple}</p>
              <p className="text-[13px] text-stone-500">{location}</p>
            </div>
          </div>

          <p className="text-[13px] text-stone-600 line-clamp-2 leading-relaxed">
            {puja.description}
          </p>
        </div>

        <div className="pt-3 border-t border-stone-100 space-y-3">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-[13px] text-stone-500 block">Dakshina</span>
              <span className="text-lg font-bold text-[#111111]">
                ₹{startingPrice.toLocaleString("en-IN")}
              </span>
            </div>
            {puja.includesPrasad && (
              <span className="text-[13px] font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Prasad Included
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/pujas/${puja.id}`}
              className="min-h-[44px] py-2.5 px-3 rounded-[10px] font-semibold text-[14px] flex items-center justify-center bg-[#FFFFFF] hover:bg-[#FAF5EB] text-[#111111] border border-[#E5E5E5] hover:border-[#D9A441] transition"
            >
              Details
            </Link>
            <Link
              href={`/puja-booking?puja=${puja.id}`}
              className="min-h-[44px] py-2.5 px-3 rounded-[10px] font-semibold text-[15px] flex items-center justify-center gap-1.5 bg-[#E65100] hover:bg-[#BF360C] text-white transition"
            >
              <span>Book Puja</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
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

  const popularPujas = useMemo(
    () => ALL_PUJAS.filter((p) => POPULAR_PUJA_IDS.has(p.id)),
    []
  );

  const specialPujas = useMemo(
    () => ALL_PUJAS.filter((p) => SPECIAL_PUJA_IDS.has(p.id)),
    []
  );

  const recommendedPujas = useMemo(
    () =>
      ALL_PUJAS.filter(
        (p) => !POPULAR_PUJA_IDS.has(p.id) && !SPECIAL_PUJA_IDS.has(p.id)
      ).slice(0, 3),
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <Navbar />

      {/* Devotional Hero Banner Section */}
      <section className="relative bg-[#111111] text-white border-b border-[#E5E5E5] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <img
          src="/banner_puja_hero.jpg"
          alt="Vedic Puja Sanctum Altar"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <nav className="flex items-center justify-center gap-2 text-[13px] text-amber-200/80 font-medium">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#F5D77F] font-semibold">Sacred Pujas</span>
          </nav>

          <p className="font-devanagari text-[13px] sm:text-sm font-semibold text-amber-200">
            ॥ वैदिक पूजा एवं संकल्प सेवा ॥
          </p>

          <h1 className="font-sans text-[32px] sm:text-[44px] lg:text-[48px] font-bold text-white tracking-[-0.01em] leading-tight">
            Online Vedic Pujas Across Sacred Tirths
          </h1>

          <p className="text-sm sm:text-base text-stone-100 max-w-2xl mx-auto leading-relaxed">
            Book temple rituals performed in your family Gotra at Kashi, Ayodhya, Vrindavan, and Haridwar, with ritual video sharing and Prasad delivery where applicable.
          </p>

          {/* Search Console */}
          <div className="max-w-xl mx-auto pt-2">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Puja, Deity, or Temple (e.g. Rudrabhishek, Kashi, Ram Lalla)..."
                aria-label="Search Pujas by name, deity, or temple"
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-amber-200/40 bg-white text-sm text-[#111111] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#D9A441] shadow-md"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Connected Tirth & Prasad Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-[13px]">
            <Link
              href="/tirthas"
              className="text-amber-200 hover:text-white font-semibold underline underline-offset-4"
            >
              Explore Sacred Tirths
            </Link>
            <span className="text-amber-200/40">•</span>
            <Link
              href="/prasad"
              className="text-amber-200 hover:text-white font-semibold underline underline-offset-4"
            >
              Browse Temple Prasad
            </Link>
          </div>
        </div>
      </section>

      {/* Temple & Category Filter Bar */}
      <section className="bg-white border-b border-stone-200/80 py-3.5 px-4 sm:px-6 lg:px-8 shadow-2xs">
        <div className="max-w-7xl mx-auto space-y-2.5">
          {/* Temple Filters */}
          <div className="overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2 min-w-max">
              <span className="text-[13px] font-semibold text-stone-500 mr-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C62828]" /> Temple:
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
                    className={`inline-flex items-center gap-2 pl-2 pr-3 py-2 min-h-[40px] rounded-[8px] text-[13px] font-semibold transition border whitespace-nowrap ${
                      isActive
                        ? "bg-[#FFD21F] text-[#111111] border-[#D9A441]"
                        : "bg-[#FFFFFF] text-[#111111] hover:border-[#D9A441] border-[#E5E5E5]"
                    }`}
                  >
                    <img
                      src={dham.image}
                      alt={dham.label}
                      className="w-5 h-5 rounded-[4px] object-cover shrink-0 border border-[#E5E5E5]"
                    />
                    <span>{dham.label}</span>
                    <span
                      className={`text-[13px] px-1.5 py-0.5 rounded-[4px] ${
                        isActive ? "bg-[#111111]/10 text-[#111111]" : "bg-[#FAF5EB] text-[#555555]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Filters */}
          <div className="overflow-x-auto no-scrollbar pt-2 border-t border-stone-100">
            <div className="flex items-center gap-2 min-w-max">
              <span className="text-[13px] font-semibold text-stone-500 mr-1 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#E65100]" /> Category:
              </span>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-3 py-1.5 min-h-[38px] rounded-[8px] text-[13px] font-semibold transition whitespace-nowrap ${
                  activeCategory === "all"
                    ? "bg-[#FFD21F] text-[#111111]"
                    : "bg-[#FAF5EB] text-[#111111] hover:bg-[#E5E5E5]/50"
                }`}
              >
                All Categories ({ALL_PUJAS.length})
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
                    className={`px-3 py-1.5 min-h-[38px] rounded-[8px] text-[13px] font-semibold transition whitespace-nowrap ${
                      isActive
                        ? "bg-[#FFD21F] text-[#111111]"
                        : "bg-[#FAF5EB] text-[#111111] hover:bg-[#E5E5E5]/50"
                    }`}
                  >
                    {cat.title} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-12">
        {/* Curated Sections (shown when browsing unfiltered) */}
        {!isFiltering && (
          <>
            {/* Popular Pujas */}
            <section className="space-y-4">
              <div className="flex items-end justify-between border-b border-stone-200 pb-3">
                <div>
                  <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111]">
                    Popular Temple Pujas
                  </h2>
                  <p className="text-[13px] sm:text-sm text-stone-500 mt-0.5">
                    Frequently booked rituals across Kashi, Ayodhya, and Vrindavan.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {popularPujas.map((puja) => (
                  <PujaCard key={`pop-${puja.id}`} puja={puja} badgeLabel="Popular" />
                ))}
              </div>
            </section>

            {/* Special & Upcoming Pujas */}
            {specialPujas.length > 0 && (
              <section className="space-y-4">
                <div className="flex items-end justify-between border-b border-stone-200 pb-3">
                  <div>
                    <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111]">
                      Special & Auspicious Sevas
                    </h2>
                    <p className="text-[13px] sm:text-sm text-stone-500 mt-0.5">
                      Dedicated Deepdaan, Mahamrityunjaya Jaap, and Path rituals for upcoming tithis.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {specialPujas.map((puja) => (
                    <PujaCard key={`spec-${puja.id}`} puja={puja} badgeLabel="Special" />
                  ))}
                </div>
              </section>
            )}

            {/* Recommended Pujas */}
            <section className="space-y-4">
              <div className="flex items-end justify-between border-b border-stone-200 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#D9A441]" />
                  <div>
                    <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111]">
                      Recommended for Family Wellbeing
                    </h2>
                    <p className="text-[13px] sm:text-sm text-stone-500 mt-0.5">
                      Rituals suited for household harmony, health, and ancestral peace.
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedPujas.map((puja) => (
                  <PujaCard key={`rec-${puja.id}`} puja={puja} badgeLabel="Recommended" />
                ))}
              </div>
            </section>
          </>
        )}

        {/* Complete / Filtered Puja Directory */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div>
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111]">
                {isFiltering ? "Matching Pujas" : "All Sacred Vedic Pujas"}
              </h2>
              <p className="text-[13px] sm:text-sm text-stone-500 mt-0.5">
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
                className="text-[13px] font-semibold text-[#E65100] hover:underline"
              >
                Clear Filters
              </button>
            )}
          </div>

          {filteredPujas.length === 0 ? (
            <div className="text-center py-14 bg-white rounded-xl border border-stone-200 p-8 space-y-3 max-w-lg mx-auto">
              <Search className="w-8 h-8 text-stone-400 mx-auto" />
              <h3 className="font-sans text-lg font-bold text-[#111111]">
                No Pujas Matched Your Search
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-500">
                Try clearing the temple or category filter, or search with a different deity or temple name.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveDham("all");
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="px-5 py-2.5 min-h-[44px] rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] text-[14px] font-semibold transition"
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
        <section className="bg-[#FAF5EB] p-5 sm:p-6 rounded-xl border border-amber-200/90 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111]">
              Need Help Choosing the Right Puja?
            </h3>
            <p className="text-[13px] sm:text-sm text-stone-600 mt-0.5">
              Speak with our seva desk for guidance on Gotra Sankalp, dates, or specific temple rituals.
            </p>
          </div>
          <a
            href="tel:18008332847"
            className="px-4 py-2.5 rounded-lg bg-white border border-[#D9A441] text-[13px] font-semibold text-[#C62828] hover:bg-amber-50 transition whitespace-nowrap flex items-center gap-2 shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#E65100]" />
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
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center text-stone-600 text-sm font-sans">
          Loading Sacred Vedic Pujas...
        </div>
      }
    >
      <AllPujasContent />
    </Suspense>
  );
}
