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
  Eye,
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
  DiyaIcon,
} from "@/components/icons/VedicIcons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
    <section id="prasad-store" className="py-8 sm:py-10 bg-[#FAF6EE] border-t-2 border-[#D4AF37]/50 relative overflow-hidden">
      {/* Sacred Consecrated Prasad Subtle Backdrop Banner */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center opacity-[0.08] scale-105"
          style={{ backgroundImage: `url('/hero_prasad_box.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6EE]/92 via-[#FFFDF9]/85 to-[#FAF6EE]/95" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-5 border-b border-amber-200/60 pb-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]">
              <Flame className="w-3.5 h-3.5 text-[#E65100]" />
              Sacred Prasad Offerings • सिद्ध महाप्रसाद भण्डार
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#261612] tracking-tight leading-snug">
              Consecrated <span className="gold-foil-text font-black">Tirth Prasad</span> Store
            </h2>
            <p className="text-stone-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Hygienically prepared in pure Desi Cow Ghee, consecrated with Vedic mantras at the altar, and vacuum-sealed in gold-embossed presentation boxes.
            </p>
          </div>

          {/* Filter Pills - Responsive Scrollable Bar */}
          <div className="overflow-x-auto no-scrollbar pb-1">
            <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2 p-1.5 bg-[#FAF4E6] rounded-2xl border-2 border-[#D4AF37]/50 min-w-max shadow-sm">
              <button
                type="button"
                onClick={() => handleTabChange("all")}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "all"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-md ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <KalashIcon className="w-3.5 h-3.5" />
                <span>All Offerings ({PRASAD_PRODUCTS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("kashi")}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "kashi"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-md ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <TrishulIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Kashi Vishwanath</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("ayodhya")}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "ayodhya"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-md ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <BowArrowIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Ayodhya Ram Mandir</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("vrindavan")}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "vrindavan"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-md ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <PeacockFeatherIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Vrindavan Banke Bihari</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("haridwar")}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  activeTab === "haridwar"
                    ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-md ring-1 ring-[#D4AF37]"
                    : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                }`}
              >
                <KalashIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Haridwar Brahma Kund</span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => {
            const isAdded = addedAnimationId === product.id;
            const discountPercent = Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) * 100
            );
            return (
              <div
                key={product.id}
                id={`prasad-${product.slug || product.id}`}
                className="group relative bg-white rounded-3xl overflow-hidden border-2 border-stone-200/90 hover:border-[#D4AF37] transition-all duration-300 shadow-md hover:shadow-2xl flex flex-col justify-between"
              >
                {/* Top Image Overlay */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-stone-100">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* Badges on Image */}
                  <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
                    {product.badge && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-[#D4AF37] text-[#480D0D] px-3 py-0.5 rounded-full shadow-md">
                        <Sparkles className="w-3 h-3" /> {product.badge}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-900/90 text-emerald-100 px-2.5 py-0.5 rounded-full backdrop-blur-sm border border-emerald-400/30">
                      <ShieldCheck className="w-3 h-3 text-emerald-300" /> 100% Mandir Sourced
                    </span>
                  </div>

                  {/* Rating Pill */}
                  <div className="absolute top-3.5 right-3.5 bg-black/65 backdrop-blur-md text-amber-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-amber-300/40 shadow-sm z-10">
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    <span>{product.rating}</span>
                    <span className="text-stone-300 font-normal">({product.reviewCount})</span>
                  </div>

                  {/* Bottom Image Overlay: Weight & Shelf Life */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-xs z-10">
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-0.5 rounded-lg font-medium border border-white/20">
                      Net: {product.packageWeight}
                    </span>
                    <span className="bg-black/60 backdrop-blur-sm px-2.5 py-0.5 rounded-lg flex items-center gap-1 font-medium border border-white/20">
                      <Clock className="w-3 h-3 text-amber-300" /> {product.shelfLifeDays} Days Freshness
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#7A1B1B]">
                        {product.templeName}
                      </p>
                      <span className="text-[10px] font-bold bg-amber-100 text-[#7A1B1B] px-2 py-0.5 rounded">
                        FSSAI Pure Satvik
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 group-hover:text-[#E65100] transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="font-devanagari text-xs font-bold text-[#8B0000]">
                      {product.hindiName}
                    </p>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {product.shortDesc}
                    </p>

                    {/* Sacred Inclusions Checklist Preview */}
                    <div className="pt-2 space-y-1.5 border-t border-amber-100">
                      <p className="text-[11px] font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1">
                        <Package className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Consecrated Box Inclusions:</span>
                      </p>
                      <div className="space-y-1">
                        {product.inclusions.slice(0, 3).map((inc, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 text-xs text-stone-800 bg-amber-50/70 px-2.5 py-1 rounded-md border border-amber-200/50"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E65100] flex-shrink-0" />
                            <span className="truncate font-medium">{inc.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing & CTA */}
                  <div className="pt-3 border-t border-amber-100/80 space-y-3">
                    {/* Top Row: Dakshina Label + Free Sanctum Delivery Badge */}
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-stone-600 uppercase tracking-wider flex items-center gap-1">
                        सेवा दक्षिणा • Dakshina
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-300">
                        Free Sanctum Delivery
                      </span>
                    </div>

                    {/* Price & Savings Row - Perfectly Aligned */}
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-black text-[#E65100]">
                          ₹{product.price}
                        </span>
                        <span className="text-xs sm:text-sm text-stone-400 line-through font-semibold">
                          ₹{product.originalPrice}
                        </span>
                      </div>
                      <span className="text-[11px] font-black text-emerald-800 bg-emerald-100/90 px-2.5 py-0.5 rounded-lg border border-emerald-300 shadow-xs">
                        Save ₹{product.originalPrice - product.price} ({discountPercent}% OFF)
                      </span>
                    </div>

                    {/* Action Buttons using shadcn Button */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => toggleInclusions(product.id)}
                        className="w-full min-h-[44px]"
                        aria-expanded={expandedProductId === product.id}
                      >
                        {expandedProductId === product.id ? (
                          <>
                            <ChevronUp className="w-3.5 h-3.5 text-[#7A1B1B]" />
                            <span>Inclusions</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-3.5 h-3.5 text-[#7A1B1B]" />
                            <span>Inclusions</span>
                          </>
                        )}
                      </Button>

                      <Button
                        type="button"
                        variant={isAdded ? "default" : "luxury"}
                        onClick={() => handleAddToCart(product)}
                        className={cn(
                          "w-full min-h-[44px]",
                          isAdded && "bg-emerald-700 text-white hover:bg-emerald-800"
                        )}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 text-white" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-amber-200" />
                            <span>Add to Thali</span>
                          </>
                        )}
                      </Button>
                    </div>

                    {/* Inline Expandable Inclusions Tray (Zero-Modal Architecture) */}
                    {expandedProductId === product.id && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-[#FAF5EB] border border-[#D4AF37]/60 text-xs text-stone-700 space-y-2.5 animate-in fade-in duration-200 shadow-inner">
                        <div className="flex items-center justify-between text-[11px] pb-2 border-b border-amber-200">
                          <span className="font-bold text-[#7A1B1B] flex items-center gap-1">
                            <Package className="w-3.5 h-3.5 text-[#E65100]" />
                            Weight: {product.packageWeight}
                          </span>
                          <span className="font-semibold text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded-md border border-emerald-300">
                            Shelf Life: {product.shelfLifeDays} Days
                          </span>
                        </div>

                        <div>
                          <p className="font-bold text-[#261612] text-[11px] mb-1.5 font-serif">
                            Consecrated Box Inclusions:
                          </p>
                          <ul className="space-y-1.5">
                            {product.inclusions.map((inc, i) => (
                              <li key={i} className="flex items-start gap-1.5 text-[11px] text-stone-700">
                                <span className="text-[#E65100] font-bold text-xs leading-none">ॐ</span>
                                <span>
                                  <strong>{inc.title}</strong> — {inc.desc}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2 border-t border-amber-200/80 flex items-center justify-between text-[11px]">
                          <span className="text-stone-500 font-medium">Satvik & FSSAI Certified</span>
                          <Link
                            href={`/prasad#product-${product.id}`}
                            className="font-bold text-[#7A1B1B] hover:text-[#961F1F] inline-flex items-center gap-1 underline underline-offset-2"
                          >
                            <span>Dedicated Prasad Page</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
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
