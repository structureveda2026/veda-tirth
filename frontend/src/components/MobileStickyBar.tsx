"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Flame, Clock, Compass } from "lucide-react";
import { TempleBellIcon, DiyaIcon, OmIcon } from "@/components/icons/VedicIcons";
import { useCart } from "@/context/CartContext";
import { playTempleBell } from "@/lib/vedicAudio";

export default function MobileStickyBar() {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const [bellRinging, setBellRinging] = useState(false);

  const handleRingBell = () => {
    setBellRinging(true);
    playTempleBell();
    setTimeout(() => setBellRinging(false), 900);
  };

  const isPrasadActive = pathname === "/prasad";
  const isPujaActive = pathname.startsWith("/puja-booking") || pathname.startsWith("/all-pujas");
  const isTirthActive = pathname.startsWith("/tirthas");
  const isTrackActive = pathname.startsWith("/track-order");

  return (
    <aside
      aria-label="Mobile Sacred Navigation Bar"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-gradient-to-t from-[#180404] via-[#240606] to-[#2E0909] border-t-2 border-[#D4AF37]/50 shadow-[0_-8px_25px_rgba(0,0,0,0.6)] backdrop-blur-lg px-2 py-1 safe-area-inset-bottom"
    >
      <div className="flex items-center justify-around h-14 max-w-md mx-auto">
        {/* 1. Holy Pujas */}
        <Link
          href="/puja-booking"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isPujaActive ? "text-amber-300 scale-105" : "text-stone-300 hover:text-amber-200"
          }`}
        >
          <div className="relative">
            <Flame className={`w-5 h-5 ${isPujaActive ? "text-[#FF9933] drop-shadow" : "text-stone-400"}`} />
            {isPujaActive && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400" />
            )}
          </div>
          <span className="text-[10px] font-bold mt-0.5 tracking-tight font-serif">पूजा • Puja</span>
        </Link>

        {/* 2. Sacred Prasad */}
        <Link
          href="/prasad"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isPrasadActive ? "text-amber-300 scale-105" : "text-stone-300 hover:text-amber-200"
          }`}
        >
          <div className="relative">
            <DiyaIcon className={`w-5 h-5 ${isPrasadActive ? "text-[#D4AF37] drop-shadow" : "text-stone-400"}`} />
            {isPrasadActive && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            )}
          </div>
          <span className="text-[10px] font-bold mt-0.5 tracking-tight font-serif">प्रसाद • Prasad</span>
        </Link>

        {/* 3. Center Sanctum Bell Action */}
        <div className="flex flex-col items-center justify-center -mt-5 flex-1">
          <button
            type="button"
            onClick={handleRingBell}
            aria-label="Ring Temple Bell (मन्दिर घंटी)"
            className={`w-12 h-12 rounded-full bg-gradient-to-br from-[#E65100] via-[#FF6F00] to-[#D4AF37] border-2 border-amber-200 shadow-xl flex items-center justify-center text-white transition-transform active:scale-90 cursor-pointer ${
              bellRinging ? "animate-bounce ring-4 ring-amber-400/50" : "hover:scale-105"
            }`}
          >
            <TempleBellIcon className={`w-6 h-6 text-white ${bellRinging ? "rotate-12" : ""}`} />
          </button>
          <span className="text-[9px] font-extrabold text-amber-200 mt-1 uppercase tracking-wider">
            {bellRinging ? "ॐ नमः" : "घंटी • Bell"}
          </span>
        </div>

        {/* 4. Sacred Thali (Cart Drawer) */}
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center flex-1 py-1 text-stone-300 hover:text-amber-200 transition-all cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[#E65100] border border-amber-200 text-white text-[9px] font-black flex items-center justify-center shadow-md animate-pulse">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold mt-0.5 tracking-tight font-serif">थाली • Thali</span>
        </button>

        {/* 5. Track Order / Tirth */}
        <Link
          href="/track-order"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isTrackActive ? "text-amber-300 scale-105" : "text-stone-300 hover:text-amber-200"
          }`}
        >
          <div className="relative">
            <Clock className={`w-5 h-5 ${isTrackActive ? "text-[#D4AF37] drop-shadow" : "text-stone-400"}`} />
            {isTrackActive && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            )}
          </div>
          <span className="text-[10px] font-bold mt-0.5 tracking-tight font-serif">ट्रैकिंग • Track</span>
        </Link>
      </div>
    </aside>
  );
}
