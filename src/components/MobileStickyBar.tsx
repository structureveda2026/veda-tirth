"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Flame, Package, ShoppingBag, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function MobileStickyBar() {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();

  if (
    pathname.startsWith("/pujas/") ||
    pathname.startsWith("/puja-booking") ||
    pathname.startsWith("/chadhava/") ||
    pathname.startsWith("/prasad/") ||
    pathname === "/cart" ||
    pathname === "/checkout"
  ) {
    return null;
  }

  const isPrasadActive = pathname === "/prasad";
  const isPujaActive = pathname.startsWith("/all-pujas");
  const isChadhavaActive = pathname.startsWith("/chadhava");
  const isTrackActive = pathname.startsWith("/track");

  return (
    <aside
      aria-label="Mobile Navigation Bar"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#FFF9EF]/95 backdrop-blur-sm border-t border-[#E3D3B3] px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center justify-around h-14 max-w-md mx-auto">
        <Link
          href="/all-pujas"
          className={`flex flex-col items-center justify-center flex-1 py-1 text-xs font-semibold ${
            isPujaActive ? "text-[#7E0F15]" : "text-[#6B5A4A]"
          }`}
        >
          <Flame className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5">Puja</span>
        </Link>

        <Link
          href="/prasad"
          className={`flex flex-col items-center justify-center flex-1 py-1 text-xs font-semibold ${
            isPrasadActive ? "text-[#7E0F15]" : "text-[#6B5A4A]"
          }`}
        >
          <Package className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5">Prasad</span>
        </Link>

        <Link
          href="/chadhava"
          className={`flex flex-col items-center justify-center flex-1 py-1 text-xs font-semibold ${
            isChadhavaActive ? "text-[#7E0F15]" : "text-[#6B5A4A]"
          }`}
        >
          <Sparkles className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5">Chadhava</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center flex-1 py-1 text-xs font-semibold text-[#6B5A4A] hover:text-[#7E0F15]"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#7E0F15] text-white text-xs font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </div>
          <span className="mt-0.5">Cart</span>
        </button>

        <Link
          href="/track-order"
          className={`flex flex-col items-center justify-center flex-1 py-1 text-xs font-semibold ${
            isTrackActive ? "text-[#7E0F15]" : "text-[#6B5A4A]"
          }`}
        >
          <Clock className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5">Track</span>
        </Link>
      </div>
    </aside>
  );
}
