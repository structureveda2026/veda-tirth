"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { MapPin, ShieldCheck, CheckCircle2, Truck } from "lucide-react";

export default function PincodeDeliveryBar() {
  const { pincode, pincodeCity, deliveryDays, isServiceable, checkPincode } = useCart();
  const [pinInput, setPinInput] = useState(pincode || "221001");

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim()) {
      checkPincode(pinInput.trim());
    }
  };

  const setPresetPincode = (pin: string) => {
    setPinInput(pin);
    checkPincode(pin);
  };

  return (
    <section className="py-5 sm:py-7 bg-[#FAF5EB] relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Royal Velvet Maroon Card - Symmetrical, Balanced Alignment */}
        <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#380A0A] via-[#4D0D0D] to-[#2E0707] border-2 border-[#D9A441] p-4 sm:p-6 lg:p-7 shadow-2xl overflow-hidden">
          {/* Subtle Golden Mandala Watermark */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#D9A441_1.5px,transparent_1.5px)] [background-size:24px_24px]" />
          <div className="absolute top-0 right-1/4 w-72 h-72 bg-amber-500/10 rounded-[8px] blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center relative z-10">
            
            {/* 1. Left Column (lg:col-span-4): Title, Icon & Sanctum Assurance */}
            <div className="lg:col-span-4 flex items-center gap-3 sm:gap-3.5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-[#FF6F00] to-[#E65100] text-white border-2 border-[#D9A441] flex items-center justify-center flex-shrink-0 shadow-lg">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <h3 className="font-sans font-bold text-white text-sm sm:text-base lg:text-lg tracking-tight drop-shadow-md">
                    Check Delivery to Your City
                  </h3>
                  <span className="font-devanagari text-[13px] sm:text-[13px] font-bold text-amber-300">
                    ॥ पवित्र प्रेषण जाँच ॥
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[13px] sm:text-[13px] text-amber-100/90 font-medium">
                  <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 text-[13px] font-extrabold px-2 py-0.5 rounded-[8px] border border-emerald-400/60">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" /> Tamper-Proof
                  </span>
                  <span>•</span>
                  <span>19,000+ PIN Codes</span>
                </div>
              </div>
            </div>

            {/* 2. Center Column (lg:col-span-5): Search Form & Structured Quick Test Row */}
            <div className="lg:col-span-5 flex flex-col gap-2.5 w-full">
              <form onSubmit={handlePincodeSubmit} className="flex items-center gap-2 w-full">
                <div className="relative flex-1">
                  <input
                    type="text"
                    maxLength={6}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter 6-digit PIN (e.g. 221001)"
                    className="w-full h-11 px-3.5 sm:px-4 rounded-xl border-2 border-[#D9A441] focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-400 text-[13px] sm:text-sm font-black text-[#111111] bg-white placeholder-stone-400 shadow-inner"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-[#FF6F00] via-[#E65100] to-[#FF6F00] hover:brightness-110 text-white font-black text-[13px] sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer whitespace-nowrap flex items-center justify-center border border-[#D9A441] flex-shrink-0"
                >
                  Verify PIN
                </button>
              </form>

              {/* Quick Test Chips - Balanced 4-Col Grid Under the Input */}
              <div className="flex items-center gap-2 w-full text-[13px]">
                <span className="text-[13px] font-bold uppercase tracking-wider text-amber-300/80 shrink-0">
                  Quick Test:
                </span>
                <div className="grid grid-cols-4 gap-1.5 flex-1">
                  {[
                    { label: "Kashi", pin: "221001" },
                    { label: "Ayodhya", pin: "224123" },
                    { label: "Delhi", pin: "110001" },
                    { label: "Mumbai", pin: "400001" },
                  ].map((sample) => (
                    <button
                      key={sample.pin}
                      type="button"
                      onClick={() => setPresetPincode(sample.pin)}
                      className={`py-1 px-1 rounded-lg border text-[13px] sm:text-[13px] transition cursor-pointer font-bold text-center truncate ${
                        pinInput === sample.pin
                          ? "bg-[#D9A441] text-[#111111] border-[#D9A441] shadow-xs font-black"
                          : "bg-black/40 hover:bg-black/60 text-amber-200 border-[#D9A441]/40"
                      }`}
                    >
                      {sample.label} <span className="hidden xs:inline">{sample.pin}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Right Column (lg:col-span-3): Delivery Serviceability Result Badge */}
            <div className="lg:col-span-3 flex justify-start lg:justify-end w-full">
              {isServiceable ? (
                <div className="flex items-center gap-2.5 text-[13px] font-bold bg-emerald-950/90 text-emerald-100 px-3.5 py-2.5 rounded-2xl border-2 border-emerald-400 shadow-lg w-full lg:w-auto min-h-[46px]">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 flex-shrink-0" />
                  <div className="text-left leading-tight">
                    <p className="text-white text-[13px] sm:text-sm">
                      Serviceable for <strong className="text-amber-300 font-black">{pincodeCity}</strong>
                    </p>
                    <p className="text-[13px] sm:text-[13px] text-emerald-300 font-semibold mt-0.5">
                      Guaranteed Dispatch in <span className="underline text-white font-extrabold">{deliveryDays} Days</span>!
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-[13px] font-bold text-amber-200 bg-black/50 px-3.5 py-2.5 rounded-2xl border border-[#D9A441]/60 w-full lg:w-auto justify-center min-h-[46px]">
                  <Truck className="w-4 h-4 text-[#FF6F00]" />
                  <span>Pan-India Express Speed Post</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
