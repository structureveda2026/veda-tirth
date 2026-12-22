"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import {
  PageHero,
  SectionShell,
  FAQAccordion,
  FAQItem,
  EmptyState,
  inputBaseClass,
} from "@/components/page";

interface CategorizedFaq extends FAQItem {
  category: "Puja" | "Prasad" | "Chadhava" | "Orders";
}

const DEVOTEE_FAQS: CategorizedFaq[] = [
  {
    category: "Prasad",
    question: "What is the shelf-life of consecrated Temple Prasad?",
    answer:
      "All Prasad boxes are prepared in pure Desi Cow Ghee without artificial preservatives and vacuum-sealed with food-grade oxygen absorbers. Dry sweets like Besan Laddoo and Mathura Peda have a shelf-life of 21 to 30 days at room temperature.",
  },
  {
    category: "Puja",
    question: "What if I don't know my family Gotra?",
    answer:
      "According to Vedic scriptures, if you do not know your ancestral Gotra, you may select 'Kashyap' Gotra during Sankalp booking. Maharishi Kashyap is revered as the universal Rishi lineage.",
  },
  {
    category: "Puja",
    question: "When will I receive my Puja Sankalp video on WhatsApp?",
    answer:
      "Your HD Sankalp & Aarti video clip is shared on your registered WhatsApp number after the scheduled Puja Muhurat concludes.",
  },
  {
    category: "Chadhava",
    question: "How is Chadhava offered at the temple sanctum?",
    answer:
      "Our temple coordinators arrange fresh Bilva Patra, Sindoor Chola, Deep Daan diyas, or Til Tel at the Mandir and hand them to the sanctum Acharya who recites your Name and Gotra during the Arpan.",
  },
  {
    category: "Orders",
    question: "How long does Prasad delivery take across India?",
    answer:
      "Consecrated Prasad is dispatched via express courier and typically reaches metro cities in 2–4 days and other pincodes in 4–6 days.",
  },
];

const CATEGORIES = ["All", "Puja", "Prasad", "Chadhava", "Orders"] as const;

export default function FaqPage() {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DEVOTEE_FAQS.filter((item) => {
      const matchCat = activeCat === "All" || item.category === activeCat;
      const matchQ =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [activeCat, search]);

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Frequently Asked Questions"
        description="Find answers to your questions about Gotra rules, Prasad shelf-life, WhatsApp video delivery, and Chadhava."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ", href: "/faq" },
        ]}
        imageSrc="/hero_support_consultation.jpg"
        compactImage
        imageAlt="Devotee consulting with Vedic Acharya"
      >
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-[#7E0F15] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={(e) => {
              if (window.innerWidth < 768) {
                e.currentTarget.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            placeholder="Search FAQs..."
            aria-label="Search FAQs"
            className={`${inputBaseClass} scroll-mt-20 pl-10 pr-10 bg-[#FFFDF8] [&::-webkit-search-cancel-button]:appearance-none`}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#6B5A4A]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </PageHero>

      <SectionShell className="flex-1">
        <div className="max-w-4xl mx-auto rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-7 space-y-6 shadow-[0_8px_24px_rgba(126,15,21,0.06)]">
          <div className="flex flex-wrap gap-2" role="group" aria-label="FAQ categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  aria-pressed={activeCat === cat}
                  className={`min-h-[44px] px-4 rounded-full text-sm font-semibold border transition-colors ${
                    activeCat === cat
                      ? "bg-[#7E0F15] text-white border-[#7E0F15] shadow-sm"
                      : "bg-[#FFF9EF] text-[#2A1A12] border-[#E7CCA0] hover:border-[#D9A441]"
                  }`}
                >
                  {cat}
                </button>
              ))}
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No Matching Questions"
              description="Try another keyword or clear the category filter."
              actionLabel="Reset Filters"
              onAction={() => {
                setActiveCat("All");
                setSearch("");
              }}
            />
          ) : (
            <FAQAccordion items={filtered} includeJsonLd />
          )}

          <div className="rounded-xl border border-[#EBD1A7] bg-gradient-to-r from-[#FCECD2] to-[#F8E0BA] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-veda-serif text-lg font-bold text-[#7E0F15]">Still have questions?</h2>
              <p className="text-sm text-[#3A2A1E]">Contact our support team for guidance.</p>
            </div>
            <Link
              href="/support"
              className="min-h-[42px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors shrink-0"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </SectionShell>

      <VedicFooter />

    </main>
  );
}
