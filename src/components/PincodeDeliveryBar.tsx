"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { MapPin, ShieldCheck, CheckCircle2, Truck } from "lucide-react";

export default function PincodeDeliveryBar() {
  const { pincode, pincodeCity, deliveryDays, isServiceable, checkPincode } = useCart();
  const [pinInput, setPinInput] = useState(pincode || "");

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
    <section className="py-5 sm:py-7 bg-[#FFF8DB] relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border border-[#E5E5E5] p-4 sm:p-6 lg:p-7 shadow-[0_2px_8px_rgba(17,17,17,0.04)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center relative z-10">
            
            {/* 1. Left Column (lg:col-span-4): Title & Icon */}
            <div className="lg:col-span-4 flex items-center gap-3 sm:gap-3.5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#FFF8DB] text-[#111111] border border-[#E5E5E5] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#111111]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <h3 className="font-sans font-bold text-[#111111] text-base sm:text-lg tracking-tight">
                    Check Delivery to Your City
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-[14px] text-[#555555] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#111111]" />
                  <span>Sealed Temple Dispatch</span>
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
                    placeholder="Enter 6-digit PIN"
                    className="w-full h-11 px-3.5 sm:px-4 rounded-xl border border-[#E5E5E5] focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#FFD21F] text-[14px] font-semibold text-[#111111] bg-white placeholder-[#555555]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 px-4 sm:px-6 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[14px] transition-colors active:scale-95 cursor-pointer whitespace-nowrap flex items-center justify-center flex-shrink-0"
                >
                  Verify PIN
                </button>
              </form>

              {/* Quick Test Chips - Balanced 4-Col Grid Under the Input */}
              <div className="flex items-center gap-2 w-full text-[14px]">
                <span className="text-[14px] font-medium text-[#555555] shrink-0">
                  Quick test:
                </span>
                <div className="grid grid-cols-4 gap-1.5 flex-1">
                  {[
                    { label: "Varanasi", pin: "221001" },
                    { label: "Ayodhya", pin: "224123" },
                    { label: "Delhi", pin: "110001" },
                    { label: "Mumbai", pin: "400001" },
                  ].map((sample) => (
                    <button
                      key={sample.pin}
                      type="button"
                      onClick={() => setPresetPincode(sample.pin)}
                      className={`py-1 px-1 rounded-lg border text-[14px] transition cursor-pointer font-semibold text-center truncate ${
                        pinInput === sample.pin
                          ? "bg-[#FFD21F] text-[#111111] border-[#111111]"
                          : "bg-[#FFFFFF] hover:bg-[#FFF8DB] text-[#111111] border-[#E5E5E5]"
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
                <div className="flex items-center gap-2.5 text-[14px] font-medium bg-[#FFF8DB] text-[#111111] px-3.5 py-2.5 rounded-[12px] border border-[#E5E5E5] w-full lg:w-auto min-h-[46px]">
                  <CheckCircle2 className="w-4 h-4 text-[#111111] flex-shrink-0" />
                  <div className="text-left leading-tight">
                    <p className="text-[#111111] text-[14px]">
                      Serviceable for <strong className="font-semibold">{pincodeCity}</strong>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-[14px] font-medium text-[#111111] bg-[#FFFFFF] px-3.5 py-2.5 rounded-[12px] border border-[#E5E5E5] w-full lg:w-auto justify-center min-h-[46px]">
                  <Truck className="w-4 h-4 text-[#111111]" />
                  <span>Enter PIN to check availability</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
