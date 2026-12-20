"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, Package, ShieldCheck, Video } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  FAQAccordion,
  FAQItem,
} from "@/components/page";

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

const SANCTITY_FAQS: FAQItem[] = [
  {
    question: "Are the prasad offerings prepared without onion or garlic?",
    answer:
      "Yes. All prasad items follow satvik preparation guidelines using desi cow ghee, dry fruits, and traditional ingredients with no onion or garlic.",
  },
  {
    question: "How is my family Gotra included in the puja?",
    answer:
      "During booking, you enter your family name and Gotra. The priest recites those details during the sankalp before the ritual begins.",
  },
  {
    question: "How do I receive my puja video?",
    answer:
      "A recording of the sankalp and aarti is shared on your registered WhatsApp number after the ritual concludes.",
  },
  {
    question: "What if the parcel seal is damaged on arrival?",
    answer:
      "Please share a photo of the outer seal with our support team on WhatsApp within 24 hours and we will arrange a replacement.",
  },
];

export default function SanctityClientView() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Purity & Satvik Sanctity Promise"
        hindiEyebrow="॥ पवित्रता एवं सात्विक संकल्प ॥"
        description="Every puja ritual and prasad box follows strict temple traditions from sanctum consecration to sealed doorstep delivery."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sanctity", href: "/sanctity" },
        ]}
        imageSrc="/hero_consecrated_prasad_thali.jpg"
        imageAlt="Consecrated Temple Prasad"
      />

      <SectionShell className="flex-1">
        <OrnateHeading
          title="Four Pillars of Sanctity"
          subtitle="How we maintain purity across rituals and prasad."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {PILLARS.map(({ badge, title, line, icon: Icon }) => (
            <div
              key={title}
              className="rounded-[12px] border border-[#E3D3B3] bg-white p-5 space-y-3"
            >
              <p className="font-devanagari text-xs font-semibold text-[#B8893A]">{badge}</p>
              <div className="w-10 h-10 rounded-full bg-[#FBEFD6] border border-[#E3D3B3] flex items-center justify-center text-[#7E0F15]">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12]">{title}</h3>
              <p className="text-sm text-[#6B5A4A] leading-relaxed">{line}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell tint>
        <OrnateHeading title="Sanctity FAQs" />
        <div className="max-w-3xl">
          <FAQAccordion items={SANCTITY_FAQS} includeJsonLd />
        </div>
        <div className="mt-6">
          <Link
            href="/all-pujas"
            className="min-h-[46px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <span>Explore Temple Pujas</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
