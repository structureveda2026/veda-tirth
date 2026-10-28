"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import {
  X,
  Sparkles,
  ShieldCheck,
  Clock,
  ShoppingBag,
  Star,
  MapPin,
  CheckCircle2,
  Heart,
  HelpCircle,
  PackageCheck,
} from "lucide-react";

export default function ProductDetailModal() {
  const {
    selectedProductForDetail,
    setSelectedProductForDetail,
    addToCart,
    sankalp,
    updateSankalp,
  } = useCart();

  const [quantity, setQuantity] = useState(1);

  if (!selectedProductForDetail) return null;

  const product = selectedProductForDetail;

  const handleAddAndClose = () => {
    addToCart(product, quantity);
    setSelectedProductForDetail(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-[#FFFDF9] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border-2 border-[#D4AF37] my-3 sm:my-8 max-h-[94vh] sm:max-h-[90vh] flex flex-col">
        {/* Header with Close */}
        <div className="p-3.5 sm:p-5 bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#7A1B1B] text-amber-100 flex items-center justify-between border-b border-[#D4AF37]/50">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-[#D4AF37] text-[#480D0D] font-bold flex items-center justify-center text-xs">
              ॐ
            </span>
            <div>
              <p className="text-[10px] sm:text-xs font-bold text-amber-200 uppercase tracking-wider">
                Temple Sanctified Prasad Details
              </p>
              <h3 className="font-serif text-base sm:text-lg font-bold text-white">
                {product.name}
              </h3>
            </div>
          </div>
          <button
            onClick={() => setSelectedProductForDetail(null)}
            className="p-1.5 rounded-full hover:bg-white/10 text-amber-200 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 flex-1">
          {/* Main Info Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 rounded-2xl overflow-hidden relative shadow-md">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-56 md:h-64 object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-xs font-semibold">
                Weight: {product.packageWeight}
              </div>
            </div>

            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#7A1B1B]">
                <MapPin className="w-3.5 h-3.5 text-[#E65100]" />
                <span>{product.templeName}</span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-stone-900 leading-tight">
                {product.name}
              </h2>
              <p className="font-devanagari text-sm font-semibold text-[#E65100]">
                {product.hindiName}
              </p>

              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1 font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  {product.rating} ({product.reviewCount} Reviews)
                </span>
                <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-200">
                  ⚡ {product.shelfLifeDays} Days Shelf Life
                </span>
              </div>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {product.longDesc}
              </p>

              <div className="pt-2 flex items-baseline gap-3">
                <span className="text-3xl font-black text-[#E65100]">
                  ₹{product.price}
                </span>
                <span className="text-sm text-stone-400 line-through">
                  ₹{product.originalPrice}
                </span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                  Save ₹{product.originalPrice - product.price}
                </span>
              </div>
            </div>
          </div>

          {/* Sacred Box Inclusions (Visual Breakdown) */}
          <div className="bg-[#FAF5EB] p-5 rounded-2xl border border-[#D4AF37]/40 space-y-3">
            <h4 className="font-serif text-base font-bold text-[#7A1B1B] flex items-center gap-2">
              <PackageCheck className="w-4 h-4 text-[#E65100]" />
              Sacred Offerings Included in this Box (पवित्र सामग्री):
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.inclusions.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-3 rounded-xl border border-amber-200/60 shadow-sm flex items-start gap-2.5"
                >
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-[#E65100] flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-900">{item.title}</p>
                    <p className="text-[11px] text-stone-600 leading-normal">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spiritual Significance & Sourcing Guarantee */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
              <p className="font-bold text-[#7A1B1B] flex items-center gap-1.5 uppercase tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-[#E65100]" /> Spiritual Significance
              </p>
              <p className="text-stone-700 leading-relaxed">
                {product.spiritualSignificance}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200 space-y-1.5">
              <p className="font-bold text-teal-900 flex items-center gap-1.5 uppercase tracking-wide">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-700" /> Sourcing & Packaging Sanctity
              </p>
              <p className="text-stone-700 leading-relaxed">
                {product.sourcingDetails} Prepared with strict Vedic hygiene and sealed with food-grade foil.
              </p>
            </div>
          </div>

          {/* Personalized Devotee Dedication (Sankalp) for this Box */}
          <div className="p-4 rounded-2xl bg-white border-2 border-amber-300 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#7A1B1B] uppercase tracking-wider flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-[#E65100]" /> Dedicate this Prasad (संकल्प विवरण)
              </p>
              <span className="text-[11px] text-stone-500 font-medium">
                (Printed on Blessed Certificate)
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">
                  Devotee / Family Name (नाम)
                </label>
                <input
                  type="text"
                  value={sankalp.devoteeName}
                  onChange={(e) => updateSankalp("devoteeName", e.target.value)}
                  placeholder="e.g. Ramesh Chandra Sharma & Family"
                  className="w-full text-xs p-2.5 rounded-lg border border-stone-300 focus:ring-1 focus:ring-[#E65100] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">
                  Family Gotra (गोत्र)
                </label>
                <input
                  type="text"
                  value={sankalp.gotra}
                  onChange={(e) => updateSankalp("gotra", e.target.value)}
                  placeholder="e.g. Kashyap / Bharadwaj / Shiva"
                  className="w-full text-xs p-2.5 rounded-lg border border-stone-300 focus:ring-1 focus:ring-[#E65100] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer with Quantity & Add to Cart */}
        <div className="p-4 sm:p-5 bg-amber-50/90 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-stone-700">Quantity (संख्या):</span>
            <div className="flex items-center border border-stone-300 rounded-xl bg-white">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1.5 text-stone-600 hover:text-black font-bold text-sm"
              >
                -
              </button>
              <span className="px-3 py-1 text-xs font-bold text-stone-800">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-1.5 text-stone-600 hover:text-black font-bold text-sm"
              >
                +
              </button>
            </div>
            <span className="text-sm font-bold text-[#E65100] ml-2">
              Total: ₹{product.price * quantity}
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => setSelectedProductForDetail(null)}
              className="w-1/2 sm:w-auto px-4 py-2.5 text-xs font-bold text-stone-600 hover:text-stone-900"
            >
              Close
            </button>
            <button
              onClick={handleAddAndClose}
              className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white font-bold text-xs px-6 py-3 rounded-xl shadow-lg shadow-orange-900/20 active:scale-95 transition"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Prasad Thali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
