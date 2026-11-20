"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRASAD_PRODUCTS, PrasadItem } from "@/data/tirthData";
import { useCart } from "@/context/CartContext";
import {
  Sparkles,
  ShoppingBag,
  Star,
  ShieldCheck,
  Clock,
  Check,
  Flame,
  ArrowRight,
  Package,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
} from "@/components/icons/VedicIcons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface PrasadCatalogProps {
  selectedDestination?: string;
  onDestinationChange?: (dest: string) => void;
}

export default function PrasadCatalog({
  selectedDestination = "all",
  onDestinationChange,
}: PrasadCatalogProps) {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState<string>(selectedDestination);
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);

  const toggleInclusions = (id: string) => {
    setExpandedProductId((prev) => (prev === id ? null : id));
  };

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
    toast.success(`🙏 Consecrated ${product.name} added to Sacred Thali`);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1500);
  };

  return (
    <section id="prasad-store" className="py-7 sm:py-8 bg-[#FAF6EE] border-t-2 border-[#D4AF37]/50 relative overflow-hidden">
      {/* Sacred Consecrated Prasad Subtle Backdrop Banner */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center opacity-[0.06] scale-105"
          style={{ backgroundImage: `url('/hero_prasad_box.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6EE]/95 via-[#FFFDF9]/90 to-[#FAF6EE]/95" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header & Filter Controls - Compact Spacing */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-6 gap-4 border-b border-amber-200/60 pb-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-[#7A1B1B] text-[11px] font-bold uppercase tracking-wider border border-[#D4AF37]">
              <Flame className="w-3.5 h-3.5 text-[#E65100]" />
              Sacred Prasad Offerings • सिद्ध महाप्रसाद भण्डार
            </div>
            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#261612] tracking-tight leading-snug">
              Consecrated <span className="gold-foil-text font-black">Tirth Prasad</span> Store
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm max-w-lg leading-relaxed">
              Hygienically prepared in pure Desi Cow Ghee, consecrated at the altar, and vacuum-sealed.
            </p>
          </div>

          {/* Filter Pills - Responsive Scrollable Bar */}
          <div className="overflow-x-auto no-scrollbar pb-1">
            <div className="flex flex-nowrap items-center gap-1 p-1 bg-[#FAF4E6] rounded-xl border border-[#D4AF37]/50 min-w-max shadow-xs">
              <button
                type="button"
                onClick={() => handleTabChange("all")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "all"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-xs ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <KalashIcon className="w-3.5 h-3.5" />
                <span>All ({PRASAD_PRODUCTS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("kashi")}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "kashi"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-xs ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <TrishulIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Kashi</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("ayodhya")}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "ayodhya"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-xs ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <BowArrowIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Ayodhya</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("vrindavan")}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "vrindavan"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-xs ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <PeacockFeatherIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Vrindavan</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("haridwar")}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "haridwar"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-xs ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <KalashIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Haridwar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid - Compact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredProducts.map((product) => {
            const isAdded = addedAnimationId === product.id;
            const discountPercent = Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) * 100
            );
            return (
              <div
                key={product.id}
                id={`prasad-${product.slug || product.id}`}
                className="group relative bg-white rounded-2xl overflow-hidden border border-stone-200/90 hover:border-[#D4AF37] transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                {/* Top Image - Compact Height */}
                <div className="relative h-44 sm:h-48 overflow-hidden bg-stone-100">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Badges on Image */}
                  <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
                    {product.badge && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-[#D4AF37] text-[#480D0D] px-2.5 py-0.5 rounded-full shadow-xs">
                        <Sparkles className="w-2.5 h-2.5" /> {product.badge}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold bg-emerald-900/90 text-emerald-100 px-2 py-0.5 rounded-full backdrop-blur-xs border border-emerald-400/30">
                      <ShieldCheck className="w-2.5 h-2.5 text-emerald-300" /> 100% Mandir Sourced
                    </span>
                  </div>

                  {/* Rating Pill */}
                  <div className="absolute top-2.5 right-2.5 bg-black/65 backdrop-blur-xs text-amber-300 text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-amber-300/40 shadow-xs z-10">
                    <Star className="w-3 h-3 fill-amber-300" />
                    <span>{product.rating}</span>
                    <span className="text-stone-300 font-normal text-[10px]">({product.reviewCount})</span>
                  </div>

                  {/* Bottom Image Overlay: Weight & Shelf Life */}
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white text-[11px] z-10">
                    <span className="bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded font-medium border border-white/20">
                      Net: {product.packageWeight}
                    </span>
                    <span className="bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded flex items-center gap-1 font-medium border border-white/20">
                      <Clock className="w-3 h-3 text-amber-300" /> {product.shelfLifeDays}d Freshness
                    </span>
                  </div>
                </div>

                {/* Card Body - Compact Spacing */}
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#7A1B1B] truncate max-w-[200px]">
                        {product.templeName}
                      </p>
                      <span className="text-[9px] font-bold bg-amber-100 text-[#7A1B1B] px-1.5 py-0.5 rounded">
                        FSSAI Pure Satvik
                      </span>
                    </div>

                    <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900 group-hover:text-[#E65100] transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="font-devanagari text-[11px] font-bold text-[#8B0000]">
                      {product.hindiName}
                    </p>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {product.shortDesc}
                    </p>

                    {/* Sacred Inclusions Compact Preview */}
                    <div className="pt-1.5 space-y-1 border-t border-amber-100">
                      <p className="text-[10px] font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1">
                        <Package className="w-3 h-3 text-[#D4AF37]" />
                        <span>Consecrated Inclusions:</span>
                      </p>
                      <div className="flex flex-col gap-0.5">
                        {product.inclusions.slice(0, 2).map((inc, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-1.5 text-[11px] text-stone-800 bg-amber-50/70 px-2 py-0.5 rounded border border-amber-200/50"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E65100] shrink-0" />
                            <span className="truncate font-medium">{inc.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing & Single-Row Action Buttons */}
                  <div className="pt-2.5 border-t border-amber-100/80 space-y-2">
                    {/* Price & Savings Row - Strictly Single Line */}
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl sm:text-2xl font-black text-[#E65100]">
                          ₹{product.price}
                        </span>
                        <span className="text-xs text-stone-400 line-through font-semibold">
                          ₹{product.originalPrice}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded border border-emerald-300 whitespace-nowrap">
                        Save ₹{product.originalPrice - product.price} ({discountPercent}%)
                      </span>
                    </div>

                    {/* Action Buttons - Compact & Single-Row Text */}
                    <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => toggleInclusions(product.id)}
                        className="w-full min-h-[36px] h-9 text-xs px-2 whitespace-nowrap"
                        aria-expanded={expandedProductId === product.id}
                      >
                        {expandedProductId === product.id ? (
                          <>
                            <ChevronUp className="w-3.5 h-3.5 text-[#7A1B1B] shrink-0" />
                            <span className="whitespace-nowrap">Details</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-3.5 h-3.5 text-[#7A1B1B] shrink-0" />
                            <span className="whitespace-nowrap">Inclusions</span>
                          </>
                        )}
                      </Button>

                      <Button
                        type="button"
                        variant={isAdded ? "default" : "luxury"}
                        onClick={() => handleAddToCart(product)}
                        className={cn(
                          "w-full min-h-[36px] h-9 text-xs px-2 whitespace-nowrap font-bold",
                          isAdded && "bg-emerald-700 text-white hover:bg-emerald-800"
                        )}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span className="whitespace-nowrap">Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                            <span className="whitespace-nowrap">Add Thali</span>
                          </>
                        )}
                      </Button>
                    </div>

                    {/* Expandable Inclusions Drawer */}
                    {expandedProductId === product.id && (
                      <div className="mt-2 p-2.5 rounded-lg bg-amber-50/90 border border-amber-200 text-xs text-stone-700 space-y-1.5 animate-in fade-in duration-200">
                        <p className="font-bold text-[#7A1B1B] text-[11px]">All Items in this Prasad Box:</p>
                        {product.inclusions.map((inc, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-[11px]">
                            <span className="text-[#E65100] font-bold">•</span>
                            <div>
                              <strong className="text-stone-900">{inc.title}:</strong>{" "}
                              <span className="text-stone-600">{inc.desc}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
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
