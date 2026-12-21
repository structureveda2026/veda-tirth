"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Flame,
  Gift,
  Landmark,
  Lock,
  MapPin,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useCart, CartItem } from "@/context/CartContext";
import { useAccount } from "@/context/AccountContext";
import {
  PageHero,
  SectionShell,
  EmptyState,
  StickyCTA,
  formatINR,
} from "@/components/page";

function classifyCartItem(item: CartItem): "puja" | "chadhava" | "prasad" {
  const hay = `${item.product.badge || ""} ${item.product.id} ${item.product.slug || ""} ${item.product.name}`.toLowerCase();
  if (hay.includes("chadhava")) return "chadhava";
  if (hay.includes("puja") || hay.includes("sankalp")) return "puja";
  return "prasad";
}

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
    hasPhysicalPrasad,
    pincode,
    checkPincode,
  } = useCart();
  const { addresses } = useAccount();

  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    () => addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || ""
  );
  const [pinInput, setPinInput] = useState(pincode || "");
  const [couponCode, setCouponCode] = useState("");

  const pujaItems = items.filter((i) => classifyCartItem(i) === "puja");
  const chadhavaItems = items.filter((i) => classifyCartItem(i) === "chadhava");
  const prasadItems = items.filter((i) => classifyCartItem(i) === "prasad");

  const groups: { key: string; title: string; icon: React.ComponentType<{ className?: string }>; list: CartItem[] }[] = [
    { key: "puja", title: "Puja & Sankalp Seva", icon: Landmark, list: pujaItems },
    { key: "chadhava", title: "Temple Chadhava", icon: Flame, list: chadhavaItems },
    { key: "prasad", title: "Sacred Prasad", icon: Gift, list: prasadItems },
  ].filter((g) => g.list.length > 0);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) {
      toast.error("Enter a coupon code to apply.");
      return;
    }
    toast.info("No active coupon discount applies to this temple seva — best Dakshina is already applied.");
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pinInput.replace(/\D/g, "").slice(0, 6);
    if (clean.length !== 6) {
      toast.error("Please enter a valid 6-digit pincode.");
      return;
    }
    checkPincode(clean);
    toast.success(`Delivery availability updated for ${clean}`);
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12] pb-24 lg:pb-0">
      <Navbar />

      <PageHero
        title="Your Sacred Cart"
        description="Complete your offering with devotion."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
        ]}
        imageSrc="/hero_consecrated_prasad_thali.jpg"
        imageAlt="Consecrated temple prasad thali"
      />

      <SectionShell className="flex-1">
        {items.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your Sacred Cart is Empty"
            description="Add consecrated temple prasad or Chadhava offerings to begin."
            actionLabel="Continue Shopping"
            actionHref="/prasad"
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Categorized Cart Items + Delivery Address + Coupon */}
            <div className="lg:col-span-8 space-y-5">
              {groups.map((group) => {
                const GroupIcon = group.icon;
                return (
                  <section
                    key={group.key}
                    className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-4 sm:p-6 space-y-3.5 shadow-[0_6px_20px_rgba(126,15,21,0.06)]"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#EFE0C4]">
                      <h2 className="font-veda-serif text-lg sm:text-xl font-bold text-[#7E0F15] flex items-center gap-2">
                        <GroupIcon className="w-5 h-5 text-[#B84A14]" aria-hidden="true" />
                        <span>{group.title}</span>
                      </h2>
                      <span className="text-xs font-semibold text-[#6B5A4A]">
                        {group.list.length} {group.list.length === 1 ? "item" : "items"}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {group.list.map(({ product, quantity }) => (
                        <article
                          key={product.id}
                          className="rounded-xl border border-[#F1DDBB] bg-[#FFF8EB] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-3.5"
                        >
                          <img
                            src={product.images?.[0] || "/hero_prasad_box.jpg"}
                            alt={product.name}
                            className="w-full sm:w-24 h-28 sm:h-20 rounded-lg object-cover border border-[#EBD7B0] shrink-0"
                          />

                          <div className="flex-1 min-w-0">
                            <h3 className="font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12] leading-snug">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[#6B5A4A] mt-0.5 line-clamp-2">
                              {product.templeName}
                              {product.packageWeight ? ` · ${product.packageWeight}` : ""}
                              {product.shortDesc ? ` — ${product.shortDesc}` : ""}
                            </p>
                            <p className="mt-1.5 text-sm font-bold text-[#7E0F15] tabular-nums">
                              {formatINR(product.price)} <span className="text-xs font-normal text-[#6B5A4A]">each</span>
                            </p>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F1DDBB] shrink-0">
                            <p className="text-base sm:text-lg font-bold text-[#7E0F15] tabular-nums">
                              {formatINR(product.price * quantity)}
                            </p>

                            <div className="flex items-center gap-2">
                              <div className="inline-flex items-center rounded-full border border-[#E3CCA6] bg-[#FFFDF8]">
                                <button
                                  type="button"
                                  aria-label={`Decrease quantity of ${product.name}`}
                                  onClick={() =>
                                    quantity > 1
                                      ? updateQuantity(product.id, quantity - 1)
                                      : removeFromCart(product.id)
                                  }
                                  className="w-8 h-8 flex items-center justify-center text-[#7E0F15] hover:bg-[#FCECD2] rounded-l-full transition-colors"
                                >
                                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                                <span className="w-8 text-center text-sm font-bold tabular-nums">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase quantity of ${product.name}`}
                                  onClick={() => updateQuantity(product.id, quantity + 1)}
                                  className="w-8 h-8 flex items-center justify-center text-[#7E0F15] hover:bg-[#FCECD2] rounded-r-full transition-colors"
                                >
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>

                              <button
                                type="button"
                                aria-label={`Remove ${product.name}`}
                                onClick={() => {
                                  removeFromCart(product.id);
                                  toast.success(`${product.name} removed from cart`);
                                }}
                                className="w-8 h-8 rounded-full border border-[#F1DDBB] bg-white hover:bg-[#FEF2F2] text-[#9A3412] flex items-center justify-center transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}

              {/* Delivery Address Selection */}
              {hasPhysicalPrasad && (
                <section className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-4 sm:p-6 space-y-3.5 shadow-[0_6px_20px_rgba(126,15,21,0.06)]">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#B84A14]" aria-hidden="true" />
                      <span>Delivery Address</span>
                    </h2>
                    <Link
                      href="/account/addresses"
                      className="text-xs font-semibold text-[#7E0F15] hover:underline"
                    >
                      Manage Addresses
                    </Link>
                  </div>

                  {addresses.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {addresses.map((addr) => {
                        const active = selectedAddressId === addr.id;
                        return (
                          <label
                            key={addr.id}
                            className={`rounded-xl border p-3.5 cursor-pointer flex items-start gap-2.5 transition-colors ${
                              active
                                ? "border-[#7E0F15] bg-[#FCECD2]/70"
                                : "border-[#EFE0C4] bg-[#FFF8EB] hover:border-[#D9A441]"
                            }`}
                          >
                            <input
                              type="radio"
                              name="cartAddress"
                              checked={active}
                              onChange={() => {
                                setSelectedAddressId(addr.id);
                                checkPincode(addr.pincode);
                              }}
                              className="mt-1 accent-[#7E0F15] shrink-0"
                            />
                            <span className="text-xs leading-relaxed min-w-0">
                              <strong className="block text-sm text-[#2A1A12]">
                                {addr.fullName} ({addr.label})
                              </strong>
                              <span className="block text-[#5A4634]">
                                {addr.streetAddress}, {addr.city} - {addr.pincode}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  ) : (
                    <form onSubmit={handleCheckPincode} className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pinInput}
                        onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter 6-digit delivery pincode"
                        className="flex-1 min-h-[42px] px-3.5 rounded-xl border border-[#E3CCA6] bg-[#FFFDF8] text-sm text-[#2A1A12] focus:outline-none focus:border-[#7E0F15]"
                      />
                      <button
                        type="submit"
                        className="min-h-[42px] px-5 rounded-full border border-[#7E0F15]/40 bg-[#FCECD2] hover:bg-[#7E0F15] hover:text-white text-[#7E0F15] text-xs font-semibold transition-colors"
                      >
                        Check Delivery
                      </button>
                    </form>
                  )}
                </section>
              )}

              {/* Continue Shopping */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Link
                  href="/prasad"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#7E0F15] hover:underline underline-offset-4"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Continue Shopping</span>
                </Link>
                <Link
                  href="/all-pujas"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5A4634] hover:text-[#7E0F15]"
                >
                  <span>Explore Temple Pujas</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Column: Sticky Order Summary + Coupon + Trust */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 space-y-4 shadow-[0_8px_24px_rgba(126,15,21,0.06)]">
                <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                  Order Summary ({totalItems})
                </h2>

                <div className="space-y-2.5 text-sm py-3 border-y border-[#EFE0C4]">
                  <div className="flex justify-between">
                    <span className="text-[#5A4634]">Subtotal</span>
                    <span className="font-semibold tabular-nums">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5A4634]">Delivery Charges</span>
                    <span className="font-semibold tabular-nums">
                      {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5A4634]">Discount</span>
                    <span className="font-semibold text-[#2F6B2F] tabular-nums">₹0</span>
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
                  <span className="font-bold text-base text-[#2A1A12]">Total Amount</span>
                  <span className="text-2xl font-bold text-[#7E0F15] tabular-nums">
                    {formatINR(grandTotal)}
                  </span>
                </div>

                {/* Coupon Section */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2 pt-1">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#7E0F15] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Have a Coupon?"
                      aria-label="Coupon code"
                      className="w-full min-h-[40px] pl-8 pr-3 rounded-xl border border-[#E3CCA6] bg-[#FFFDF8] text-xs sm:text-sm text-[#2A1A12] focus:outline-none focus:border-[#7E0F15]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[40px] px-4 rounded-xl border border-[#D9A441] bg-[#FCECD2] hover:bg-[#7E0F15] hover:text-white text-xs font-semibold text-[#7E0F15] transition-colors shrink-0"
                  >
                    Apply
                  </button>
                </form>

                <Link
                  href="/checkout"
                  className="w-full min-h-[48px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm sm:text-[15px] font-semibold shadow-[0_6px_16px_rgba(126,15,21,0.24)] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Lock className="w-4 h-4 text-[#F3D58A]" aria-hidden="true" />
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {/* 3 Trust Badges */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: ShieldCheck, label: "Secure Payment" },
                  { icon: Sparkles, label: "100% Sacred" },
                  { icon: RefreshCw, label: "Seal Guarantee" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-2.5 text-center flex flex-col items-center gap-1"
                  >
                    <Icon className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
                    <span className="text-[11px] font-bold text-[#2A1A12] leading-tight">{label}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        )}
      </SectionShell>

      {items.length > 0 && (
        <StickyCTA
          label="Proceed to Checkout"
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
