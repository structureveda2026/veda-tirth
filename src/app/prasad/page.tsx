"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, Check, Flame, Landmark, MapPin, Package, Search, ShieldCheck, ShoppingBag, Truck, X } from "lucide-react";
import { FOUR_DHAMS } from "@/components/DhamSwitcher";
import { HelpBand, HowItWorks } from "@/components/home/HomeSections";
import Navbar from "@/components/Navbar";
import VedaLoader from "@/components/VedaLoader";
import VedicFooter from "@/components/VedicFooter";
import PincodeDeliveryBar from "@/components/PincodeDeliveryBar";
import { useCart } from "@/context/CartContext";
import { PrasadItem } from "@/data/tirthData";
import { usePrasadProducts } from "@/hooks/usePrasadProducts";
import {
  CompactPhotoHero,
  SectionShell,
  OrnateHeading,
  CardGridSkeleton,
  EmptyState,
  FAQAccordion,
  FAQItem,
  formatINR,
  inputBaseClass,
  cardBase,
  FilterPanel,
  chipClass,
  TrustStrip,
} from "@/components/page";

type SortOrder = "featured" | "price-asc" | "price-desc";

const PRASAD_FAQS: FAQItem[] = [
  {
    question: "How is temple prasad kept fresh during delivery?",
    answer:
      "Every prasad box is vacuum-sealed in food-grade packaging with oxygen absorbers shortly after consecration, preserving freshness without artificial preservatives.",
  },
  {
    question: "How long does delivery take across India?",
    answer:
      "Orders are dispatched via express air/surface courier and typically arrive within 2–5 business days depending on your pincode.",
  },
  {
    question: "What comes inside a sacred prasad box?",
    answer:
      "Each box includes the main temple prasad along with sacred accompaniments such as Gangajal, Chandan, or Raksha Sutra as listed on the product page.",
  },
];

