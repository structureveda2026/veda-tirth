"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRASAD_PRODUCTS, PrasadItem } from "@/data/tirthData";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  Check,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
      ? PRASAD_PRODUCTS
      : PRASAD_PRODUCTS.filter((p) => p.destination === activeTab);

  const displayedProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  const handleAddToCart = (product: PrasadItem) => {
    addToCart(product, 1);
    setAddedAnimationId(product.id);
    toast.success(`Consecrated ${product.name} added to Sacred Thali`);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1500);
  };

  return (
    <section id="prasad-store" className="py-10 sm:py-12 bg-[#FFFFFF] border-t border-[#E5E5E5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-7 gap-4 border-b border-[#E5E5E5] pb-5">
          <div className="space-y-1.5">
            <h2 className="font-sans text-[26px] sm:text-[36px] font-bold text-[#111111] tracking-[-0.01em] leading-tight">
              Consecrated <span className="text-[#D9A441]">Tirth Prasad</span> Store
            </h2>
            <p className="text-[#555555] text-[15px] sm:text-[17px] max-w-lg leading-relaxed">
              Hygienically prepared in pure Desi Cow Ghee, consecrated at the altar, and vacuum-sealed.
            </p>
          </div>

          {limit ? (
            <Link
              href="/prasad"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#111111] hover:text-[#E65100] transition min-h-[44px] shrink-0"
            >
              <span>Explore All Prasad</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : null}

          {/* Filter Tabs */}
          <div className="overflow-x-auto no-scrollbar pb-1">
            <div className="flex flex-nowrap items-center gap-1.5 p-1 bg-[#FAF5EB] rounded-[10px] border border-[#E5E5E5] min-w-max">
              {DESTINATION_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-[8px] text-[13px] sm:text-[14px] font-semibold whitespace-nowrap transition-colors flex-shrink-0 cursor-pointer ${
                      isSelected
                        ? "bg-[#FFD21F] text-[#111111]"
                        : "text-[#111111] hover:bg-[#FFFFFF]"
                    }`}
                  >
                    <img
                      src={tab.image}
                      alt={tab.label}
                      className="w-5 h-5 rounded-[4px] object-cover shrink-0 border border-[#E5E5E5]"
                    />
                    <span>
                      {tab.label}
                      {tab.id === "all" ? ` (${PRASAD_PRODUCTS.length})` : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div
          className={
            limit
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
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
                className="group relative bg-[#FFFFFF] rounded-[14px] overflow-hidden border border-[#E5E5E5] hover:border-[#D9A441] transition-all duration-200 shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_20px_rgba(17,17,17,0.08)] flex flex-col justify-between"
              >
                {/* Top Image */}
                <Link
                  href={`/prasad/${product.slug}`}
                  className="block relative h-44 sm:h-48 overflow-hidden bg-[#FAF5EB]"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Badge on Image */}
                  {product.badge && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center text-[13px] font-semibold bg-[#FFD21F] text-[#111111] px-2.5 py-0.5 rounded-[6px]">
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Weight Overlay */}
                  <div className="absolute bottom-3 left-3 text-[#111111] text-[13px] z-10">
                    <span className="bg-[#FFFFFF] border border-[#E5E5E5] px-2.5 py-0.5 rounded-[6px] font-semibold">
                      {product.packageWeight}
                    </span>
                  </div>
                </Link>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <p className="text-[13px] font-semibold text-[#C62828] truncate">
                      {product.templeName}
                    </p>

                    <Link href={`/prasad/${product.slug}`} className="block group/title">
                      <h3 className="font-sans text-[18px] sm:text-[20px] font-semibold text-[#111111] group-hover/title:text-[#E65100] transition-colors leading-snug">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-[14px] text-[#555555] line-clamp-2 leading-relaxed">
                      {product.shortDesc}
                    </p>
                  </div>

                  {/* Pricing & Action Buttons */}
                  <div className="pt-3 border-t border-[#E5E5E5] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[20px] font-bold text-[#111111]">
                          ₹{product.price}
                        </span>
                        <span className="text-[14px] text-[#555555] line-through font-medium">
                          ₹{product.originalPrice}
                        </span>
                      </div>
                      <span className="text-[13px] font-semibold text-[#166534] bg-[#ECFDF5] px-2 py-0.5 rounded-[6px] border border-[#166534]/20 whitespace-nowrap">
                        Save {discountPercent}%
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/prasad/${product.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 w-full min-h-[44px] text-[14px] px-3 whitespace-nowrap rounded-[10px] font-semibold border border-[#E5E5E5] bg-[#FFFFFF] hover:border-[#D9A441] hover:bg-[#FAF5EB] text-[#111111] transition"
                      >
                        <span className="whitespace-nowrap">Details</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                      </Link>

                      <Button
                        type="button"
                        variant={isAdded ? "default" : "primary"}
                        onClick={() => handleAddToCart(product)}
                        className={cn(
                          "w-full min-h-[44px] text-[14px] sm:text-[15px] px-3 whitespace-nowrap font-semibold rounded-[10px]",
                          isAdded && "bg-[#166534] text-white hover:bg-[#14532D]"
                        )}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 shrink-0" />
                            <span className="whitespace-nowrap">Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 shrink-0" />
                            <span className="whitespace-nowrap">Add to Thali</span>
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
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[16px] transition"
            >
              <span>View All {filteredProducts.length} Consecrated Prasad Boxes</span>
              <ArrowRight className="w-4 h-4 text-[#111111]" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
