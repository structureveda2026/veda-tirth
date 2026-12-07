"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import {
  ShieldCheck,
  Flame,
  Package,
  Video,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  PhoneCall,
} from "lucide-react";

const PILLARS = [
  {
    badge: "Pillar 1 · प्रथम स्तम्भ",
    title: "Temple Sourced",
    line: "Offerings are arranged directly at Kashi, Ayodhya, Vrindavan, and Haridwar.",
    icon: Flame,
  },
  {
    badge: "Pillar 2 · द्वितीय स्तम्भ",
    title: "Pure Cow Ghee",
    line: "Prepared in A2 Desi Cow Ghee with traditional satvik ingredients.",
    icon: ShieldCheck,
  },
  {
    badge: "Pillar 3 · तृतीय स्तम्भ",
    title: "Gotra Sankalp",
    line: "Temple priests recite your family name and Gotra during the ritual.",
    icon: Video,
  },
  {
    badge: "Pillar 4 · चतुर्थ स्तम्भ",
    title: "Tamper-Evident Seal",
    line: "Each box is packed cleanly and sealed before doorstep dispatch.",
    icon: Package,
  },
];

const SANCTITY_FAQS = [
  {
    q: "Are the prasad offerings prepared without onion or garlic?",
    a: "Yes. All prasad items follow satvik preparation guidelines using desi cow ghee, dry fruits, and traditional ingredients with no onion or garlic.",
  },
  {
    q: "How is my family Gotra included in the puja?",
    a: "During booking, you enter your family name and Gotra. The priest recites those details during the sankalp before the ritual begins.",
  },
  {
    q: "How do I receive my puja video?",
    a: "A recording of the sankalp and aarti is shared on your registered WhatsApp number after the ritual concludes.",
  },
  {
    q: "What if the parcel seal is damaged on arrival?",
    a: "Contact our support team with a photo of the parcel and we will arrange a replacement.",
  },
];

export default function SanctityClientView() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Banner */}
        <section className="relative bg-[#111111] text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5E5] overflow-hidden">
          <img
            src="/hero_kashi_temple.jpg"
            alt="Kashi Temple Altar"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#111111]/70 pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10 text-center space-y-3">
            <nav className="flex items-center justify-center gap-2 text-[14px] text-white/85">
              <Link href="/" className="hover:text-[#FFD21F] transition">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white font-semibold">Sanctity Guarantee</span>
            </nav>

            <h1 className="font-sans text-[30px] leading-[38px] sm:text-[40px] sm:leading-[48px] font-bold text-white tracking-[-0.01em]">
              Sanctity &amp; Purity Standards
            </h1>

            <p className="text-[16px] leading-[26px] text-white/90 max-w-2xl mx-auto">
              Every puja sankalp and temple prasad box follows a clear four-part standard from preparation to delivery.
            </p>
          </div>
        </section>

        {/* 2. 4 Short Pillar Cards (No decorative quarter-circle covering badges) */}
        <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-1.5">
            <p className="text-[14px] font-medium text-[#555555]">
              Our four pillars
            </p>
            <h2 className="font-sans text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] font-bold text-[#111111]">
              How We Maintain Purity
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.badge}
                  className="bg-[#FFFFFF] rounded-[12px] border border-[#E5E5E5] hover:border-[#D9A441] p-5 flex flex-col gap-3 shadow-[0_2px_8px_rgba(17,17,17,0.04)] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block text-[14px] font-semibold bg-[#FFF8DB] text-[#111111] border border-[#E5E5E5] px-2.5 py-0.5 rounded-[6px] whitespace-nowrap">
                      {pillar.badge}
                    </span>
                    <span className="w-8 h-8 rounded-[8px] bg-[#FFF8DB] border border-[#E5E5E5] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#111111]" />
                    </span>
                  </div>

                  <h3 className="font-sans text-[18px] leading-[26px] font-semibold text-[#111111]">
                    {pillar.title}
                  </h3>

                  <p className="text-[14px] leading-[22px] text-[#555555]">
                    {pillar.line}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. 4 FAQs */}
        <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#FFF8DB] border-y border-[#E5E5E5]">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-1">
              <p className="text-[14px] font-medium text-[#555555]">
                Common questions
              </p>
              <h2 className="font-sans text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] font-bold text-[#111111]">
                Purity &amp; Ritual FAQs
              </h2>
            </div>

            <div className="space-y-3">
              {SANCTITY_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-[#FFFFFF] rounded-[12px] border border-[#E5E5E5] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#FFF8DB]/60 transition"
                    >
                      <span className="font-sans text-[16px] font-semibold text-[#111111]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#111111] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-[14px] leading-[22px] text-[#555555] border-t border-[#E5E5E5]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. CTA */}
        <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF]">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="font-sans text-[24px] leading-[32px] font-bold text-[#111111]">
              Ready to Book a Puja or Order Prasad?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/all-pujas"
                className="min-h-[44px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[16px] px-6 py-2.5 rounded-[10px] inline-flex items-center gap-2 transition"
              >
                <span>Explore Pujas</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/prasad"
                className="min-h-[44px] bg-[#FFFFFF] hover:bg-[#FFF8DB] border border-[#111111] text-[#111111] font-semibold text-[16px] px-6 py-2.5 rounded-[10px] inline-flex items-center gap-2 transition"
              >
                <span>Browse Prasad</span>
              </Link>
              <a
                href="tel:+919621340116"
                className="min-h-[44px] bg-[#FFFFFF] hover:bg-[#FFF8DB] border border-[#E5E5E5] text-[#111111] font-semibold text-[14px] px-4 py-2.5 rounded-[10px] inline-flex items-center gap-1.5 transition"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call us: +91 96213 40116</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}
