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
      aria-label="Mobile Navigation Bar"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#FFFFFF] border-t border-[#E5E5E5] shadow-[0_-4px_16px_rgba(17,17,17,0.08)] px-2 py-1.5 safe-area-inset-bottom"
    >
      <div className="flex items-center justify-around h-14 max-w-md mx-auto">
        <Link
          href="/all-pujas"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isPujaActive ? "text-[#111111] font-bold" : "text-[#555555] hover:text-[#111111]"
          }`}
        >
          <Flame className={`w-5 h-5 ${isPujaActive ? "text-[#C62828]" : "text-[#555555]"}`} />
          <span className="text-[14px] font-semibold mt-0.5 font-sans">Puja</span>
        </Link>

        <Link
          href="/prasad"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isPrasadActive ? "text-[#111111] font-bold" : "text-[#555555] hover:text-[#111111]"
          }`}
        >
          <DiyaIcon className={`w-5 h-5 ${isPrasadActive ? "text-[#C62828]" : "text-[#555555]"}`} />
          <span className="text-[14px] font-semibold mt-0.5 font-sans">Prasad</span>
        </Link>

        <Link
          href="/chadhava"
          className="flex flex-col items-center justify-center -mt-4 flex-1"
        >
          <span
            className={`w-11 h-11 rounded-[10px] bg-[#FFD21F] border border-[#111111] shadow-sm flex items-center justify-center text-[#111111] transition-transform ${
              isChadhavaActive ? "ring-2 ring-[#FFD21F]" : ""
            }`}
          >
            <DiyaIcon className="w-5 h-5 text-[#111111]" />
          </span>
          <span className="text-[14px] font-semibold text-[#111111] mt-0.5">
            Chadhava
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center flex-1 py-1 text-[#555555] hover:text-[#111111] transition-all cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-[#111111]" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-[6px] bg-[#FFD21F] border border-[#111111] text-[#111111] text-[14px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[14px] font-semibold mt-0.5 font-sans">Cart</span>
        </button>

        <Link
          href="/track-order"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isTrackActive ? "text-[#111111] font-bold" : "text-[#555555] hover:text-[#111111]"
          }`}
        >
          <Clock className={`w-5 h-5 ${isTrackActive ? "text-[#C62828]" : "text-[#555555]"}`} />
          <span className="text-[14px] font-semibold mt-0.5 font-sans">Track</span>
        </Link>
      </div>
    </aside>
  );
}
