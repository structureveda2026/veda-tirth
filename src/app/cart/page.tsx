"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { setIsCartOpen, totalItems } = useCart();

  useEffect(() => {
    setIsCartOpen(true);
  }, [setIsCartOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-[12px] bg-[#FFF8DB] border border-[#E5E5E5] flex items-center justify-center text-[#111111]">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111]">
          Your cart ({totalItems} items)
        </h1>
        <p className="text-sm text-[#555555]">
          Review your offerings and proceed to checkout.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="min-h-[44px] px-6 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-sm cursor-pointer"
          >
            View cart
          </button>
          <Link
            href="/prasad"
            className="min-h-[44px] px-6 py-2.5 rounded-[10px] border border-[#111111] text-[#111111] font-semibold text-sm inline-flex items-center gap-1.5"
          >
            <span>Browse Prasad</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
      <VedicFooter />
      <CartDrawer />
    </div>
  );
}
