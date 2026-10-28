"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  ChevronDown,
  Sparkles,
  Award,
  Video,
  Lock,
  HeartHandshake,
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
    <section className="pt-8 sm:pt-12 pb-12 sm:pb-16 bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#FFFDF9] border-t border-[#D4AF37]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37] shadow-xs">
            <HelpCircle className="w-3.5 h-3.5 text-[#E65100]" />
            Sanctity Assurance & Devotee FAQ • पवित्रता एवं समाधान
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#261612]">
            Frequently Asked <span className="gold-foil-text font-black">Devotee Questions</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our sacred sourcing, Vedic Pandit authentication, vacuum packaging, and express doorstep delivery.
          </p>
        </div>

        {/* 4 Trust Pillars */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12">
          <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#D4AF37]/40 shadow-sm flex flex-col items-center text-center space-y-2 group hover:border-[#D4AF37] transition">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-[#7A1B1B] flex items-center justify-center font-bold shadow-xs group-hover:scale-110 transition">
              <Award className="w-6 h-6 text-[#E65100]" />
            </div>
            <h4 className="font-serif text-sm font-bold text-stone-900">100% Mandir Sourced</h4>
            <p className="text-[11px] text-stone-500 leading-tight">Direct from Kashi, Ayodhya, and Vrindavan temple trusts.</p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#D4AF37]/40 shadow-sm flex flex-col items-center text-center space-y-2 group hover:border-[#D4AF37] transition">
            <div className="w-12 h-12 rounded-full bg-orange-100 text-[#E65100] flex items-center justify-center font-bold shadow-xs group-hover:scale-110 transition">
              <Video className="w-6 h-6 text-[#E65100]" />
            </div>
            <h4 className="font-serif text-sm font-bold text-stone-900">Live Video Proof</h4>
            <p className="text-[11px] text-stone-500 leading-tight">Full HD WhatsApp video proof with your family Gotra chanting.</p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#D4AF37]/40 shadow-sm flex flex-col items-center text-center space-y-2 group hover:border-[#D4AF37] transition">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shadow-xs group-hover:scale-110 transition">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
            </div>
            <h4 className="font-serif text-sm font-bold text-stone-900">FSSAI Satvik Pure</h4>
            <p className="text-[11px] text-stone-500 leading-tight">Handcrafted in pure A2 Desi Cow Ghee with zero preservatives.</p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#D4AF37]/40 shadow-sm flex flex-col items-center text-center space-y-2 group hover:border-[#D4AF37] transition">
            <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold shadow-xs group-hover:scale-110 transition">
              <Lock className="w-6 h-6 text-teal-700" />
            </div>
            <h4 className="font-serif text-sm font-bold text-stone-900">Vacuum Sealed Pack</h4>
            <p className="text-[11px] text-stone-500 leading-tight">Tamper-evident food-safe golden boxes preserving 30-day freshness.</p>
          </div>
        </div>

        {/* Accordion List */}
        <div className="max-w-4xl mx-auto space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border-2 border-amber-200/70 hover:border-[#D4AF37] shadow-sm transition-all overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1 pr-2">
                    <p className="font-devanagari text-xs font-bold text-[#8B0000]">
                      {faq.hindiQ}
                    </p>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-stone-900 leading-snug">
                      {faq.q}
                    </h3>
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full bg-amber-50 text-[#7A1B1B] flex items-center justify-center flex-shrink-0 transition-transform duration-200 border border-[#D4AF37]/40 mt-1 ${
                      isOpen ? "rotate-180 bg-amber-100" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 text-[#7A1B1B]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-amber-100/70 bg-gradient-to-b from-amber-50/30 to-transparent">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Help Callout */}
        <div className="mt-10 max-w-2xl mx-auto bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#581010] p-4 sm:p-5 rounded-2xl text-white text-center shadow-lg border border-[#D4AF37] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-serif text-sm sm:text-base font-bold text-amber-100">
              Have questions about your family Sankalp?
            </p>
            <p className="text-xs text-amber-200/80">
              Speak directly with our Vedic temple coordinators.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="tel:18008332847"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-[#7A1B1B] text-xs font-bold shadow transition cursor-pointer"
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
