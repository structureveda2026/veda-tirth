"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import {
  PujaCategory,
  PujaOffering,
  PUJA_CATEGORIES,
} from "@/data/pujaData";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Flame,
  Sparkles,
  PhoneCall,
  Calendar,
  ChevronRight,
  Video,
  Package,
  Award,
  HelpCircle,
  ChevronDown,
  Info,
  ExternalLink,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
  LotusIcon,
  OmIcon,
} from "@/components/icons/VedicIcons";

interface PujaCategoryPageProps {
  category: PujaCategory;
  offerings: PujaOffering[];
}

function getCategoryIcon(iconName: string, className = "w-5 h-5") {
  switch (iconName) {
    case "TrishulIcon":
      return <TrishulIcon className={className} />;
    case "BowArrowIcon":
      return <BowArrowIcon className={className} />;
    case "DiyaIcon":
      return <DiyaIcon className={className} />;
    case "KalashIcon":
      return <KalashIcon className={className} />;
    case "LotusIcon":
      return <LotusIcon className={className} />;
    case "PeacockFeatherIcon":
      return <PeacockFeatherIcon className={className} />;
    default:
      return <LotusIcon className={className} />;
  }
}

const DESTINATION_NAMES: Record<string, string> = {
  kashi: "Kashi (Varanasi)",
  ayodhya: "Ayodhya Dham",
  vrindavan: "Vrindavan Dham",
  haridwar: "Haridwar Devbhumi",
};

