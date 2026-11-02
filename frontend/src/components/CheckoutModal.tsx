"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import {
  X,
  ShieldCheck,
  Sparkles,
  MapPin,
  Phone,
  User,
  Heart,
  CheckCircle2,
  Lock,
  ArrowRight,
  Scroll,
  CreditCard,
  Zap,
  Package,
} from "lucide-react";
import { triggerMarigoldShower } from "@/lib/vedicConfetti";
import { playShankhChime } from "@/lib/vedicAudio";

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    items,
    subtotal,
    shippingFee,
    gauSevaAmount,
    grandTotal,
    pincode,
    pincodeCity,
    sankalp,
    updateSankalp,
    clearCart,
    setActiveOrder,
    setIsTrackOrderOpen,
  } = useCart();

  const [fullName, setFullName] = useState(sankalp.devoteeName || "Ramesh Sharma");
  const [phone, setPhone] = useState("9876543210");
  const [address, setAddress] = useState("Flat 402, Shanti Kunj Apartments, MG Road");
  const [city, setCity] = useState(pincodeCity || "Varanasi");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCheckoutOpen) return null;

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const generatedOrderId = `TS-${Math.floor(100000 + Math.random() * 900000)}`;
      const completedOrder = {
        orderId: generatedOrderId,
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        items: [...items],
        total: grandTotal,
        sankalp: {
          ...sankalp,
          devoteeName: fullName,
        },
        address,
        city,
        pincode,
        statusStep: 1, // 1: Order Placed & Sanctum Blessing Scheduled
      };

      setActiveOrder(completedOrder);
      clearCart();
      setIsProcessing(false);
      setIsCheckoutOpen(false);
      setIsTrackOrderOpen(true);

      // Auspicious celebration
      if (typeof window !== "undefined") {
        const soundPref = localStorage.getItem("vedatirth_sound");
        if (soundPref !== "false") {
          playShankhChime();
        }
        triggerMarigoldShower();
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-[#FFFDF9] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border-2 border-[#D4AF37] my-2 sm:my-6 max-h-[96vh] sm:max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-3.5 sm:p-5 bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#7A1B1B] text-amber-100 flex items-center justify-between border-b border-[#D4AF37]/50">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-[#D4AF37] text-[#480D0D] font-bold flex items-center justify-center text-xs">
              ॐ
            </span>
            <div>
              <p className="text-[10px] sm:text-xs font-bold text-amber-200 uppercase tracking-wider">
                Sacred Offering Checkout
              </p>
              <h3 className="font-serif text-base sm:text-lg font-bold text-white">
                Devotee Sankalp & Shipping Address (संकल्प व पता)
              </h3>
            </div>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-1 rounded-full hover:bg-white/10 text-amber-200 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <form onSubmit={handleCompleteOrder} className="flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-5 sm:space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 7 Columns: Form fields */}
            <div className="lg:col-span-7 space-y-5">
              {/* Section 1: Sacred Devotee Sankalp Details */}
              <div className="bg-[#FAF5EB] p-4 sm:p-5 rounded-2xl border border-[#D4AF37]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-sm font-bold text-[#7A1B1B] flex items-center gap-1.5 uppercase tracking-wider">
                    <Scroll className="w-4 h-4 text-[#E65100]" />
                    1. Sacred Sankalp Details (संकल्प विवरण)
                  </h4>
                  <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    Included Free
                  </span>
                </div>
                <p className="text-xs text-stone-600">
                  These names will be chanted during the temple offering and printed on the personalized sanctified certificate inside your box.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-stone-800 block mb-1">
                      Devotee / Head of Family Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        updateSankalp("devoteeName", e.target.value);
                      }}
                      placeholder="e.g. Ramesh Chandra Sharma"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#E65100] focus:outline-none bg-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-800 block mb-1">
                      Family Gotra (गोत्र) *
                    </label>
                    <input
                      type="text"
                      required
                      value={sankalp.gotra}
                      onChange={(e) => updateSankalp("gotra", e.target.value)}
                      placeholder="e.g. Kashyap, Bhardwaj, Shiva"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#E65100] focus:outline-none bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-800 block mb-1">
                    Occasion / Sacred Intention (संकल्प का उद्देश्य)
                  </label>
                  <select
                    value={sankalp.occasion}
                    onChange={(e) => updateSankalp("occasion", e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#E65100] focus:outline-none bg-white font-medium text-stone-800"
                  >
                    <option value="Family Blessing & Wellbeing (पारिवारिक सुख-शांति)">
                      Family Blessing & Wellbeing (पारिवारिक सुख-शांति)
                    </option>
                    <option value="Birthday & Long Life (जन्मदिन व दीर्घायु)">
                      Birthday & Long Life (जन्मदिन व दीर्घायु)
                    </option>
                    <option value="Health & Healing (आरोग्य एवं स्वास्थ्य लाभ)">
                      Health & Healing (आरोग्य एवं स्वास्थ्य लाभ)
                    </option>
                    <option value="Griha Pravesh & Home Sanctity (गृह प्रवेश)">
                      Griha Pravesh & Home Sanctity (गृह प्रवेश)
                    </option>
                    <option value="Ancestral Peace & Shraddha (पितृ शांति)">
                      Ancestral Peace & Shraddha (पितृ शांति)
                    </option>
                  </select>
                </div>
              </div>

              {/* Section 2: Delivery Address & Phone for WhatsApp Dispatch */}
              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-sm space-y-3">
                <h4 className="font-serif text-sm font-bold text-stone-900 flex items-center gap-1.5 uppercase tracking-wider">
                  <MapPin className="w-4 h-4 text-[#E65100]" />
                  2. Delivery Address & Updates (पता विवरण)
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-stone-800 block mb-1">
                      WhatsApp Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#E65100] focus:outline-none"
                    />
                    <span className="text-[10px] text-stone-500 mt-0.5 block">
                      Live dispatch & courier tracking updates sent here.
                    </span>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-800 block mb-1">
                      Delivery PIN Code *
                    </label>
                    <input
                      type="text"
                      disabled
                      value={pincode}
                      className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-100 font-bold text-stone-700 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-800 block mb-1">
                    Complete House / Flat / Street Address *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House No., Building Name, Street, Landmark"
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-[#E65100] focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 3: Payment Selection */}
              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-sm space-y-3">
                <h4 className="font-serif text-sm font-bold text-stone-900 flex items-center gap-1.5 uppercase tracking-wider">
                  <Lock className="w-4 h-4 text-[#E65100]" />
                  3. Auspicious Dakshina & Payment
                </h4>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("upi")}
                    className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                      paymentMethod === "upi"
                        ? "border-[#E65100] bg-orange-50 text-[#BF360C]"
                        : "border-stone-200 text-stone-700 hover:bg-stone-50"
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> UPI (GPay / PhonePe)
                    </span>
                    <span className="text-[10px] font-normal text-stone-500">Instant & Recommended</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                      paymentMethod === "card"
                        ? "border-[#E65100] bg-orange-50 text-[#BF360C]"
                        : "border-stone-200 text-stone-700 hover:bg-stone-50"
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <CreditCard className="w-3.5 h-3.5 text-[#E65100]" /> Debit / Credit Card
                    </span>
                    <span className="text-[10px] font-normal text-stone-500">All Major Banks</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                      paymentMethod === "cod"
                        ? "border-[#E65100] bg-orange-50 text-[#BF360C]"
                        : "border-stone-200 text-stone-700 hover:bg-stone-50"
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <Package className="w-3.5 h-3.5 text-emerald-700" /> Pay on Delivery
                    </span>
                    <span className="text-[10px] font-normal text-stone-500">Cash on Arrival</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Live Certificate Preview & Order Summary */}
            <div className="lg:col-span-5 space-y-5">
              {/* Auspicious Consecrated Certificate Live Preview */}
              <div className="relative rounded-2xl p-4 bg-gradient-to-b from-[#FFFDF7] to-[#FAF2CE] border-2 border-[#D4AF37] shadow-lg text-center space-y-2">
                <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#7A1B1B] uppercase tracking-wider bg-white/80 px-2 py-0.5 rounded-full border border-amber-300">
                  <Sparkles className="w-3 h-3 text-[#E65100]" /> Live Box Inscription
                </div>
                <div className="text-2xl font-serif text-[#7A1B1B] font-bold">
                  ॐ स्वस्ति
                </div>
                <p className="font-serif text-sm font-bold text-stone-800">
                  Devotee Blessing Certificate
                </p>
                <div className="bg-white/80 p-3 rounded-xl border border-amber-200/80 text-xs space-y-1">
                  <p className="text-stone-500 text-[11px]">Consecrated for:</p>
                  <p className="font-bold text-[#7A1B1B] text-sm">
                    {fullName || "Devotee Family"}
                  </p>
                  <p className="text-stone-600 font-medium">
                    Gotra: <span className="font-bold text-stone-900">{sankalp.gotra || "Kashyap"}</span>
                  </p>
                  <p className="text-[11px] text-stone-500 italic">
                    "{sankalp.occasion}"
                  </p>
                </div>
                <p className="text-[10px] text-amber-900 font-semibold">
                  (This gold-foiled certificate is sanctified at the altar and enclosed inside your parcel)
                </p>
              </div>

              {/* Order Summary Breakdown */}
              <div className="bg-[#FAF5EB] p-4 rounded-2xl border border-amber-200/80 space-y-3">
                <h5 className="font-serif text-xs font-bold text-[#7A1B1B] uppercase tracking-wider">
                  Order Summary ({items.length} Offerings)
                </h5>

                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between text-xs text-stone-700 bg-white p-2 rounded-lg border border-amber-100"
                    >
                      <div className="truncate mr-2">
                        <span className="font-bold">{item.quantity}x</span>{" "}
                        <span>{item.product.name}</span>
                      </div>
                      <span className="font-semibold whitespace-nowrap text-[#E65100]">
                        ₹{item.product.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-amber-200 space-y-1 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-bold text-stone-900">₹{subtotal}</span>
                  </div>
                  {gauSevaAmount > 0 && (
                    <div className="flex justify-between text-amber-900 font-medium">
                      <span>Gau Seva Daan:</span>
                      <span>₹{gauSevaAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Express Delivery:</span>
                    <span>
                      {shippingFee === 0 ? (
                        <span className="text-emerald-700 font-bold">FREE</span>
                      ) : (
                        `₹${shippingFee}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-amber-200 text-sm font-bold text-[#261612]">
                    <span>Total Amount:</span>
                    <span className="text-xl font-black text-[#E65100]">
                      ₹{grandTotal}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-orange-900/20 active:scale-95 transition disabled:opacity-75"
                >
                  {isProcessing ? (
                    <span>Chanting Auspicious Sankalp...</span>
                  ) : (
                    <>
                      <span>Confirm & Place Sacred Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
