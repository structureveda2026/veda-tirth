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
    <div className="bg-gradient-to-r from-[#1F0404] via-[#2A0606] to-[#1F0404] border-b-2 border-[#D4AF37]/50 py-3 sm:py-3.5 shadow-xl relative z-20 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-6">
          
          {/* Left Title & Security Badge */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 w-full lg:w-auto justify-between lg:justify-start">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-serif font-bold text-white text-xs sm:text-sm tracking-wide">
                    Check Delivery to Your City
                  </span>
                  <span className="hidden sm:inline-block text-[10px] text-amber-300/80 font-medium font-devanagari">
                    (पवित्र प्रेषण जाँच)
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-amber-200/70 hidden xs:block">
                  Tamper-proof sealed box directly from holy sanctum
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-600/70 text-emerald-300 text-[10px] sm:text-xs font-semibold flex-shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Tamper-Proof Sealed</span>
            </div>
          </div>

          {/* Center Form & Quick Test Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full lg:w-auto">
            {/* Input Form */}
            <form onSubmit={handlePincodeSubmit} className="flex gap-1.5 w-full sm:w-auto">
              <input
                type="text"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter 6-digit PIN"
                className="w-full sm:w-44 px-3 py-2 sm:py-2.5 rounded-xl border border-[#D4AF37]/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-xs sm:text-sm font-semibold text-white bg-black/60 placeholder-amber-200/40 text-center min-h-[42px] sm:min-h-[44px]"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] hover:from-[#E5C158] hover:to-[#D4AF37] text-[#3D0C0C] font-black px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all whitespace-nowrap active:scale-95 cursor-pointer flex-shrink-0 min-h-[42px] sm:min-h-[44px] flex items-center justify-center"
              >
                Verify
              </button>
            </form>

            {/* Quick Test Chips */}
            <div className="flex items-center gap-1.5 flex-wrap justify-center text-[10px]">
              <span className="font-semibold text-amber-200/80 hidden md:inline">Quick Test:</span>
              <button
                type="button"
                onClick={() => setPresetPincode("221001")}
                className={`px-2.5 py-1.5 rounded-lg border transition cursor-pointer font-medium min-h-[34px] flex items-center justify-center ${
                  pinInput === "221001"
                    ? "bg-[#D4AF37] text-[#3D0C0C] border-[#D4AF37] font-bold"
                    : "bg-black/40 hover:bg-black/60 text-amber-200 border-[#D4AF37]/30"
                }`}
              >
                Kashi 221001
              </button>
              <button
                type="button"
                onClick={() => setPresetPincode("224123")}
                className={`px-2.5 py-1.5 rounded-lg border transition cursor-pointer font-medium min-h-[34px] flex items-center justify-center ${
                  pinInput === "224123"
                    ? "bg-[#D4AF37] text-[#3D0C0C] border-[#D4AF37] font-bold"
                    : "bg-black/40 hover:bg-black/60 text-amber-200 border-[#D4AF37]/30"
                }`}
              >
                Ayodhya 224123
              </button>
              <button
                type="button"
                onClick={() => setPresetPincode("110001")}
                className={`px-2.5 py-1.5 rounded-lg border transition cursor-pointer font-medium min-h-[34px] flex items-center justify-center ${
                  pinInput === "110001"
                    ? "bg-[#D4AF37] text-[#3D0C0C] border-[#D4AF37] font-bold"
                    : "bg-black/40 hover:bg-black/60 text-amber-200 border-[#D4AF37]/30"
                }`}
              >
                Delhi 110001
              </button>
              <button
                type="button"
                onClick={() => setPresetPincode("400001")}
                className={`px-2.5 py-1.5 rounded-lg border transition cursor-pointer font-medium min-h-[34px] flex items-center justify-center ${
                  pinInput === "400001"
                    ? "bg-[#D4AF37] text-[#3D0C0C] border-[#D4AF37] font-bold"
                    : "bg-black/40 hover:bg-black/60 text-amber-200 border-[#D4AF37]/30"
                }`}
              >
                Mumbai 400001
              </button>
            </div>
          </div>

          {/* Right Live Serviceability Result */}
          {isServiceable ? (
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 bg-emerald-950/80 px-3 py-2 rounded-xl border border-emerald-600/70 shadow-sm w-full lg:w-auto justify-center min-h-[40px]">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span className="text-center sm:text-left">
                Serviceable for <strong className="text-white">{pincodeCity}</strong> • Guaranteed dispatch in{" "}
                <span className="text-[#FFB300] underline">{deliveryDays} Days</span>!
              </span>
            </div>
          ) : (
            <div className="text-[11px] text-amber-200/70 hidden lg:flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Pan-India Sacred Express Delivery</span>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
