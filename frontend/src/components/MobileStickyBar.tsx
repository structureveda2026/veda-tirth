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

  // Hide bottom nav on detail pages and booking flow where a dedicated sticky booking bar is shown
  if (pathname.startsWith("/pujas/") || pathname.startsWith("/puja-booking")) {
    return null;
  }

  const isPrasadActive = pathname === "/prasad";
  const isPujaActive = pathname.startsWith("/all-pujas");
  const isChadhavaActive = pathname.startsWith("/chadhava");
  const isTrackActive = pathname.startsWith("/track-order");

  return (
    <aside
      aria-label="Mobile Sacred Navigation Bar"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-gradient-to-t from-[#180404] via-[#240606] to-[#2E0909] border-t-2 border-[#D9A441]/50 shadow-[0_-8px_25px_rgba(0,0,0,0.6)]  px-2 py-1 safe-area-inset-bottom"
    >
      <div className="flex items-center justify-around h-14 max-w-md mx-auto">
        {/* 1. Holy Pujas */}
        <Link
          href="/all-pujas"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isPujaActive ? "text-[#111111] scale-105" : "text-[#EAEAEA] hover:text-[#111111]"
          }`}
        >
          <div className="relative">
            <Flame className={`w-5 h-5 ${isPujaActive ? "text-[#FF9933] drop-shadow" : "text-[#555555]"}`} />
            {isPujaActive && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-[8px] bg-[#FFD21F]" />
            )}
          </div>
          <span className="text-[14px] font-bold mt-0.5 tracking-tight font-sans">पूजा • Puja</span>
        </Link>

        {/* 2. Sacred Prasad */}
        <Link
          href="/prasad"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isPrasadActive ? "text-[#111111] scale-105" : "text-[#EAEAEA] hover:text-[#111111]"
          }`}
        >
          <div className="relative">
            <DiyaIcon className={`w-5 h-5 ${isPrasadActive ? "text-[#D9A441] drop-shadow" : "text-[#555555]"}`} />
            {isPrasadActive && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-[8px] bg-[#D9A441]" />
            )}
          </div>
          <span className="text-[14px] font-bold mt-0.5 tracking-tight font-sans">प्रसाद • Prasad</span>
        </Link>

        {/* 3. Center Sacred Chadhava Action */}
        <Link
          href="/chadhava"
          className="flex flex-col items-center justify-center -mt-5 flex-1"
        >
          <span
            className={`w-12 h-12 rounded-[8px] bg-gradient-to-br from-[#E65100] via-[#FF6F00] to-[#D9A441] border-2 border-[#EAEAEA] shadow-xl flex items-center justify-center text-white transition-transform ${
              isChadhavaActive ? "ring-4 ring-amber-400/50 scale-105" : "hover:scale-105"
            }`}
          >
            <DiyaIcon className="w-6 h-6 text-white" />
          </span>
          <span className="text-[14px] font-extrabold text-[#111111] mt-1 uppercase tracking-wider">
            चढ़ावा • Chadhava
          </span>
        </Link>

        {/* 4. Sacred Thali (Cart Drawer) */}
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center flex-1 py-1 text-[#EAEAEA] hover:text-[#111111] transition-all cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-[#D9A441]" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-[8px] bg-[#E65100] border border-[#EAEAEA] text-white text-[14px] font-black flex items-center justify-center shadow-md animate-pulse">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[14px] font-bold mt-0.5 tracking-tight font-sans">थाली • Thali</span>
        </button>

        {/* 5. Track Order / Tirth */}
        <Link
          href="/track-order"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isTrackActive ? "text-[#111111] scale-105" : "text-[#EAEAEA] hover:text-[#111111]"
          }`}
        >
          <div className="relative">
            <Clock className={`w-5 h-5 ${isTrackActive ? "text-[#D9A441] drop-shadow" : "text-[#555555]"}`} />
            {isTrackActive && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-[8px] bg-[#D9A441]" />
            )}
          </div>
          <span className="text-[14px] font-bold mt-0.5 tracking-tight font-sans">ट्रैकिंग • Track</span>
        </Link>
      </div>
    </aside>
  );
}
