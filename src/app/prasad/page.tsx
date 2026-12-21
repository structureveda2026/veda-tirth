"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Check, MapPin, Package, Search, ShoppingBag, X } from "lucide-react";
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
  VedaBadge,
  formatINR,
  inputBaseClass,
  cardBase,
} from "@/components/page";

const DHAM_TABS = [
  { id: "all", label: "All Temples" },
  { id: "kashi", label: "Kashi" },
  { id: "ayodhya", label: "Ayodhya" },
  { id: "vrindavan", label: "Vrindavan" },
  { id: "haridwar", label: "Haridwar" },
];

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

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Sacred Temple Prasad Store"
        hindiEyebrow="॥ पावन मंदिर महाप्रसाद ॥"
        description="Vacuum-sealed, consecrated prasad from Kashi Vishwanath, Ayodhya Ram Mandir, and Vrindavan delivered to your doorstep."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Prasad", href: "/prasad" },
        ]}
        imageSrc="/banner_prasad_hero.jpg"
        imageAlt="Consecrated Temple Prasad Thali"
      />

      <PincodeDeliveryBar />

      {/* Filters & Search */}
      <section className="bg-[#FFF9EF] border-b border-[#F1DDBB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto veda-noscroll">
            {DHAM_TABS.map((tab) => {
              const active = activeDham === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDham(tab.id)}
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

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#6B5A4A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search prasad..."
                aria-label="Search prasad"
                className={`${inputBaseClass} pl-10 pr-8`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6B5A4A] hover:text-[#7E0F15] p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <label htmlFor="prasad-sort" className="sr-only">
              Sort prasad
            </label>
            <select
              id="prasad-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOrder)}
              className={`${inputBaseClass} w-auto text-sm font-medium`}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid (2 cols mobile, 4 cols desktop) */}
      <SectionShell className="flex-1">
        <OrnateHeading
          title="Consecrated Prasad Boxes"
          subtitle={`Showing ${filteredProducts.length} ${
            filteredProducts.length === 1 ? "item" : "items"
          }`}
        />

        {isLoading && products.length === 0 ? (
          <CardGridSkeleton count={8} cols={4} />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No Prasad Found"
            description="Try clearing the temple filter or searching with another keyword."
            actionLabel="Show All Prasad"
            onAction={() => {
              setActiveDham("all");
              setSearchQuery("");
            }}
          />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((item) => {
              const isAdded = addedId === item.id;
              return (
                <article
                  key={item.id}
                  className={`${cardBase} bg-white overflow-hidden flex flex-col justify-between group`}
                >
                  <div>
                    <Link
                      href={`/prasad/${item.slug}`}
                      className="relative aspect-[4/3] bg-[#FBEFD6] overflow-hidden block"
                    >
                      <img
                        src={item.images[0]}
                        alt={`${item.name} from ${item.templeName}`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="hidden sm:block absolute top-2.5 left-2.5">
                        <VedaBadge tone="parchment">{item.packageWeight}</VedaBadge>
                      </div>
                    </Link>

                    <div className="p-3 sm:p-4 space-y-1.5">
                      <Link href={`/prasad/${item.slug}`} className="block">
                        <h3 className="font-veda-serif text-sm sm:text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15] transition-colors line-clamp-2">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-xs font-medium text-[#7E0F15] flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.templeName}</span>
                      </p>
                      <p className="hidden sm:block text-sm text-[#6B5A4A] line-clamp-2">
                        {item.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 pt-2.5 border-t border-[#F1DDBB] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base sm:text-lg font-bold text-[#7E0F15] tabular-nums">
                        {formatINR(item.price)}
                      </span>
                      {item.originalPrice > item.price && (
                        <span className="text-xs text-[#6B5A4A] line-through tabular-nums">
                          {formatINR(item.originalPrice)}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      disabled={!item.inStock}
                      className="min-h-[40px] px-3.5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{item.inStock ? "Add to Cart" : "Out of Stock"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </SectionShell>

      {/* FAQs */}
      <SectionShell tint>
        <OrnateHeading title="Prasad Delivery FAQs" />
        <div className="max-w-3xl">
          <FAQAccordion items={PRASAD_FAQS} includeJsonLd />
        </div>
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
