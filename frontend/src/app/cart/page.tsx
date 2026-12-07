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
        <div className="w-16 h-16 mx-auto rounded-[8px] bg-[#FFF8DB] border border-[#D9A441] flex items-center justify-center text-[#C62828]">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h1 className="font-sans text-3xl font-bold text-[#111111]">
          Your Sacred Thali ({totalItems} items)
        </h1>
        <p className="text-sm text-[#555555]">
          Your Thali drawer has been opened. You can review your Prasad offerings and proceed to checkout directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="min-h-[44px] px-6 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-sm cursor-pointer"
          >
            Open Sacred Thali Drawer
          </button>
          <Link
            href="/prasad"
            className="min-h-[44px] px-6 py-2.5 rounded-xl border border-[#D9A441] text-[#C62828] font-bold text-sm inline-flex items-center gap-1.5"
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