function PrasadStoreContent() {
  const { products, isLoading } = usePrasadProducts();
  const { addToCart } = useCart();

  const destination = useSearchParams().get("destination");
  const [activeDham, setActiveDham] = useState<string>(() =>
    FOUR_DHAMS.find((dham) => dham.id === destination)?.id ?? "all"
  );

  // Honour ?destination=kashi links from the navbar and footer
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOrder>("featured");
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchDham = activeDham === "all" || item.destination === activeDham;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.templeName.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q);
      return matchDham && matchQuery;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, activeDham, searchQuery, sortBy]);

  const handleAdd = (item: PrasadItem) => {
    addToCart(item, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const dhamCount = (id: string) => products.filter((p) => p.destination === id).length;

  return (
    <main id="main-content" className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12]">
      <Navbar />

      <CompactPhotoHero
        headingId="prasad-heading"
        imageSrc="/banner_prasad_hero.jpg"
        title="Temple Prasad"
        description="Offered at the altar, vacuum-sealed, and delivered home from Kashi Vishwanath, Ayodhya Ram Mandir, Banke Bihari, and Har Ki Pauri."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Prasad", href: "/prasad" },
        ]}
      />

      <PincodeDeliveryBar />

      <FilterPanel overlap={false}>
        <div className="grid grid-cols-[1fr_132px] sm:grid-cols-[1fr_200px] gap-2.5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#6B5A4A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prasad"
              aria-label="Search prasad"
              className={`${inputBaseClass} pl-10 pr-10 [&::-webkit-search-cancel-button]:appearance-none`}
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
            <label htmlFor="prasad-sort" className="sr-only">Sort prasad</label>
            <select
              id="prasad-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOrder)}
              className={`${inputBaseClass} text-sm font-medium`}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter prasad by Dham">
          {[{ id: "all", label: "All Dhams" }, ...FOUR_DHAMS].map((dham) => {
            const active = activeDham === dham.id;
            const count = dham.id === "all" ? products.length : dhamCount(dham.id);
            if (!isLoading && dham.id !== "all" && count === 0) return null;
            return (
              <button key={dham.id} type="button" className={chipClass(active)} aria-pressed={active} onClick={() => setActiveDham(dham.id)}>
                {dham.label} {!isLoading && <span>({count})</span>}
              </button>
            );
          })}
        </div>
      </FilterPanel>

      <SectionShell className="flex-1">
        <OrnateHeading
          title={activeDham === "all" ? "Popular Prasad" : `Prasad from ${FOUR_DHAMS.find((d) => d.id === activeDham)?.label}`}
          subtitle={isLoading && products.length === 0 ? "Loading available prasad…" : `${filteredProducts.length} ${filteredProducts.length === 1 ? "item" : "items"}`}
        />

        {isLoading && products.length === 0 ? (
          <CardGridSkeleton count={8} cols={4} />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No prasad found"
            description="Try another Dham or search with a different word."
            actionLabel="Show all prasad"
            onAction={() => {
              setActiveDham("all");
              setSearchQuery("");
            }}
          />
        ) : (
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${filteredProducts.length <= 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-3 sm:gap-5`}>
            {filteredProducts.map((item) => {
              const isAdded = addedId === item.id;
              const off =
                item.originalPrice > item.price ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100) : 0;
              return (
                <article key={item.id} className={`${cardBase} overflow-hidden flex flex-row sm:flex-col group`}>
                  <Link href={`/prasad/${item.slug}`} className="relative w-[32%] shrink-0 sm:w-full sm:h-44 bg-[#FBEFD6] overflow-hidden block" tabIndex={-1} aria-hidden="true">
                    <Image
                      src={item.images[0]}
                      alt=""
                      fill
                      unoptimized={!item.images[0].startsWith("/") && !item.images[0].includes("res.cloudinary.com")}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 32vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                    />
                    {off > 0 && (
                      <span className="absolute top-2 left-2 rounded-full bg-[#7E0F15] px-2 py-0.5 text-xs font-semibold text-white">
                        Save {off}%
                      </span>
                    )}
                    {item.packageWeight && (
                      <span className="hidden sm:block absolute top-2 right-2 rounded-full bg-[#FFFBF3]/95 px-2 py-0.5 text-xs font-semibold text-[#7E0F15]">
                        {item.packageWeight}
                      </span>
                    )}
                  </Link>

                  <div className="min-w-0 p-3 sm:p-3.5 flex flex-col flex-1">
                    <p className="text-sm text-[#6B5A4A] flex items-start gap-1 min-w-0">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-[#B8893A]" aria-hidden="true" />
                      <span className="break-words">{item.templeName}</span>
                    </p>
                    <h3 className="mt-1 text-sm sm:text-[15px] font-bold text-[#2A1A12] leading-snug line-clamp-2">
                      <Link href={`/prasad/${item.slug}`} className="hover:text-[#7E0F15] focus-visible:outline-none focus-visible:underline">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="hidden sm:block mt-1 text-sm text-[#5A4634] leading-snug line-clamp-2">{item.shortDesc}</p>

                    <div className="mt-auto pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base sm:text-lg font-bold text-[#7E0F15] tabular-nums">{formatINR(item.price)}</span>
                        {off > 0 && (
                          <span className="text-xs text-[#6B5A4A] line-through tabular-nums">{formatINR(item.originalPrice)}</span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAdd(item)}
                        disabled={!item.inStock}
                        className="min-h-[44px] px-3.5 rounded-lg bg-[#7E0F15] hover:bg-[#5A0A0F] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Added
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                            {item.inStock ? "Add to Cart" : "Out of Stock"}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </SectionShell>


      <TrustStrip
        items={[
          { icon: Landmark, title: "Temple Consecrated", desc: "Offered at the altar first" },
          { icon: ShieldCheck, title: "Vacuum-Sealed", desc: "Food-grade, no preservatives" },
          { icon: Truck, title: "Pan-India Delivery", desc: "Usually 2–5 business days" },
          { icon: BadgeCheck, title: "Pure & Authentic", desc: "Sourced from the temple" },
        ]}
      />
      <HowItWorks
        title="How Prasad Reaches You"
        showLinks={false}
        steps={[
          { title: "Choose Prasad", desc: "Pick a box from your Dham", icon: ShoppingBag },
          { title: "Offered at Altar", desc: "Consecrated by temple pujaris", icon: Flame },
          { title: "Sealed & Packed", desc: "Vacuum-sealed for freshness", icon: Package },
          { title: "Delivered Home", desc: "Tracked to your doorstep", icon: Truck },
        ]}
      />

      <SectionShell tint>
        <OrnateHeading title="Prasad Delivery FAQs" />
        <div className="max-w-3xl mx-auto">
          <FAQAccordion items={PRASAD_FAQS} includeJsonLd />
        </div>
      </SectionShell>

      <HelpBand title="Questions about your prasad order?" subtitle="Our seva desk can help with delivery, gifting and bulk orders." />

      <VedicFooter />

    </main>
  );
}

export default function PrasadStorePage() {
  return (
    <Suspense fallback={<VedaLoader fullPage label="Loading sacred prasad..." />}>
      <PrasadStoreContent />
    </Suspense>
  );
}
