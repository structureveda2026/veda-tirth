"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import {
  PageHero,
  SectionShell,
  EmptyState,
  StickyCTA,
  formatINR,
} from "@/components/page";
import { CartItemRow } from "@/components/cart/CartItemRow";

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    totalItems,
    updateQuantity,
    removeFromCart,
    subtotal,
    shippingFee,
    gauSevaAmount,
    setGauSevaAmount,
    grandTotal,
  } = useCart();

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12] pb-24 lg:pb-0">
      <Navbar />

      <PageHero
        title={`Your Sacred Thali (${totalItems})`}
        hindiEyebrow="॥ पावन थाली ॥"
        description="Review your selected prasad boxes and temple offerings before checkout."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
        ]}
      />

      <SectionShell className="flex-1">
        {items.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your Sacred Thali is Empty"
            description="Add consecrated temple prasad or Chadhava offerings to begin."
            actionLabel="Browse Prasad"
            actionHref="/prasad"
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-8 space-y-3">
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  product={item.product}
                  quantity={item.quantity}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-[16px] border border-[#E3D3B3] bg-white p-5 sm:p-6 space-y-4">
              <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                Order Summary
              </h2>

              <div className="space-y-2 text-sm py-3 border-y border-[#F1DDBB]">
                <div className="flex justify-between">
                  <span className="text-[#6B5A4A]">Subtotal</span>
                  <span className="font-semibold tabular-nums">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B5A4A]">Shipping</span>
                  <span className="font-semibold tabular-nums">
                    {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
                  </span>
                </div>
                <label className="flex items-center justify-between gap-2 pt-1 cursor-pointer">
                  <span className="inline-flex items-center gap-2 text-[#2A1A12]">
                    <input
                      type="checkbox"
                      checked={gauSevaAmount > 0}
                      onChange={(e) => setGauSevaAmount(e.target.checked ? 51 : 0)}
                      className="w-4 h-4 accent-[#7E0F15]"
                    />
                    <span>Add Gau Seva (+₹51)</span>
                  </span>
                  <span className="font-semibold tabular-nums">{formatINR(gauSevaAmount)}</span>
                </label>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-[#2A1A12]">Total</span>
                <span className="text-2xl font-bold text-[#7E0F15] tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="w-full min-h-[48px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        )}
      </SectionShell>

      {items.length > 0 && (
        <StickyCTA
          label="Checkout"
          price={grandTotal}
          priceLabel={`${totalItems} items`}
          onAction={() => router.push("/checkout")}
        />
      )}

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
