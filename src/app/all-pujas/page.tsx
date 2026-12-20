"use client";

import React, { useState, useMemo, Suspense } from "react";
import {
  Flame,
  Phone,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { ALL_PUJAS, PUJA_CATEGORIES, getPujaStartingDakshina } from "@/data/pujaData";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  PageHero,
  EmptyState,
  CardGridSkeleton,
  SectionShell,
  OrnateHeading,
  inputBaseClass,
} from "@/components/page";
import { PujaCard } from "@/components/puja/PujaCard";

const DHAM_OPTIONS = [
  { id: "all", label: "All Dhams" },
  { id: "kashi", label: "Kashi" },
  { id: "ayodhya", label: "Ayodhya" },
  { id: "vrindavan", label: "Vrindavan" },
  { id: "haridwar", label: "Haridwar" },
];

type SortKey = "featured" | "price-asc" | "price-desc";

function AllPujasContent() {
  const [activeDham, setActiveDham] = useState<string>("all");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  const isFiltering =
    activeDham !== "all" || activeCategory !== "all" || searchQuery.trim().length > 0;

  const filteredPujas = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = ALL_PUJAS.filter((puja) => {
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

    if (sortBy === "price-asc") {
      return [...list].sort(
        (a, b) => getPujaStartingDakshina(a) - getPujaStartingDakshina(b)
      );
    }
    if (sortBy === "price-desc") {
      return [...list].sort(
        (a, b) => getPujaStartingDakshina(b) - getPujaStartingDakshina(a)
      );
    }
    return list;
  }, [activeDham, activeCategory, searchQuery, sortBy]);

  const clearAll = () => {
    setActiveDham("all");
    setActiveCategory("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Online Vedic Pujas Across Tirths"
        hindiEyebrow="॥ वैदिक पूजा एवं गोत्र संकल्प ॥"
        description="Book temple rituals performed in your family Gotra at Kashi, Ayodhya, Vrindavan, and Haridwar, with ritual video and prasad."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pujas", href: "/all-pujas" },
        ]}
        imageSrc="/banner_puja_hero.jpg"
        imageAlt="Vedic Puja Sanctum Altar"
      />

      {/* Search & Filter Controls */}
      <section className="bg-[#FBEFD6] border-b border-[#F1DDBB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-xl">
              <Search
                className="w-4 h-4 text-[#6B5A4A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by puja, deity, or temple..."
                aria-label="Search pujas by name, deity, or temple"
                className={`${inputBaseClass} pl-10 pr-10`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-[#6B5A4A] hover:text-[#7E0F15]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {/* Mobile Filter Sheet Trigger */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="md:hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-[10px] border border-[#E3D3B3] bg-white text-sm font-semibold text-[#7E0F15]"
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span>Filters</span>
                {(activeDham !== "all" || activeCategory !== "all") && (
                  <span className="w-2 h-2 rounded-full bg-[#7E0F15]" />
                )}
              </button>

              <label htmlFor="puja-sort" className="sr-only">
                Sort pujas
              </label>
              <select
                id="puja-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className={`${inputBaseClass} w-auto min-w-[165px] text-sm font-medium`}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Desktop Dham & Category Filters */}
          <div className="hidden md:flex flex-col gap-2.5 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#6B5A4A] mr-1">
                Tirtha:
              </span>
              {DHAM_OPTIONS.map((dham) => {
                const active = activeDham === dham.id;
                const count =
                  dham.id === "all"
                    ? ALL_PUJAS.length
                    : ALL_PUJAS.filter((p) => p.destination === dham.id).length;
                return (
                  <button
                    key={dham.id}
                    type="button"
                    onClick={() => setActiveDham(dham.id)}
                    className={`min-h-[38px] px-3.5 rounded-full text-sm font-semibold border transition-colors ${
                      active
                        ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                        : "bg-white text-[#2A1A12] border-[#E3D3B3] hover:border-[#B8893A]"
                    }`}
                  >
                    {dham.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto veda-noscroll pb-0.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#6B5A4A] shrink-0 flex items-center gap-1 mr-1">
                <Flame className="w-3.5 h-3.5 text-[#7E0F15]" aria-hidden="true" />
                Purpose:
              </span>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`min-h-[36px] px-3 rounded-full text-sm font-medium border whitespace-nowrap transition-colors ${
                  activeCategory === "all"
                    ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                    : "bg-white text-[#2A1A12] border-[#E3D3B3] hover:border-[#B8893A]"
                }`}
              >
                All ({ALL_PUJAS.length})
              </button>
              {PUJA_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.slug;
                const count = ALL_PUJAS.filter(
                  (p) => p.categorySlug === cat.slug || p.category === cat.slug
                ).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`min-h-[36px] px-3 rounded-full text-sm font-medium border whitespace-nowrap transition-colors ${
                      active
                        ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                        : "bg-white text-[#2A1A12] border-[#E3D3B3] hover:border-[#B8893A]"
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

      {/* Mobile Bottom Sheet for Filters */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex flex-col justify-end bg-[#2A1A12]/50"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Pujas"
        >
          <div className="bg-[#FFF9EF] rounded-t-[20px] border-t border-[#E3D3B3] p-5 max-h-[82vh] overflow-y-auto space-y-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between">
              <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">Filter Pujas</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#E3D3B3] bg-white text-[#2A1A12]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#2A1A12]">Select Tirtha</p>
              <div className="flex flex-wrap gap-2">
                {DHAM_OPTIONS.map((dham) => (
                  <button
                    key={dham.id}
                    type="button"
                    onClick={() => setActiveDham(dham.id)}
                    className={`min-h-[40px] px-3.5 rounded-full text-sm font-semibold border ${
                      activeDham === dham.id
                        ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                        : "bg-white text-[#2A1A12] border-[#E3D3B3]"
                    }`}
                  >
                    {dham.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#2A1A12]">Purpose / Category</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  className={`min-h-[40px] px-3.5 rounded-full text-sm font-medium border ${
                    activeCategory === "all"
                      ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                      : "bg-white text-[#2A1A12] border-[#E3D3B3]"
                  }`}
                >
                  All
                </button>
                {PUJA_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`min-h-[40px] px-3.5 rounded-full text-sm font-medium border ${
                      activeCategory === cat.slug
                        ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                        : "bg-white text-[#2A1A12] border-[#E3D3B3]"
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  clearAll();
                  setMobileFiltersOpen(false);
                }}
                className="min-h-[46px] rounded-full border border-[#E3D3B3] bg-white text-sm font-semibold text-[#2A1A12]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="min-h-[46px] rounded-full bg-[#7E0F15] text-white text-sm font-semibold"
              >
                Show {filteredPujas.length} Pujas
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results Grid */}
      <SectionShell className="flex-1">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="font-veda-serif text-2xl md:text-3xl font-bold text-[#7E0F15]">
              {isFiltering ? "Matching Pujas" : "All Vedic Pujas"}
            </h2>
            <p className="text-sm text-[#6B5A4A] mt-0.5">
              Showing {filteredPujas.length} {filteredPujas.length === 1 ? "puja" : "pujas"}
            </p>
          </div>
          {isFiltering && (
            <button
              type="button"
              onClick={clearAll}
              className="min-h-[44px] px-3 text-sm font-semibold text-[#7E0F15] hover:underline underline-offset-4"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredPujas.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No Pujas Matched Your Search"
            description="Try clearing the temple or category filter, or search with a different deity or temple name."
            actionLabel="Show All Pujas"
            onAction={clearAll}
          />
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {(showAll ? filteredPujas : filteredPujas.slice(0, 8)).map((puja) => (
                <PujaCard key={puja.id} puja={puja} />
              ))}
            </div>
            {!showAll && filteredPujas.length > 8 && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="min-h-[46px] px-6 rounded-full border border-[#7E0F15]/40 bg-white hover:bg-[#FBEFD6] text-[#7E0F15] font-semibold text-[15px] transition-colors"
                >
                  Show more ({filteredPujas.length - 8} more)
                </button>
              </div>
            )}
          </div>
        )}
      </SectionShell>

      {/* Help Band */}
      <SectionShell tint>
        <OrnateHeading
          title="Need help choosing the right Puja?"
          subtitle="Speak with our seva desk for Gotra Sankalp, auspicious dates, or temple guidance."
        />
        <a
          href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
          className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[15px] font-semibold transition-colors"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
        </a>
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}

export default function AllPujasPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFF9EF] p-6 max-w-7xl mx-auto">
          <CardGridSkeleton count={8} cols={4} />
        </div>
      }
    >
      <AllPujasContent />
    </Suspense>
  );
}
