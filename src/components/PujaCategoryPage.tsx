"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Package, ShieldCheck, Video, Flame } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { PujaCategory, PujaOffering, PUJA_CATEGORIES } from "@/data/pujaData";
import { usePujas } from "@/hooks/usePujas";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  EmptyState,
  FAQAccordion,
  FAQItem,
  cardBase,
} from "@/components/page";
import { PujaCard } from "@/components/puja/PujaCard";

interface PujaCategoryPageProps {
  category: PujaCategory;
  offerings: PujaOffering[];
}

const CATEGORY_FAQS: FAQItem[] = [
  {
    question: "Do I need to be physically present at the temple for these Pujas?",
    answer:
      "No physical presence is required. Initiated temple priests perform the rituals at the sanctum in your family Gotra, reciting all names provided during booking. You receive a personalized HD video on WhatsApp, and consecrated prasad is delivered to your home.",
  },
  {
    question: "How are my family Gotra, names, and prayers included?",
    answer:
      "Before starting the puja, the Archaka performs Pavitrikaran and recites your family Gotra, Nakshatra, individual names, and Sankalp before the altar.",
  },
  {
    question: "When will I receive the WhatsApp video and prasad?",
    answer:
      "The WhatsApp video recording is shared within 2–4 hours after the ceremony concludes. Consecrated prasad is dispatched via courier and delivered in 2–4 business days across India.",
  },
  {
    question: "Can I book a puja on behalf of my parents or family?",
    answer:
      "Yes. You can enter the names and Gotra of your parents, relatives, or loved ones as the primary Sankalp holders.",
  },
];

const INCLUDED = [
  { icon: ShieldCheck, title: "Temple Acharyas", desc: "Performed by initiated Vedic pandits at the sanctum." },
  { icon: Video, title: "HD Video Proof", desc: "Personalized Sankalp & Aarti video sent on WhatsApp." },
  { icon: Package, title: "Prasad at Home", desc: "Vacuum-sealed temple prasad delivered across India." },
];

export default function PujaCategoryPage({ category, offerings: initialOfferings }: PujaCategoryPageProps) {
  const { pujas, isFromBackend } = usePujas();
  const offerings = isFromBackend
    ? pujas.filter((item) => item.categorySlug === category.slug || item.category === category.slug)
    : initialOfferings;
  const otherCategories = PUJA_CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 3);

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title={category.title}
        hindiEyebrow={category.hindiTitle}
        description={category.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pujas", href: "/all-pujas" },
          { label: "Categories", href: "/pujas/category" },
          { label: category.title, href: `/pujas/category/${category.slug}` },
        ]}
        imageSrc={category.heroImage}
        compactImage
        imageAlt={category.title}
        primaryCta={{ label: "View pujas in this category", href: "#category-offerings" }}
      />

      {/* Offerings Grid */}
      <SectionShell id="category-offerings" className="flex-1">
        {/* Category Filter Bar */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto veda-noscroll pb-1">
          <Link
            href="/all-pujas"
            className="min-h-[44px] px-4 rounded-full border border-[#E7CCA0] bg-[#FFFBF3] hover:border-[#D9A441] text-sm font-semibold text-[#2A1A12] inline-flex items-center whitespace-nowrap transition-colors"
          >
            All Pujas
          </Link>
          {PUJA_CATEGORIES.map((c) => {
            const active = c.slug === category.slug;
            return (
              <Link
                key={c.slug}
                href={`/pujas/category/${c.slug}`}
                className={`min-h-[44px] px-4 rounded-full border text-sm font-semibold inline-flex items-center whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#7E0F15] text-white border-[#7E0F15] shadow-sm"
                    : "bg-[#FFFBF3] text-[#2A1A12] border-[#E7CCA0] hover:border-[#D9A441]"
                }`}
              >
                {c.title}
              </Link>
            );
          })}
        </div>

        <OrnateHeading
          title={`${offerings.length} ${offerings.length === 1 ? "Puja" : "Pujas"} in ${category.title}`}
          subtitle="Select a puja to view packages, dakshina, and book with Gotra Sankalp."
        />

        {offerings.length === 0 ? (
          <EmptyState
            icon={Flame}
            title="No Pujas Found in This Category"
            description="Explore all available temple pujas across Kashi, Ayodhya, Vrindavan, and Haridwar."
            actionLabel="View All Pujas"
            actionHref="/all-pujas"
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {offerings.map((puja) => (
              <PujaCard key={puja.id} puja={puja} compactOnMobile />
            ))}
          </div>
        )}
      </SectionShell>

      {/* What's Included */}
      <SectionShell tint>
        <OrnateHeading title="What Every Booking Includes" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {INCLUDED.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-5 flex items-start gap-3.5 shadow-[0_4px_12px_rgba(126,15,21,0.05)]">
              <div className="w-10 h-10 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15] shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12]">{title}</h3>
                <p className="mt-1 text-sm text-[#6B5A4A] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* FAQs */}
      <SectionShell>
        <OrnateHeading title="Frequently Asked Questions" />
        <div className="max-w-3xl">
          <FAQAccordion items={CATEGORY_FAQS} includeJsonLd />
        </div>
      </SectionShell>

      {/* Other Categories */}
      <SectionShell tint>
        <OrnateHeading
          title="Explore Other Puja Categories"
          action={{ href: "/pujas/category", label: "All Categories" }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {otherCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/pujas/category/${cat.slug}`}
              className={`${cardBase} p-4 sm:p-5 flex items-center justify-between gap-3 group`}
            >
              <div className="min-w-0">
                <p className="font-devanagari text-xs font-semibold text-[#B8893A]">{cat.hindiTitle}</p>
                <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15] truncate">
                  {cat.title}
                </h3>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </SectionShell>

      <VedicFooter />

    </main>
  );
}
