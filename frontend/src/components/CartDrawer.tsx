"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Sparkles,
  ShieldCheck,
  Truck,
  Heart,
  ArrowRight,
} from "lucide-react";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    shippingFee,
    gauSevaAmount,
    setGauSevaAmount,
    grandTotal,
    pincode,
    pincodeCity,
    deliveryDays,
    setIsCheckoutOpen,
  } = useCart();

  if (!isCartOpen) return null;

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-full sm:max-w-md bg-[#FFFDF9] shadow-2xl border-l-2 border-[#D4AF37] flex flex-col h-full">
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#7A1B1B] text-amber-100 flex items-center justify-between border-b border-[#D4AF37]/50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-300" />
              <h3 className="font-serif text-lg font-bold text-white">
                Your Prasad Thali (प्रसाद थाली)
              </h3>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 text-amber-200 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery & Pincode Strip */}
          <div className="bg-[#FAF5EB] px-4 py-2.5 border-b border-amber-200/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-[#7A1B1B] font-semibold">
              <Truck className="w-3.5 h-3.5 text-[#E65100]" />
              <span>Delivering to: <strong>{pincode}</strong> ({pincodeCity || "India"})</span>
            </div>
            <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              ⚡ {deliveryDays || 3} Days
            </span>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-[#E65100]">
                  <ShoppingBag className="w-8 h-8 opacity-60" />
                </div>
                <h4 className="font-serif text-lg font-bold text-stone-800">
                  Your Thali is Empty
                </h4>
                <p className="text-xs text-stone-500 max-w-xs">
                  Choose sacred prasad offerings from Kashi, Ayodhya, or Vrindavan to seek divine blessings.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 bg-[#E65100] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow transition hover:bg-[#BF360C]"
                >
                  Browse Prasad Store
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-sm flex items-start gap-3 relative group"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover border border-amber-200 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-[10px] font-bold uppercase text-[#7A1B1B] truncate">
                      {item.product.templeName}
                    </p>
                    <h5 className="font-serif text-xs font-bold text-stone-900 truncate">
                      {item.product.name}
                    </h5>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-bold text-[#E65100]">
                        ₹{item.product.price}
                      </span>
                      <span className="text-[11px] text-stone-400 line-through">
                        ₹{item.product.originalPrice}
                      </span>
                    </div>

                    {/* Quantity controls */}
                    <div className="pt-1 flex items-center justify-between">
                      <div className="flex items-center border border-stone-300 rounded-lg bg-stone-50">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-stone-600 hover:text-black font-bold text-xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 py-0.5 text-xs font-bold text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-stone-600 hover:text-black font-bold text-xs"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-stone-400 hover:text-red-600 p-1 transition"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Optional Gau Seva / Gaushala Daan Contribution */}
            {items.length > 0 && (
              <div className="mt-4 p-3.5 bg-amber-50/80 rounded-2xl border border-amber-300/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#7A1B1B] flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-red-600" /> Sacred Gau Seva Daan (गौ सेवा)
                  </span>
                  <span className="text-[10px] text-stone-500 font-medium">
                    Optional Seva
                  </span>
                </div>
                <p className="text-[11px] text-stone-600 leading-normal">
                  Contribute towards green fodder and shelter for sacred Indian desi cows at Vrindavan & Kashi gaushalas.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  {[0, 21, 51, 101, 251].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setGauSevaAmount(amt)}
                      className={`text-xs font-bold py-1 px-2.5 rounded-lg border transition ${
                        gauSevaAmount === amt
                          ? "bg-[#7A1B1B] text-amber-100 border-[#7A1B1B]"
                          : "bg-white text-stone-700 border-stone-300 hover:border-amber-400"
                      }`}
                    >
                      {amt === 0 ? "None" : `₹${amt}`}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer / Price Breakdown */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 bg-[#FAF5EB] border-t border-amber-200/90 space-y-3">
              <div className="space-y-1.5 text-xs text-stone-700">
                <div className="flex justify-between">
                  <span>Prasad Offerings Subtotal:</span>
                  <span className="font-semibold text-stone-900">₹{subtotal}</span>
                </div>
                {gauSevaAmount > 0 && (
                  <div className="flex justify-between text-amber-900 font-medium">
                    <span>Gau Seva Contribution:</span>
                    <span>₹{gauSevaAmount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Express Tamper-Safe Courier:</span>
                  <span>
                    {shippingFee === 0 ? (
                      <span className="text-emerald-700 font-bold">FREE (Above ₹999)</span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-amber-200 text-sm font-bold text-[#261612]">
                  <span>Total Payable:</span>
                  <span className="text-xl font-black text-[#E65100]">
                    ₹{grandTotal}
                  </span>
                </div>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-orange-900/20 active:scale-95 transition"
              >
                <span>Proceed to Devotee Sankalp & Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-stone-500 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>100% Secure Checkout • FSSAI Food Safe</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
