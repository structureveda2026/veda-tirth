"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  Clock,
  ArrowRight,
} from "lucide-react";
import {
  KalashIcon,
  LotusIcon,
  DiyaIcon,
} from "@/components/icons/VedicIcons";

export default function MobileStickyBar() {
  const pathname = usePathname();
  const {
    totalItems,
    grandTotal,
    setIsCartOpen,
    setIsTrackOrderOpen,
  } = useCart();

  const isHome = pathname === "/";
  const isPujaPage = pathname === "/puja-booking";

  const handlePrasadClick = () => {
    if (isHome) {
      const elem = document.getElementById("prasad-store");
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = "/#prasad-store";
    }
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 pointer-events-auto">
      {/* 1. Quick Thali Checkout Floating Banner (Only when items in Thali) */}
      {totalItems > 0 && (
        <div className="px-3 pb-1.5 animate-in slide-in-from-bottom duration-200">
          <div
            onClick={() => setIsCartOpen(true)}
            className="flex items-center justify-between gap-2.5 bg-gradient-to-r from-[#7A1B1B] via-[#E65100] to-[#7A1B1B] text-white px-3.5 py-2 rounded-xl shadow-lg border border-[#D4AF37] cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping flex-shrink-0" />
              <span className="text-xs font-bold truncate">
                🕉️ थाली: <span className="text-amber-200 font-extrabold">₹{grandTotal}</span> ({totalItems} प्रसाद)
              </span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsCartOpen(true);
              }}
              className="inline-flex items-center gap-1 bg-[#D4AF37] hover:bg-amber-400 text-[#480D0D] text-[11px] font-black px-2.5 py-1 rounded-lg transition-transform active:scale-95 shadow flex-shrink-0 cursor-pointer"
            >
              <span>View Thali</span>
              <ArrowRight className="w-3 h-3 text-[#480D0D]" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Main 5-Tab Vedic Mobile Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="bg-[#FFFDF9]/95 backdrop-blur-md border-t-2 border-[#D4AF37]/50 shadow-[0_-4px_25px_rgba(0,0,0,0.12)] px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 items-center text-center">
          {/* Tab 1: Home */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer ${
              isHome
                ? "text-[#E65100] font-bold"
                : "text-stone-600 hover:text-[#E65100]"
            }`}
          >
            <div
              className={`p-1 rounded-lg transition-colors ${
                isHome ? "bg-amber-100 text-[#E65100]" : "text-stone-600"
              }`}
            >
              <KalashIcon className="w-5 h-5" />
            </div>
            <span className="text-[10px] tracking-tight mt-0.5 leading-tight">
              मुख्य धाम
            </span>
          </Link>

          {/* Tab 2: Prasad */}
          <button
            onClick={handlePrasadClick}
            className="flex flex-col items-center justify-center py-1 px-1 rounded-xl text-stone-600 hover:text-[#E65100] transition-all cursor-pointer"
          >
            <div className="p-1 rounded-lg text-stone-600 hover:bg-amber-100/60 transition-colors">
              <LotusIcon className="w-5 h-5 text-amber-700" />
            </div>
            <span className="text-[10px] tracking-tight mt-0.5 leading-tight">
              प्रसाद
            </span>
          </button>

          {/* Tab 3: Puja Seva */}
          <Link
            href="/puja-booking"
            className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer ${
              isPujaPage
                ? "text-[#E65100] font-bold"
                : "text-stone-600 hover:text-[#E65100]"
            }`}
          >
            <div
              className={`p-1 rounded-lg transition-colors ${
                isPujaPage ? "bg-amber-100 text-[#E65100]" : "text-stone-600"
              }`}
            >
              <DiyaIcon className="w-5 h-5 text-[#E65100]" />
            </div>
            <span className="text-[10px] tracking-tight mt-0.5 leading-tight font-semibold">
              पूजा सेवा
            </span>
          </Link>

          {/* Tab 4: Track Order */}
          <button
            onClick={() => setIsTrackOrderOpen(true)}
            className="flex flex-col items-center justify-center py-1 px-1 rounded-xl text-stone-600 hover:text-[#E65100] transition-all cursor-pointer"
          >
            <div className="p-1 rounded-lg text-stone-600 hover:bg-amber-100/60 transition-colors">
              <Clock className="w-5 h-5 text-stone-700" />
            </div>
            <span className="text-[10px] tracking-tight mt-0.5 leading-tight">
              ट्रैक ऑर्डर
            </span>
          </button>

          {/* Tab 5: Thali (Cart) */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex flex-col items-center justify-center py-1 px-1 rounded-xl text-stone-600 hover:text-[#E65100] transition-all cursor-pointer"
          >
            <div className="relative p-1 rounded-lg text-stone-600 hover:bg-amber-100/60 transition-colors">
              <ShoppingBag className="w-5 h-5 text-[#E65100]" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#480D0D] font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-xs ring-1 ring-white">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="text-[10px] tracking-tight mt-0.5 leading-tight font-bold text-[#E65100]">
              थाली
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
