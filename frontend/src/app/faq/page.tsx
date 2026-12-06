"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { ChevronDown } from "lucide-react";

const DEVOTEE_FAQS = [
  {
    q: "What is the shelf-life of consecrated Temple Prasad?",
    a: "All Prasad boxes are prepared in pure Desi Cow Ghee without artificial preservatives and vacuum-sealed with food-grade oxygen absorbers. Dry sweets like Besan Laddoo, Mathura Peda, and Panchmeva have a shelf-life of 21 to 30 days at room temperature.",
  },
  {
    q: "What if I don't know my family Gotra?",
    a: "According to Vedic scriptures, if you do not know your ancestral Gotra, you may select 'Kashyap' Gotra during Sankalp booking. Maharishi Kashyap is revered as the universal Rishi lineage for all devotees.",
  },
  {
    q: "When will I receive my Puja Sankalp video on WhatsApp?",
    a: "Your 1080p HD Sankalp & Aarti video clip is shared on your registered WhatsApp number within 24 to 48 hours of the scheduled Puja Muhurat.",
  },
  {
    q: "How is Chadhava offered at the temple sanctum?",
    a: "Our temple coordinators procure fresh Bilva Patra, Sindoor Chola, Deep Daan diyas, or Til Tel at the Mandir and hand them to the sanctum Acharya who chants your Name and Gotra during the Arpan.",
  },
  {
    q: "How long does Prasad delivery take across India?",
    a: "Consecrated Prasad is dispatched via express air courier within 24 hours of the Puja/consecration and typically reaches metro cities in 2–4 days and other pincodes in 4–6 days.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7]">
      <Navbar />

      <section className="bg-gradient-to-r from-[#5E1212] via-[#7A1B1B] to-[#5E1212] text-white py-10 border-b border-[#D4AF37]/50">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
            Devotee Help Center
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-amber-100/90">
            Answers about Gotra rules, Prasad shelf-life, WhatsApp video delivery, and Chadhava.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 space-y-3">
        {DEVOTEE_FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="bg-white rounded-2xl border border-[#E8DFCE] overflow-hidden shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full min-h-[52px] px-5 py-4 flex items-center justify-between gap-3 text-left font-serif font-bold text-base text-[#261612] hover:bg-[#FAF5EB]/50 transition cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#7A1B1B] shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 pt-1 text-sm text-[#59443D] leading-relaxed border-t border-[#FAF5EB]">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </main>

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}
