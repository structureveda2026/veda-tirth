"use client";

import React from "react";
import { BadgeCheck, Flame, Landmark, Package, RefreshCw, ShieldCheck, Video } from "lucide-react";
import { HelpBand } from "@/components/home/HomeSections";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  FAQAccordion,
  FAQItem,
  TrustStrip,
  cardBase,
} from "@/components/page";

const PROCESS = [
  { title: "Booking & Sankalp", desc: "You share names, Gotra and wish." },
  { title: "Temple Preparation", desc: "Samagri arranged by the pujari." },
  { title: "Ritual Performed", desc: "Sankalp recited in your name." },
  { title: "Video Shared", desc: "Recording sent on WhatsApp." },
  { title: "Prasad Dispatched", desc: "Sealed and tracked to your door." },
];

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
    <main className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12]">
      <Navbar />

      <PageHero
        eyebrow="Sanctity Promise"
        title="Purity in Every Ritual and Offering"
        description="From the temple sanctum to your doorstep, every puja, chadhava and prasad box follows temple tradition and is shown to you on video."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sanctity", href: "/sanctity" },
        ]}
        imageSrc="/hero_consecrated_prasad_thali.jpg"
        imageAlt="Consecrated temple prasad thali"
        primaryCta={{ label: "Explore Temple Pujas", href: "/all-pujas" }}
      />

      <SectionShell>
        <OrnateHeading title="Four Pillars of Sanctity" subtitle="How we keep every seva pure and verifiable." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {PILLARS.map(({ title, line, icon: Icon }, i) => (
            <div key={title} className={`${cardBase} p-4 sm:p-5 text-center`}>
              <span className="mx-auto flex w-12 h-12 sm:w-14 sm:h-14 items-center justify-center rounded-full bg-[#FBEFD6] border border-[#EBD7B0] text-[#7E0F15]">
                <Icon className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#B8893A]">Pillar {i + 1}</p>
              <h3 className="mt-0.5 font-veda-serif text-base sm:text-lg font-bold text-[#2A1A12]">{title}</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#5A4634] leading-relaxed">{line}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell tint>
        <OrnateHeading title="From Sanctum to Your Home" subtitle="What happens after you book." />
        <ol className="grid grid-cols-1 md:grid-cols-5 gap-3 sm:gap-4">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="relative rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-4 flex md:flex-col gap-3 md:gap-2">
              <span className="w-9 h-9 shrink-0 rounded-full bg-[#7E0F15] text-white font-veda-serif text-lg font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span>
                <span className="block font-bold text-[#2A1A12]">{step.title}</span>
                <span className="block mt-0.5 text-sm text-[#5A4634] leading-snug">{step.desc}</span>
              </span>
            </li>
          ))}
        </ol>
      </SectionShell>

      <TrustStrip
        items={[
          { icon: Landmark, title: "Temple Trust Partners", desc: "Kashi, Ayodhya, Vrindavan, Haridwar" },
          { icon: BadgeCheck, title: "FSSAI Compliant", desc: "Food-safe prasad packing" },
          { icon: Video, title: "Video Proof", desc: "Every sankalp recorded" },
          { icon: RefreshCw, title: "Seal Guarantee", desc: "Replacement if damaged" },
        ]}
      />

      <SectionShell>
        <OrnateHeading title="Sanctity FAQs" />
        <div className="max-w-3xl mx-auto">
          <FAQAccordion items={SANCTITY_FAQS} includeJsonLd />
        </div>
      </SectionShell>

      <HelpBand title="Have a question about purity or process?" subtitle="Talk to our seva desk before you book." />

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
