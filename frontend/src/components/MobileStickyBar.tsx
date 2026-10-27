"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, ArrowRight } from "lucide-react";

export default function MobileStickyBar() {
  const { totalItems, grandTotal, setIsCartOpen } = useCart();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-t-2 border-[#D4AF37] px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold text-stone-500">
            {totalItems > 0 ? `${totalItems} Offerings Selected` : "Divine Prasad Thali"}
          </span>
          <span className="text-base font-black text-[#E65100]">
            {totalItems > 0 ? `₹${grandTotal}` : "From ₹451"}
          </span>
        </div>

        <button
          onClick={() => {
            if (totalItems > 0) {
              setIsCartOpen(true);
            } else {
              const elem = document.getElementById("prasad-store");
              if (elem) elem.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="flex-1 max-w-xs inline-flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md active:scale-95 transition cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 text-amber-200" />
          <span>
            {totalItems > 0 ? "View Thali & Checkout" : "Order Sacred Prasad"}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
