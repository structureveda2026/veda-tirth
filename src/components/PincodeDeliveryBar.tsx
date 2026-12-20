"use client";

import React, { useState } from "react";
import { CheckCircle2, MapPin, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { inputBaseClass } from "@/components/page";

const QUICK_PINS = [
  { label: "Varanasi", pin: "221001" },
  { label: "Ayodhya", pin: "224123" },
  { label: "Delhi", pin: "110001" },
  { label: "Mumbai", pin: "400001" },
];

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
    <section className="py-5 bg-[#FBEFD6] border-b border-[#F1DDBB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[16px] bg-white border border-[#E3D3B3] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-4 flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#FBEFD6] border border-[#E3D3B3] flex items-center justify-center text-[#7E0F15] shrink-0">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12]">
                Check Delivery to Your City
              </h2>
              <p className="text-xs text-[#6B5A4A] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#7E0F15]" aria-hidden="true" />
                <span>Vacuum-sealed temple dispatch</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2">
            <form onSubmit={handlePincodeSubmit} className="flex items-center gap-2">
              <label htmlFor="prasad-pincode-input" className="sr-only">
                6-digit delivery pincode
              </label>
              <input
                id="prasad-pincode-input"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter 6-digit PIN"
                className={inputBaseClass}
              />
              <button
                type="submit"
                className="shrink-0 min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold transition-colors"
              >
                Verify PIN
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-[#6B5A4A] font-medium mr-1">Quick test:</span>
              {QUICK_PINS.map((sample) => (
                <button
                  key={sample.pin}
                  type="button"
                  onClick={() => setPresetPincode(sample.pin)}
                  className={`px-2.5 py-1 rounded-full border text-xs font-semibold transition-colors ${
                    pinInput === sample.pin
                      ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                      : "bg-[#FFF9EF] text-[#2A1A12] border-[#E3D3B3] hover:border-[#B8893A]"
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 flex lg:justify-end">
            {isServiceable ? (
              <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[12px] bg-[#ECFDF5] border border-[#BBF7D0] text-sm font-medium text-[#166534] w-full lg:w-auto">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {pincodeCity ? `${pincodeCity}: ` : ""}
                  Delivery in {deliveryDays || "3–5 days"}
                </span>
              </div>
            ) : (
              <p className="text-xs text-[#6B5A4A]">
                Enter your pincode to check courier availability.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
