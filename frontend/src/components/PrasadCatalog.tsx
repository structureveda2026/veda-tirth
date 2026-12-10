"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PrasadItem } from "@/data/tirthData";
import { usePrasadProducts } from "@/hooks/usePrasadProducts";
import { useCart } from "@/context/CartContext";
import {
  MapPin,
  ShoppingBag,
  Check,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import DhamSwitcher from "@/components/DhamSwitcher";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface PrasadCatalogProps {
  selectedDestination?: string;
  onDestinationChange?: (dest: string) => void;
  limit?: number;
}

const DESTINATION_TABS = [
  { id: "all", label: "All", image: "/hero_consecrated_prasad_thali.jpg" },
  { id: "kashi", label: "Kashi", image: "/hero_kashi_temple.jpg" },
  { id: "ayodhya", label: "Ayodhya", image: "/hero_ayodhya_ram_mandir_altar.jpg" },
  { id: "vrindavan", label: "Vrindavan", image: "/hero_vrindavan_banke_bihari_altar.jpg" },
  { id: "haridwar", label: "Haridwar", image: "/hero_haridwar_ganga_aarti_altar.jpg" },
];

export default function PrasadCatalog({
  selectedDestination = "all",
  onDestinationChange,
  limit,
}: PrasadCatalogProps) {
  const { addToCart } = useCart();
  const { products } = usePrasadProducts();
  const [activeTab, setActiveTab] = useState<string>(selectedDestination);
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (onDestinationChange) {
      onDestinationChange(tab);
    }
  };

  const filteredProducts =
    activeTab === "all"
      ? products
      : products.filter((p) => p.destination === activeTab);

  const displayedProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  const handleAddToCart = (product: PrasadItem) => {
    addToCart(product, 1);
    setAddedAnimationId(product.id);
    toast.success(`${product.name} added to Thali`);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1500);
  };

  return (
    <section
      id="prasad-store"
      className={cn(
        "py-10 sm:py-12 border-t border-[#EAEAEA] relative overflow-hidden",
        limit ? "bg-[#FFF8DB]" : "bg-[#FFFFFF]"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-7 gap-4 border-b border-[#EAEAEA] pb-5">
          <div className="space-y-1.5">
            <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold text-[#111111] tracking-[-0.01em]">
              Tirth Prasad
            </h2>
            <p className="text-[#555555] text-[16px] leading-[26px] max-w-lg">
              Hygienically prepared in pure Desi Cow Ghee, offered at the altar, and vacuum-sealed.
            </p>
          </div>

          {limit ? (
            <Link
              href="/prasad"
              className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#111111] hover:underline transition min-h-[44px] shrink-0"
            >
              <span>Explore All Prasad</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : null}

          {/* Filter Tabs (DhamSwitcher) */}
          <DhamSwitcher
            selected={activeTab}
            onSelect={handleTabChange}
            allLabel="All"
            counts={{
              all: products.length,
              kashi: products.filter((p) => p.destination === "kashi").length,
              ayodhya: products.filter((p) => p.destination === "ayodhya").length,
              vrindavan: products.filter((p) => p.destination === "vrindavan").length,
              haridwar: products.filter((p) => p.destination === "haridwar").length,
            }}
          />
        </div>

        {/* Product Grid — horizontal snap-scroll on mobile when limit is set */}
        <div
          className={
            limit
              ? "flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:pb-0"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          }
        >
          {displayedProducts.map((product) => {
            const isAdded = addedAnimationId === product.id;
            const discountPercent = Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) * 100
            );
            return (
              <div
                key={product.id}
                id={`prasad-${product.slug || product.id}`}
                className={cn(
                  "group relative bg-[#FFFFFF] rounded-[12px] overflow-hidden border border-[#EAEAEA] hover:border-[#D9A441] transition-all duration-200 shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_18px_rgba(17,17,17,0.08)] flex flex-col justify-between",
                  limit && "w-[82vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
                )}
              >
                {/* Top Image (max 1 badge) */}
                <Link
                  href={`/prasad/${product.slug}`}
                  className="block relative h-44 sm:h-48 overflow-hidden bg-[#FFFFFF]"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {product.badge && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center text-[14px] leading-[20px] font-semibold bg-[#FFFFFF] text-[#111111] border border-[#E5E5E5] px-2.5 py-0.5 rounded-[6px]">
                        {product.badge}
                      </span>
                    </div>
                  )}
                </Link>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <p className="text-[14px] leading-[1.5] font-normal text-[#555555] truncate flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#555555] shrink-0" />
                      <span className="truncate">{product.templeName}</span>
                    </p>

                    <Link href={`/prasad/${product.slug}`} className="block group/title">
                      <h3 className="font-sans text-[17px] sm:text-[18px] leading-[1.35] font-semibold text-[#111111] group-hover/title:text-[#C62828] transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-[14px] leading-[22px] text-[#555555] line-clamp-2">
                      {product.shortDesc}
                    </p>
                  </div>

                  {/* Single meta line + Pricing & Action */}
                  <div className="pt-3 border-t border-[#EAEAEA] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[20px] font-bold text-[#111111]">
                          ₹{product.price}
                        </span>
                        <span className="text-[14px] text-[#555555] line-through font-medium">
                          ₹{product.originalPrice}
                        </span>
                      </div>
                      <span className="text-[14px] text-[#555555] whitespace-nowrap">
                        {product.packageWeight} • Save {discountPercent}%
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/prasad/${product.slug}`}
                        className="inline-flex items-center justify-center w-full min-h-[44px] text-[14px] px-3 whitespace-nowrap rounded-[10px] font-semibold border border-[#111111] bg-[#FFFFFF] hover:bg-[#FFF8DB] text-[#111111] transition"
                      >
                        Details
                      </Link>

                      <Button
                        type="button"
                        variant={isAdded ? "default" : "primary"}
                        onClick={() => handleAddToCart(product)}
                        className={cn(
                          "w-full min-h-[44px] text-[16px] px-3 whitespace-nowrap font-semibold rounded-[10px]",
                          isAdded && "bg-[#111111] text-[#FFD21F] hover:bg-[#262626]"
                        )}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 shrink-0" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 shrink-0" />
                            <span>Add</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {limit && filteredProducts.length > limit && (
          <div className="mt-8 text-center">
            <Link
              href="/prasad"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[10px] bg-[#FFFFFF] hover:bg-[#FFF8DB] border border-[#111111] text-[#111111] font-semibold text-[16px] transition"
            >
              <span>View All {filteredProducts.length} Prasad Boxes</span>
              <ArrowRight className="w-4 h-4 text-[#111111]" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
