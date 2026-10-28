"use client";

import React, { useState } from "react";
import { PRASAD_PRODUCTS, PrasadItem } from "@/data/tirthData";
import { useCart } from "@/context/CartContext";
import {
  Sparkles,
  ShoppingBag,
  Star,
  ShieldCheck,
  Clock,
  Eye,
  Check,
  Flame,
  ArrowRight,
  Filter,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
} from "@/components/icons/VedicIcons";

interface PrasadCatalogProps {
  selectedDestination?: string;
  onDestinationChange?: (dest: string) => void;
}

export default function PrasadCatalog({
  selectedDestination = "all",
  onDestinationChange,
}: PrasadCatalogProps) {
  const { addToCart, setSelectedProductForDetail } = useCart();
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

  const handleAddToCart = (product: PrasadItem) => {
    addToCart(product, 1);
    setAddedAnimationId(product.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1500);
  };

  return (
    <section id="prasad-store" className="pt-6 sm:pt-8 pb-8 sm:pb-10 bg-[#FFFDF9] border-t border-amber-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-6 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/50">
              <Flame className="w-3.5 h-3.5 text-[#E65100]" />
              Sacred Prasad Offerings • सिद्ध महाप्रसाद
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#261612]">
              Consecrated Tirth Prasad Store
            </h2>
            <p className="text-stone-600 text-sm max-w-xl">
              Hygienically prepared, consecrated with Vedic mantras, and sealed in tamper-evident food-grade golden boxes.
            </p>
          </div>

          {/* Filter Pills - Always in One Single Row */}
          <div className="overflow-x-auto no-scrollbar pb-1">
            <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2 p-1.5 bg-[#F8F2E4] rounded-2xl border border-[#D4AF37]/40 min-w-max">
              <button
                type="button"
                onClick={() => handleTabChange("all")}
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "all"
                    ? "bg-[#E65100] text-white shadow-md shadow-orange-900/20"
                    : "text-stone-700 hover:text-stone-900 hover:bg-amber-100/60"
                }`}
              >
                <KalashIcon className="w-3.5 h-3.5" />
                <span>All Offerings (सभी)</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("kashi")}
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "kashi"
                    ? "bg-[#E65100] text-white shadow-md shadow-orange-900/20"
                    : "text-stone-700 hover:text-stone-900 hover:bg-amber-100/60"
                }`}
              >
                <TrishulIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Kashi Vishwanath</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("ayodhya")}
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "ayodhya"
                    ? "bg-[#E65100] text-white shadow-md shadow-orange-900/20"
                    : "text-stone-700 hover:text-stone-900 hover:bg-amber-100/60"
                }`}
              >
                <BowArrowIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Ayodhya Dham</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("vrindavan")}
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "vrindavan"
                    ? "bg-[#E65100] text-white shadow-md shadow-orange-900/20"
                    : "text-stone-700 hover:text-stone-900 hover:bg-amber-100/60"
                }`}
              >
                <PeacockFeatherIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Vrindavan & Mathura</span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const isJustAdded = addedAnimationId === product.id;

            return (
              <div
                key={product.id}
                id={`prasad-${product.id}`}
                className="group relative bg-white rounded-3xl overflow-hidden border border-stone-200/90 hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between"
              >
                {/* Top Badge Overlay */}
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Badges on Image */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {product.badge && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-[#D4AF37] text-[#480D0D] px-2.5 py-0.5 rounded-full shadow-md">
                        <Sparkles className="w-3 h-3" /> {product.badge}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-800/90 text-white px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                      <ShieldCheck className="w-3 h-3 text-emerald-300" /> 100% Mandir Sourced
                    </span>
                  </div>

                  {/* Rating Pill */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border border-amber-300/30">
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    <span>{product.rating}</span>
                    <span className="text-stone-300 font-normal">({product.reviewCount})</span>
                  </div>

                  {/* Bottom Image Overlay: Weight & Shelf Life */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <span className="bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded">
                      Net: {product.packageWeight}
                    </span>
                    <span className="bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-300" /> {product.shelfLifeDays} Days Freshness
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A1B1B]">
                      {product.templeName}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 group-hover:text-[#E65100] transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="font-devanagari text-xs font-semibold text-[#8B0000]">
                      {product.hindiName}
                    </p>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {product.shortDesc}
                    </p>

                    {/* Sacred Inclusions Checklist Preview */}
                    <div className="pt-2 space-y-1.5">
                      <p className="text-[11px] font-bold text-stone-700 uppercase tracking-wider">
                        Included in Sacred Thali:
                      </p>
                      <div className="space-y-1">
                        {product.inclusions.slice(0, 3).map((inc, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-1.5 text-xs text-stone-700 bg-amber-50/60 px-2 py-1 rounded-md"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E65100]" />
                            <span className="truncate font-medium">{inc.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing & CTA */}
                  <div className="pt-4 border-t border-stone-100 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[11px] text-stone-500 block">Dakshina / Seva Value</span>
                        <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
                          <span className="text-xl sm:text-2xl font-black text-[#E65100]">
                            ₹{product.price}
                          </span>
                          <span className="text-xs text-stone-400 line-through">
                            ₹{product.originalPrice}
                          </span>
                          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                            Save ₹{product.originalPrice - product.price}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedProductForDetail(product)}
                        className="text-xs font-semibold text-[#7A1B1B] hover:text-[#E65100] flex items-center gap-1 underline underline-offset-2 p-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Details
                      </button>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setSelectedProductForDetail(product)}
                        className="w-full inline-flex items-center justify-center gap-1 bg-amber-50 hover:bg-amber-100 text-[#7A1B1B] text-xs font-bold py-2.5 px-3 rounded-xl border border-amber-200 transition"
                      >
                        Box Inclusions
                      </button>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-3 rounded-xl transition-all shadow-md active:scale-95 ${
                          isJustAdded
                            ? "bg-emerald-700 text-white"
                            : "bg-[#E65100] hover:bg-[#BF360C] text-white shadow-orange-900/15"
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-4 h-4" /> Added!
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4" /> Add to Thali
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