export default function PujaCategoryPage({
  category,
  offerings,
}: PujaCategoryPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Category specific FAQs
  const CATEGORY_FAQS = [
    {
      q: "Do I need to be physically present at the temple for these Sevas?",
      a: "No physical presence is required. Initiated temple priests perform the rituals live at the sanctum sanctorum in your family Gotra, reciting all names provided during booking. You receive a personalized 1080p video recording on WhatsApp, and consecrated temple prasad is delivered to your doorstep.",
    },
    {
      q: "How are my family Gotra, names, and prayers chanted?",
      a: "Prior to beginning the puja, the Archaka performs Pavitrikaran and reads your exact family Gotra, Nakshatra, individual names, and personal prayer (Manokamna) before the consecrated altar. This ensures full scriptural adherence and spiritual fruit.",
    },
    {
      q: "When will I receive the WhatsApp video proof and prasad box?",
      a: "The WhatsApp video recording link is shared within 2–4 hours after the ceremony concludes. Consecrated Mahaprasad prepared with pure desi cow ghee is vacuum-sealed and dispatched via express courier on the same or next working day (delivered in 2–4 business days across India).",
    },
    {
      q: "Can I book a puja for someone else (parents, children, or friends)?",
      a: "Yes. You can enter the names and Gotra of your parents, relatives, or loved ones as the primary Sankalp holders. Devotees often sponsor sevas for birthdays, wedding anniversaries, or recovery from illness.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* 1. COMPACT BREADCRUMB STRIP */}
        <nav
          aria-label="Breadcrumb"
          className="border-b border-[#EAEAEA] bg-white/70  sticky top-14 z-20 shadow-xs"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <ol className="flex items-center space-x-1 sm:space-x-2 text-[14px] text-[#555555] overflow-x-auto whitespace-nowrap">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#E65100] transition-colors flex items-center gap-1 font-medium"
                >
                  <OmIcon className="w-3.5 h-3.5 text-[#E65100]" />
                  <span>Home</span>
                </Link>
              </li>
              <ChevronRight className="w-3.5 h-3.5 text-[#EAEAEA] flex-shrink-0" />
              <li>
                <Link
                  href="/pujas/category"
                  className="hover:text-[#E65100] transition-colors font-medium"
                >
                  Puja Categories
                </Link>
              </li>
              <ChevronRight className="w-3.5 h-3.5 text-[#EAEAEA] flex-shrink-0" />
              <li className="font-semibold text-[#C62828] truncate">
                {category.title}
              </li>
            </ol>
          </div>
        </nav>

        {/* 2. SACRED HERO BANNER WITH COMPACT PADDING */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#2A0808] via-[#3E0C0C] to-[#1F0505] text-white py-6 sm:py-8 border-b-2 border-[#D9A441]/40 shadow-md">
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,81,0,0.18),transparent_60%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.12),transparent_50%)] pointer-events-none" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              {/* Left Column: Titles & Sacred Invocation */}
              <div className="lg:col-span-8 space-y-3">
                {/* Category Badge & Live Seva status */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] text-[14px] font-semibold bg-[#E65100]/30 border border-[#E65100]/60 text-[#111111] tracking-wide">
                    {getCategoryIcon(category.icon, "w-3.5 h-3.5 text-[#D9A441]")}
                    <span>{category.badge}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[8px] text-[14px] font-medium bg-emerald-950/80 border border-emerald-500/50 text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-[8px] bg-emerald-400 animate-pulse" />
                    <span>3 Verified Offerings</span>
                  </span>
                </div>

                {/* Primary Category Titles */}
                <div>
                  <p className="font-devanagari text-base sm:text-lg text-[#111111] font-medium">
                    {category.hindiTitle}
                  </p>
                  <h1 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight mt-0.5">
                    {category.title}
                  </h1>
                </div>

                {/* Sanskrit Shloka Quote */}
                <div className="border-l-2 border-[#D9A441] pl-3 py-1 bg-black/20 rounded-r-md">
                  <p className="font-devanagari text-[14px] sm:text-sm text-[#111111] italic leading-relaxed">
                    {category.quote}
                  </p>
                </div>

                {/* Category Description */}
                <p className="text-[14px] sm:text-sm text-[#EAEAEA] leading-relaxed max-w-3xl">
                  {category.description}
                </p>

                {/* Trust Seals Strip */}
                <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 text-[14px] sm:text-[14px] text-[#111111]">
                  <div className="flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Initiated Tirth Archakas</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Video className="w-4 h-4 text-[#D9A441] flex-shrink-0" />
                    <span>1080p Live WhatsApp Proof</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Package className="w-4 h-4 text-[#D9A441] flex-shrink-0" />
                    <span>Consecrated Doorstep Prasad</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Visual & Quick Call to Action */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center">
                <div className="w-full bg-white/5 border border-[#EAEAEA] rounded-xl p-4  text-center shadow-lg">
                  <div className="w-12 h-12 rounded-[8px] bg-gradient-to-tr from-[#E65100] to-[#D9A441] flex items-center justify-center mx-auto shadow-md mb-2">
                    {getCategoryIcon(category.icon, "w-6 h-6 text-white")}
                  </div>
                  <h2 className="font-sans font-bold text-sm sm:text-base text-[#111111]">
                    Sanctum Sanctorum Sankalp
                  </h2>
                  <p className="text-[14px] text-[#EAEAEA] mt-1 leading-snug">
                    Dedicated Vedic ceremonies across Kashi, Ayodhya, Vrindavan, and Haridwar.
                  </p>
                  <div className="mt-3.5 pt-3 border-t border-[#EAEAEA] flex items-center justify-between text-[14px] text-[#EAEAEA]">
                    <span className="font-medium">Dakshina from</span>
                    <span className="font-bold text-[#111111] text-sm">
                      ₹{Math.min(...offerings.map((o) => o.startingPrice)).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <Link
                    href={`/puja-booking?category=${category.slug}&puja=${offerings[0]?.id || ""}&mode=online`}
                    className="mt-3 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[14px] font-bold text-[#111111] bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 rounded-lg shadow transition-all whitespace-nowrap"
                  >
                    <span>Instant Gotra Booking</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CATEGORY SWITCHER BAR */}
        <section className="bg-[#FFF8DB] border-b border-[#EAEAEA] py-2.5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar py-0.5">
              <span className="text-[14px] font-bold text-[#C62828] uppercase tracking-wider whitespace-nowrap flex-shrink-0 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#E65100]" />
                <span>Categories:</span>
              </span>
              <div className="flex items-center gap-1.5">
                {PUJA_CATEGORIES.map((cat) => {
                  const isActive = cat.slug === category.slug;
                  return (
                    <Link
                      key={cat.slug}
                      href={`/pujas/category/${cat.slug}`}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[14px] font-medium transition-all whitespace-nowrap ${
                        isActive
                          ? "bg-[#C62828] text-white shadow-xs font-semibold"
                          : "bg-white text-[#555555] hover:bg-[#FFF8DB] hover:text-[#111111] border border-[#EAEAEA]"
                      }`}
                    >
                      {getCategoryIcon(cat.icon, `w-3 h-3 ${isActive ? "text-[#111111]" : "text-[#E65100]"}`)}
                      <span>{cat.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. OFFERINGS GRID (3 OFFERINGS IN THIS CATEGORY) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 sm:mb-6 border-b border-[#EAEAEA] pb-3">
            <div>
              <p className="text-[14px] font-bold text-[#E65100] uppercase tracking-wider">
                Vedic Sevas Catalog • वैदिक सेवा सूची
              </p>
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111]">
                Pujas in {category.title}
              </h2>
            </div>
            <p className="text-[14px] text-[#555555] font-medium">
              Showing all {offerings.length} authentic consecrated offerings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {offerings.map((offering) => {
              const destinationName =
                DESTINATION_NAMES[offering.destination] || offering.destination;

              return (
                <article
                  key={offering.id}
                  className="bg-white rounded-xl border border-[#EAEAEA] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card Top: Image Banner with Sacred Overlays */}
                  <div>
                    <div className="relative aspect-video sm:aspect-16/10 overflow-hidden bg-[#FFFFFF]">
                      <img
                        src={offering.image}
                        alt={offering.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {/* Gradient overlay for text contrast */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between text-[14px]">
                        <span className="font-semibold text-white bg-black/60  px-2 py-0.5 rounded-[8px] border border-white/20 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#D9A441]" />
                          <span>{destinationName}</span>
                        </span>
                        <span className="font-medium text-[#111111] bg-[#C62828]/80  px-2 py-0.5 rounded-[8px] border border-[#EAEAEA] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#111111]" />
                          <span>{offering.duration}</span>
                        </span>
                      </div>

                      {/* Bottom Banner Content on Image */}
                      <div className="absolute bottom-2 left-2.5 right-2.5 text-white">
                        <span className="text-[14px] font-bold uppercase tracking-wider text-[#111111] bg-[#E65100]/90 px-1.5 py-0.5 rounded">
                          {offering.tag || "Vedic Seva"}
                        </span>
                        <p className="font-devanagari text-[14px] text-[#111111] font-medium truncate mt-1">
                          {offering.deityHindiName}
                        </p>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-3.5 sm:p-4 space-y-3">
                      <div>
                        <p className="font-devanagari text-[14px] text-[#111111]/80 font-medium leading-tight">
                          {offering.hindiTitle}
                        </p>
                        <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] leading-snug mt-0.5 group-hover:text-[#E65100] transition-colors">
                          {offering.title}
                        </h3>
                        <p className="text-[14px] text-[#555555] flex items-center gap-1 mt-1 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-[#E65100] flex-shrink-0" />
                          <span className="truncate">{offering.temple}</span>
                        </p>
                      </div>

                      {/* Brief description */}
                      <p className="text-[14px] text-[#555555] line-clamp-2 leading-relaxed">
                        {offering.description}
                      </p>

                      {/* Key Benefits Bullets */}
                      <div className="bg-[#FFF8DB] rounded-lg p-2.5 border border-[#EAEAEA] space-y-1.5">
                        <p className="text-[14px] font-bold text-[#C62828] uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#E65100]" />
                          <span>Spiritual Fruits • मुख्य फल</span>
                        </p>
                        <ul className="space-y-1 text-[14px] text-[#555555]">
                          {offering.benefits.slice(0, 2).map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Priest Authority Credentials */}
                      <div className="text-[14px] text-[#555555] flex items-center gap-1.5 pt-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#555555] flex-shrink-0" />
                        <span className="truncate">{offering.shastriAuthority}</span>
                      </div>

                      {/* Inclusions Strip */}
                      <div className="flex items-center justify-between text-[14px] text-[#555555] border-t border-[#EAEAEA] pt-2 font-medium">
                        <span className="flex items-center gap-1 text-emerald-700">
                          <Video className="w-3.5 h-3.5" />
                          <span>1080p Video Proof</span>
                        </span>
                        <span className="flex items-center gap-1 text-[#E65100]">
                          <Package className="w-3.5 h-3.5" />
                          <span>Prasad Shipped</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom: Pricing & Single-Line Action CTAs */}
                  <div className="p-3.5 sm:p-4 bg-[#FFFFFF]/80 border-t border-[#EAEAEA] space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[14px] text-[#555555] font-semibold block uppercase">
                          Starting Dakshina
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-sans text-lg font-bold text-[#111111]">
                            ₹{offering.startingPrice.toLocaleString("en-IN")}
                          </span>
                          <span className="text-[14px] text-[#555555]">
                            (All Inclusive)
                          </span>
                        </div>
                      </div>
                      <span className="text-[14px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Sanctum Seva
                      </span>
                    </div>

                    {/* Dual Action Buttons (Single-Line whitespace-nowrap) */}
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/pujas/${offering.id}`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[14px] font-semibold text-[#555555] hover:text-[#111111] bg-white hover:bg-[#FFFFFF] border border-[#EAEAEA] rounded-lg transition-colors whitespace-nowrap shadow-2xs"
                      >
                        <span>View Vidhi</span>
                        <ChevronRight className="w-3 h-3 text-[#555555]" />
                      </Link>

                      <Link
                        href={`/puja-booking?puja=${offering.id}&mode=online`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[14px] font-bold text-white bg-gradient-to-r from-[#E65100] to-[#C83800] hover:from-[#BF360C] hover:to-[#A32A00] rounded-lg transition-all whitespace-nowrap shadow-xs hover:shadow"
                      >
                        <span>Book Seva</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 5. VEDIC PROCESS & DEVOTEE TRUST SECTION */}
        <section className="bg-[#FFF8DB] border-y border-[#EAEAEA] py-8 sm:py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
              <span className="text-[14px] font-bold text-[#E65100] uppercase tracking-wider">
                Authentic Vedic Assurance • प्रामाणिक वैदिक संकल्प
              </span>
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111] mt-1">
                How Your Puja Is Performed
              </h2>
              <p className="text-[14px] sm:text-sm text-[#555555] mt-1.5 leading-relaxed">
                Every ritual strictly conforms to Agamic traditions under the guidance of hereditary temple archakas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Step 1 */}
              <div className="bg-white rounded-xl border border-[#EAEAEA] p-4 shadow-xs relative">
                <span className="w-7 h-7 rounded-[8px] bg-[#C62828] text-[#111111] text-[14px] font-bold flex items-center justify-center mb-3">
                  1
                </span>
                <h3 className="font-sans font-bold text-[#111111] text-sm">
                  Gotra & Manokamna
                </h3>
                <p className="text-[14px] text-[#555555] mt-1.5 leading-relaxed">
                  Provide your family Gotra, Nakshatra, and names. The priest recites them directly before the deity.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white rounded-xl border border-[#EAEAEA] p-4 shadow-xs relative">
                <span className="w-7 h-7 rounded-[8px] bg-[#E65100] text-white text-[14px] font-bold flex items-center justify-center mb-3">
                  2
                </span>
                <h3 className="font-sans font-bold text-[#111111] text-sm">
                  Sanctum Rituals
                </h3>
                <p className="text-[14px] text-[#555555] mt-1.5 leading-relaxed">
                  Full Vedic sequence conducted with pure samagri, A2 cow milk, Gangajal, and authentic mantras.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white rounded-xl border border-[#EAEAEA] p-4 shadow-xs relative">
                <span className="w-7 h-7 rounded-[8px] bg-emerald-800 text-emerald-200 text-[14px] font-bold flex items-center justify-center mb-3">
                  3
                </span>
                <h3 className="font-sans font-bold text-[#111111] text-sm">
                  1080p Video Proof
                </h3>
                <p className="text-[14px] text-[#555555] mt-1.5 leading-relaxed">
                  Personalized video recording of your Sankalp and aarti sent directly to your WhatsApp within hours.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-white rounded-xl border border-[#EAEAEA] p-4 shadow-xs relative">
                <span className="w-7 h-7 rounded-[8px] bg-amber-700 text-[#111111] text-[14px] font-bold flex items-center justify-center mb-3">
                  4
                </span>
                <h3 className="font-sans font-bold text-[#111111] text-sm">
                  Doorstep Prasad
                </h3>
                <p className="text-[14px] text-[#555555] mt-1.5 leading-relaxed">
                  Vacuum-sealed Mahaprasad box, Gangajal crystal vial, and blessed Raksha Sutra delivered home.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CATEGORY FAQS ACCORDION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="text-center mb-6">
            <span className="text-[14px] font-bold text-[#E65100] uppercase tracking-wider">
              Devotee Queries • जिज्ञासा समाधान
            </span>
            <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111] mt-1">
              Frequently Asked Questions
            </h2>
            <p className="text-[14px] text-[#555555] mt-1">
              Important details about booking, participation, and prasad delivery.
            </p>
          </div>

          <div className="space-y-3">
            {CATEGORY_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-[#EAEAEA] shadow-2xs overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-[#FFF8DB] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-sans text-[14px] sm:text-sm font-bold text-[#111111] leading-snug">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#555555] transition-transform flex-shrink-0 ${
                        isOpen ? "rotate-180 text-[#E65100]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3.5 text-[14px] sm:text-sm text-[#555555] leading-relaxed border-t border-[#EAEAEA] pt-2.5 bg-[#FFFFFF]/40">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Devotee Helpline Banner */}
          <div className="mt-8 bg-gradient-to-r from-amber-100/80 via-orange-50 to-amber-100/80 rounded-xl border border-[#EAEAEA] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[8px] bg-[#E65100] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-[#111111] text-sm">
                  Need Pandit Guidance for Your Gotra?
                </h4>
                <p className="text-[14px] text-[#555555]">
                  Speak with our Vedic advisors daily 7:00 AM – 9:00 PM IST.
                </p>
              </div>
            </div>
            <a
              href="tel:18002035544"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C62828] hover:bg-[#5C1414] text-white text-[14px] font-bold rounded-lg transition-colors whitespace-nowrap shadow-xs"
            >
              <span>Call Helpline: +91 96213 40116</span>
            </a>
          </div>
        </section>
      </main>

      <VedicFooter />
      <MobileStickyBar />
    </div>
  );
}
