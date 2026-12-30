"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Flame, Package, ScrollText, Search, ShieldCheck, Video, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { PUJA_CATEGORIES, getPujaStartingDakshina } from "@/data/pujaData";
import { usePujas } from "@/hooks/usePujas";
import {
  PageHero,
  EmptyState,
  CardGridSkeleton,
  SectionShell,
  FilterPanel,
  TrustStrip,
  chipClass,
} from "@/components/page";
import { HelpBand, HowItWorks } from "@/components/home/HomeSections";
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
  const { pujas: allPujas } = usePujas();
  const destination = useSearchParams().get("destination");
  const [activeDham, setActiveDham] = useState(() =>
    DHAM_OPTIONS.find((dham) => dham.id === destination)?.id ?? "all"
  );
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [showAll, setShowAll] = useState<boolean>(false);

  const dhamLabel = DHAM_OPTIONS.find((dham) => dham.id === activeDham)?.label;
  const categoryLabel = PUJA_CATEGORIES.find((category) => category.slug === activeCategory)?.title;
  const isFiltering = activeDham !== "all" || activeCategory !== "all" || Boolean(searchQuery.trim());

  const filteredPujas = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = allPujas.filter((puja) => {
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
  }, [allPujas, activeDham, activeCategory, searchQuery, sortBy]);

  const clearAll = () => {
    setActiveDham("all");
    setActiveCategory("all");
    setSearchQuery("");
    setSortBy("featured");
    setShowAll(false);
  };

  const selectCls =
    "h-11 w-full rounded-lg border border-[#EBD7B0] bg-white px-3 text-sm font-medium text-[#2A1A12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]";

  return (
    <main id="main-content" className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Find a puja"
        description="Book authentic Vedic pujas in your family Gotra at Kashi, Ayodhya, Vrindavan, and Haridwar."
        imageSrc="/banner_all_pujas_hero.jpg"
        imageAlt="Sacred Vedic temple courtyard with lit brass diya, copper kalash, marigold and lotus flowers"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "All Pujas", href: "/all-pujas" },
        ]}
      />

      <FilterPanel>
        <div className="grid grid-cols-2 lg:grid-cols-[1fr_200px_200px] items-end gap-2 sm:gap-2.5">
          <div className="relative col-span-2 lg:col-span-1">
            <Search
              className="w-4 h-4 text-[#6B5A4A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search puja, deity or temple…"
              aria-label="Search pujas by name, deity, or temple"
              className="h-11 w-full rounded-lg border border-[#EBD7B0] bg-white pl-10 pr-10 text-sm text-[#2A1A12] placeholder:text-[#8A7864] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] [&::-webkit-search-cancel-button]:appearance-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-[#6B5A4A] hover:text-[#7E0F15]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div>
            <label htmlFor="puja-dham" className="sr-only sm:not-sr-only sm:mb-1 sm:block text-sm font-semibold">Temple destination</label>
            <select id="puja-dham" value={activeDham} onChange={(e) => setActiveDham(e.target.value)} className={selectCls}>
              {DHAM_OPTIONS.map((d) => {
                const count = d.id === "all" ? allPujas.length : allPujas.filter((p) => p.destination === d.id).length;
                return (
                  <option key={d.id} value={d.id}>
                    {d.label} ({count})
                  </option>
                );
              })}
            </select>
          </div>
          <div>
            <label htmlFor="puja-sort" className="sr-only sm:not-sr-only sm:mb-1 sm:block text-sm font-semibold">Sort pujas</label>
            <select id="puja-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value as SortKey)} className={selectCls}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
        {(activeDham !== "all" || categoryLabel) && (
          <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Applied filters">
            {activeDham !== "all" && (
              <button type="button" className={chipClass(true)} onClick={() => setActiveDham("all")} aria-label={`Remove ${dhamLabel} filter`}>
                {dhamLabel}<X className="size-4" aria-hidden="true" />
              </button>
            )}
            {categoryLabel && (
              <button type="button" className={chipClass(true)} onClick={() => setActiveCategory("all")} aria-label={`Remove ${categoryLabel} filter`}>
                {categoryLabel}<X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        <div className="mt-2 sm:mt-3 -mx-2.5 sm:mx-0 px-2.5 sm:px-0 flex items-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap veda-noscroll [mask-image:linear-gradient(to_right,black_90%,transparent)] sm:[mask-image:none]" role="group" aria-label="Filter by purpose">
          <button type="button" onClick={() => setActiveCategory("all")} aria-pressed={activeCategory === "all"} className={chipClass(activeCategory === "all")}>
            <Flame className="w-4 h-4" aria-hidden="true" />
            All Pujas
          </button>
          {PUJA_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              aria-pressed={activeCategory === cat.slug}
              className={chipClass(activeCategory === cat.slug)}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </FilterPanel>

      <SectionShell className="flex-1">
        <div className="flex items-center justify-between gap-4 mb-4" aria-live="polite">
          <p className="text-sm text-[#5A4634]">
            Showing <strong className="text-[#2A1A12]">{filteredPujas.length}</strong>{" "}
            {filteredPujas.length === 1 ? "puja" : "pujas"}
            {activeDham !== "all" && ` in ${DHAM_OPTIONS.find((d) => d.id === activeDham)?.label}`}
          </p>
          {isFiltering && (
            <button
              type="button"
              onClick={clearAll}
              className="min-h-[40px] px-2 text-sm font-semibold text-[#7E0F15] hover:underline underline-offset-4"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredPujas.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No pujas match your search"
            description="Try another Dham or purpose, or search by a deity or temple name."
            actionLabel="Show all pujas"
            onAction={clearAll}
          />
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
              {(showAll ? filteredPujas : filteredPujas.slice(0, 12)).map((puja) => (
                <PujaCard key={puja.id} puja={puja} compactOnMobile />
              ))}
            </div>
            {!showAll && filteredPujas.length > 12 && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="min-h-[46px] px-6 rounded-full border border-[#7E0F15]/40 bg-[#FFFBF3] hover:bg-[#FBEFD6] text-[#7E0F15] font-semibold text-sm transition-colors"
                >
                  Show {filteredPujas.length - 12} more pujas
                </button>
              </div>
            )}
          </div>
        )}
      </SectionShell>

      <TrustStrip
        items={[
          { icon: ShieldCheck, title: "Verified Pandits", desc: "Temple-appointed acharyas" },
          { icon: ScrollText, title: "Gotra Sankalp", desc: "Performed in your name" },
          { icon: Video, title: "Ritual Video", desc: "Shared on WhatsApp" },
          { icon: Package, title: "Prasad at Home", desc: "Delivered across India" },
        ]}
      />
      <HowItWorks showLinks={false} />
      <HelpBand />

      <VedicFooter />

    </main>
  );
}

export default function AllPujasPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFF8EC] p-6 max-w-[1240px] mx-auto">
          <CardGridSkeleton count={8} cols={4} />
        </div>
      }
    >
      <AllPujasContent />
    </Suspense>
  );
}
