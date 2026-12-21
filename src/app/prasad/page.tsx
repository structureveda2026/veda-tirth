"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { BadgeCheck, Check, Flame, Landmark, MapPin, Package, Search, ShieldCheck, ShoppingBag, Truck, X } from "lucide-react";
import { FOUR_DHAMS } from "@/components/DhamSwitcher";
import { HelpBand, HowItWorks } from "@/components/home/HomeSections";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import PincodeDeliveryBar from "@/components/PincodeDeliveryBar";
import { useCart } from "@/context/CartContext";
import { PrasadItem } from "@/data/tirthData";
import { usePrasadProducts } from "@/hooks/usePrasadProducts";
import {
  PageHero,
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

export default function PrasadStorePage() {
  const { products, isLoading } = usePrasadProducts();
  const { addToCart, setIsCartOpen } = useCart();

  const [activeDham, setActiveDham] = useState<string>("all");

  // Honour ?destination=kashi links from the navbar and footer
  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get("destination");
    if (d && ["kashi", "ayodhya", "vrindavan", "haridwar"].includes(d)) setActiveDham(d);
  }, []);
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
    toast.success(`${item.name} added to your Thali`);
    setTimeout(() => setAddedId(null), 1500);
    setIsCartOpen(true);
  };

  const dhamCount = (id: string) => products.filter((p) => p.destination === id).length;

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12]">
      <Navbar />

      <PageHero
        eyebrow="Temple Prasad"
        title="Sacred Prasad from the Holy Dhams"
        description="Offered at the altar, vacuum-sealed and delivered home from Kashi Vishwanath, Ayodhya Ram Mandir, Banke Bihari and Har Ki Pauri."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Prasad", href: "/prasad" },
        ]}
        imageSrc="/banner_prasad_hero.jpg"
        imageAlt="Consecrated temple prasad thali"
      />

      <FilterPanel>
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
              placeholder="Search prasad or temple…"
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
      </FilterPanel>

      {/* Shop by Dham */}
      <SectionShell className="!pb-0">
        <OrnateHeading title="Prasad by Dham" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4" role="group" aria-label="Filter prasad by Dham">
          <button
            type="button"
            onClick={() => setActiveDham("all")}
            aria-pressed={activeDham === "all"}
            className={`col-span-2 sm:col-span-1 flex flex-col items-center justify-center gap-1 rounded-xl border p-4 min-h-[96px] transition-all ${
              activeDham === "all"
                ? "border-[#7E0F15] bg-[#7E0F15] text-white shadow-[0_8px_20px_rgba(126,15,21,0.25)]"
                : "border-[#EBD7B0] bg-[#FFFBF3] text-[#7E0F15] hover:border-[#D9A441]"
            }`}
          >
            <Package className="w-6 h-6" aria-hidden="true" />
            <span className="font-veda-serif text-base sm:text-lg font-bold">All Prasad</span>
            <span className={`text-xs ${activeDham === "all" ? "text-white/80" : "text-[#6B5A4A]"}`}>{products.length} {products.length === 1 ? "item" : "items"}</span>
          </button>
          {FOUR_DHAMS.map((d) => {
            const active = activeDham === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveDham(d.id)}
                aria-pressed={active}
                className={`group relative overflow-hidden rounded-xl border text-left transition-all ${
                  active ? "border-[#7E0F15] ring-2 ring-[#7E0F15] ring-offset-2 ring-offset-[#FFF8EC]" : "border-[#EBD7B0] hover:border-[#D9A441]"
                }`}
              >
                <img src={d.image} alt="" loading="lazy" className="h-[96px] sm:h-[110px] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#3A0609]/85 via-[#3A0609]/20 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-2 left-3 right-3">
                  <span className="block font-veda-serif text-base sm:text-lg font-bold text-white leading-tight">{d.label}</span>
                  <span className="block text-xs text-white/85">{dhamCount(d.id)} {dhamCount(d.id) === 1 ? "item" : "items"}</span>
                </span>
              </button>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell className="flex-1">
        <OrnateHeading
          title={activeDham === "all" ? "Popular Prasad" : `Prasad from ${FOUR_DHAMS.find((d) => d.id === activeDham)?.label}`}
          subtitle={`${filteredProducts.length} ${filteredProducts.length === 1 ? "item" : "items"}`}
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
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((item) => {
              const isAdded = addedId === item.id;
              const off =
                item.originalPrice > item.price ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100) : 0;
              return (
                <article key={item.id} className={`${cardBase} overflow-hidden flex flex-col group`}>
                  <Link href={`/prasad/${item.slug}`} className="relative h-32 sm:h-44 bg-[#FBEFD6] overflow-hidden block" tabIndex={-1} aria-hidden="true">
                    <img
                      src={item.images[0]}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {off > 0 && (
                      <span className="absolute top-2 left-2 rounded-full bg-[#7E0F15] px-2 py-0.5 text-[11px] sm:text-xs font-semibold text-white">
                        Save {off}%
                      </span>
                    )}
                    {item.packageWeight && (
                      <span className="hidden sm:block absolute top-2 right-2 rounded-full bg-[#FFFBF3]/95 px-2 py-0.5 text-xs font-semibold text-[#7E0F15]">
                        {item.packageWeight}
                      </span>
                    )}
                  </Link>

                  <div className="p-3 sm:p-3.5 flex flex-col flex-1">
                    <p className="text-[11px] sm:text-xs text-[#6B5A4A] flex items-center gap-1 min-w-0">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-[#B8893A]" aria-hidden="true" />
                      <span className="truncate">{item.templeName}</span>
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
                          <span className="text-xs text-[#8A7864] line-through tabular-nums">{formatINR(item.originalPrice)}</span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAdd(item)}
                        disabled={!item.inStock}
                        className="min-h-[38px] px-3.5 rounded-lg bg-[#7E0F15] hover:bg-[#5A0A0F] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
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

      <PincodeDeliveryBar />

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
      <CartDrawer />
    </main>
  );
}
