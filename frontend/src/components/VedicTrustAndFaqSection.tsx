"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  ChevronDown,
  Sparkles,
  HelpCircle,
  PhoneCall,
  MessageCircle,
} from "lucide-react";
import { DiyaIcon, KalashIcon, TrishulIcon } from "@/components/icons/VedicIcons";

interface FAQItem {
  q: string;
  hindiQ: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    q: "How is the prasad guaranteed to be authentic from the temple sanctum?",
    hindiQ: "महाप्रसाद सीधे मन्दिर से ही प्राप्त होता है, इसका क्या प्रमाण है?",
    a: "Every single offering is directly procured from registered temple seva trusts and authorized archakas of Kashi Vishwanath, Ayodhya Ram Janmabhoomi, and Vrindavan Banke Bihari. Offerings are consecrated at the deity's lotus feet during morning Mangala/Bhog Aarti before immediate food-safe packaging with tamper-evident serial security seals.",
  },
  {
    q: "How does the prasad remain 100% fresh during express courier transit?",
    hindiQ: "कूरियर यात्रा के दौरान प्रसाद ताजा और शुद्ध कैसे रहता है?",
    a: "We utilize multi-layer food-grade vacuum sealing technology with active oxygen absorbers inside gold-embossed presentation boxes. This prevents any bacterial contact or moisture degradation, providing up to 30 days of sanctum freshness without a single artificial preservative.",
  },
  {
    q: "How does the Remote Online Puja & Gotra Sankalp process work?",
    hindiQ: "ऑनलाइन पूजा में गोत्र संकल्प और वीडियो दर्शन कैसे होता है?",
    a: "Upon booking, our Acharya records your full family Gotra, Nakshatra, and specific Sankalp prayer. During the ritual at the holy shrine, your name is audibly chanted in the Vedic Sankalp. You receive a personalized live WhatsApp video call or full 1080p HD video proof, followed by express dispatch of the consecrated prasad box.",
  },
  {
    q: "Can I track my delivery and what happens if the outer seal is damaged?",
    hindiQ: "ऑर्डर को कैसे ट्रैक करें और यदि डिब्बा क्षतिग्रस्त हो तो क्या होगा?",
    a: "You receive instant WhatsApp and SMS live tracking via Bluedart and India Speed Post. If any package arrives with a compromised holy seal or transit damage, our Devotee Care team immediately dispatches a fresh consecrated replacement with zero additional dakshina.",
  },
  {
    q: "What sacred items are included in every Prasad Hamper?",
    hindiQ: "प्रत्येक प्रसाद डिब्बे में कौन-कौन सी पावन वस्तुएं शामिल हैं?",
    a: "Along with the deity's consecrated Desi Ghee sweets, every hamper includes an authentic sealed vial of Holy Gangajal / Sarayu Jal, energized temple Raksha Sutra (Kalava), blessed Bhasma / Chandan, and a sacred deity blessings token for your home altar.",
  },
];

export default function VedicTrustAndFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-8 sm:py-10 bg-[#FFFFFF] via-[#FAF5EB] to-[#FFFFFF] border-t border-[#D9A441]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6 space-y-2">
          <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111111]">
            Frequently Asked <span className="text-[#D9A441] font-black">Devotee Questions</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our sacred sourcing, Vedic Pandit authentication, vacuum packaging, and express doorstep delivery.
          </p>
        </div>

        {/* Accordion List - Compact Cards */}
        <div className="max-w-4xl mx-auto space-y-2">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-amber-200/80 hover:border-[#D9A441] shadow-2xs transition-all overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-3 sm:p-3.5 text-left flex items-start justify-between gap-3 cursor-pointer hover:bg-amber-50/40"
                >
                  <div className="space-y-0.5 pr-2">
                    <p className="font-devanagari text-[13px] font-bold text-[#C62828]">
                      {faq.hindiQ}
                    </p>
                    <h3 className="font-sans text-[13px] sm:text-sm font-bold text-stone-900 leading-snug">
                      {faq.q}
                    </h3>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-[8px] bg-amber-50 text-[#C62828] flex items-center justify-center shrink-0 transition-transform duration-200 border border-[#D9A441]/40 mt-0.5 ${
                      isOpen ? "rotate-180 bg-amber-100" : ""
                    }`}
                  >
                    <ChevronDown className="w-3.5 h-3.5 text-[#C62828]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-3 sm:px-3.5 pb-3.5 pt-1 text-[13px] text-stone-600 leading-relaxed border-t border-amber-100/70 bg-[#FAF5EB] to-transparent">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Help Callout */}
        <div className="mt-6 sm:mt-8 max-w-2xl mx-auto bg-[#FAF5EB] p-4 sm:p-5 rounded-[14px] text-[#111111] text-center border border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="text-center sm:text-left">
            <p className="font-sans text-[15px] sm:text-[16px] font-semibold text-[#111111]">
              Have questions about your family Sankalp?
            </p>
            <p className="text-[13px] text-[#555555]">
              Speak directly with our Vedic temple coordinators.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="tel:18008332847"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-[#C62828] text-[13px] font-bold shadow transition cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>1800-VEDA-TIRTH</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
