"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SHOW_UNVERIFIED_CLAIMS } from "@/data/siteConfig";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { DESTINATIONS, ACTIVE_PUJAS } from "@/data/tirthData";
import { usePrasadProducts } from "@/hooks/usePrasadProducts";
import { useTirthDestinations } from "@/hooks/useTirthDestinations";
import { ALL_PUJAS, TirthDestination } from "@/data/pujaData";
import { getChadhavaByDestination } from "@/data/chadhavaData";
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
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
} from "@/components/icons/VedicIcons";

/* --------------------------------------------------------------------------
   1. TIRTH DETAIL PAGE (e.g. /tirthas/kashi, /tirthas/ayodhya, etc.)
   -------------------------------------------------------------------------- */
export function TirthDetailPage({ id }: { id: string }) {
  const { destinations } = useTirthDestinations();
  const destination = destinations.find((item) => item.id === id) || DESTINATIONS.find((item) => item.id === id);
  if (!destination) return <MissingPage />;

  const { products: allPrasadProducts } = usePrasadProducts();
  const pujas = ALL_PUJAS.filter((item) => item.destination === id);
  const chadhavaList = getChadhavaByDestination(id as TirthDestination);
  const prasadList = allPrasadProducts.filter((item) => item.destination === id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Authentic Dham-specific factual data
  const DHAM_SPECIFICS: Record<
    string,
    {
      state: string;
      river: string;
      jyotirlingaInfo: string;
      timings: { name: string; time: string }[];
      prasadHighlights: string[];
      archakaTrust: string;
    }
  > = {
    kashi: {
      state: "Varanasi, Uttar Pradesh",
      river: "Holy Maa Ganga (Dashashwamedh & Manikarnika Ghat)",
      jyotirlingaInfo: "7th Dwadash Jyotirlinga (Pavitra Kashi Kshetra)",
      timings: [
        { name: "Mangala Aarti", time: "3:00 AM – 4:00 AM" },
        { name: "Bhog Aarti", time: "11:15 AM – 12:20 PM" },
        { name: "Sandhya Aarti", time: "7:00 PM – 8:15 PM" },
        { name: "Shayan Aarti", time: "10:30 PM – 11:00 PM" },
      ],
      prasadHighlights: [
        "Pure Desi Cow Ghee Banarasi Lal Peda (250g)",
        "Dashashwamedh Ghat Brahma Kund Holy Gangajal",
        "Sanctified Jyotirlinga Bhasma & Chandan",
        "Energized Raksha Sutra & Shiva Yantra card",
      ],
      archakaTrust: SHOW_UNVERIFIED_CLAIMS
        ? "Sevas conducted by verified initiated priests affiliated with Kashi Vidwat Parishad."
        : "Sevas conducted by traditional temple Archakas.",
    },
    ayodhya: {
      state: "Ayodhya, Uttar Pradesh",
      river: "Sacred River Sarayu (Guptar Ghat)",
      jyotirlingaInfo: "Shri Ram Janmabhoomi (Maryada Purushottam Dham)",
      timings: [
        { name: "Mangala Aarti", time: "4:30 AM – 5:00 AM" },
        { name: "Shringar Darshan", time: "6:30 AM – 11:30 AM" },
        { name: "Bhog Darshan", time: "12:00 PM – 12:30 PM" },
        { name: "Sandhya Aarti", time: "7:00 PM – 7:30 PM" },
      ],
      prasadHighlights: [
        "Shri Ram Mandir Special Desi Ghee Besan Laddoo",
        "Sacred Sarayu Jal crystal flask",
        "Ram Lalla Charan Paduka replica & Tulsi mala",
        "Energized Ram Raksha Sutra",
      ],
      archakaTrust:
        "Offerings coordinated with Janmabhoomi Teerth Kshetra traditions.",
    },
    vrindavan: {
      state: "Mathura District, Uttar Pradesh",
      river: "Yamuna Maharani (Keshi Ghat)",
      jyotirlingaInfo: "Braj Bhoomi (Thakur Shri Banke Bihari Dham)",
      timings: [
        { name: "Shringar Darshan", time: "7:45 AM – 12:00 PM" },
        { name: "Rajbhog Aarti", time: "11:55 AM – 12:00 PM" },
        { name: "Sandhya Darshan", time: "5:30 PM – 9:30 PM" },
        { name: "Shayan Darshan", time: "9:25 PM – 9:30 PM" },
      ],
      prasadHighlights: [
        "Authentic Braj Mathura Peda & Makhan Mishri",
        "Sanctified Brajraj Sandalwood Tilak",
        "Consecrated Peacock Feather (Mor Pankh)",
        "Pavitra Yamuna Jal vial",
      ],
      archakaTrust:
        "Sevas performed through traditional Goswami family archakas at Vrindavan.",
    },
    haridwar: {
      state: "Haridwar, Uttarakhand",
      river: "Maa Ganga (Har Ki Pauri)",
      jyotirlingaInfo: "Gateway to Devbhoomi & Char Dham",
      timings: [
        { name: "Morning Ganga Aarti", time: "5:30 AM – 6:15 AM" },
        { name: "Brahma Kund Darshan", time: "All Day" },
        { name: "Evening Maha Aarti", time: "6:15 PM – 7:15 PM" },
      ],
      prasadHighlights: [
        "Har Ki Pauri Brahma Kund Holy Gangajal (Sealed Canister)",
        "Ganga Aarti Consecrated Dry Fruit Panchamrit",
        "Maa Chandi Devi & Mansa Devi Raksha Kalava",
        "Pavitra Ganga Bhasma",
      ],
      archakaTrust:
        "Coordinated with Ganga Sabha Tirtha Purohits at Har Ki Pauri.",
    },
  };

  const specifics = DHAM_SPECIFICS[id] || DHAM_SPECIFICS.kashi;

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <Navbar />

      {/* 1. Clean Breadcrumb Navigation */}
      <div className="bg-[#FAF6F0] border-b border-[#EAEAEA] py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[14px] text-[#555555]">
          <Link href="/" className="hover:text-[#C62828] transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#555555]" />
          <Link href="/tirthas" className="hover:text-[#C62828] transition">
            Holy Tirthas
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#555555]" />
          <span className="font-semibold text-[#111111]">{destination.name}</span>
        </div>
      </div>

      {/* 2. White Spec Hero Banner for /tirthas/[dham] */}
      <section className="bg-[#FFFFFF] text-[#111111] py-6 sm:py-8 md:py-10 border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: Title & Key Details */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#FFF8DB] border border-[#E5E5E5] text-[#111111] text-[14px] font-semibold">
                <DiyaIcon className="w-3.5 h-3.5 text-[#C62828]" />
                <span>{destination.hindiName}</span>
                <span className="text-[#555555]">|</span>
                <span>{specifics.state}</span>
              </div>

              <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111]">
                {destination.name}
              </h1>

              <p className="font-sans text-[15px] text-[#555555] font-medium">
                ॥ {destination.mantra} ॥ {destination.tagline}
              </p>

              <p className="text-[16px] leading-[26px] text-[#555555] max-w-xl">
                {destination.description}
              </p>

              {/* Quick Fact Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1 text-[14px] text-[#111111]">
                <div className="bg-[#FFF8DB] border border-[#E5E5E5] rounded-[10px] p-3">
                  <span className="block text-[14px] text-[#555555] font-medium">
                    Presiding Deity
                  </span>
                  <span className="font-semibold text-[#111111] mt-0.5 block truncate">
                    {destination.mainDeity}
                  </span>
                </div>
                <div className="bg-[#FFF8DB] border border-[#E5E5E5] rounded-[10px] p-3">
                  <span className="block text-[14px] text-[#555555] font-medium">
                    River
                  </span>
                  <span className="font-semibold text-[#111111] mt-0.5 block truncate">
                    {specifics.river.split("(")[0]}
                  </span>
                </div>
                {SHOW_UNVERIFIED_CLAIMS && (
                  <div className="bg-[#FFF8DB] border border-[#E5E5E5] rounded-[10px] p-3 col-span-2 sm:col-span-1">
                    <span className="block text-[14px] text-[#555555] font-medium">
                      Yearly Pilgrims
                    </span>
                    <span className="font-semibold text-[#111111] mt-0.5 block">
                      {destination.pilgrimCountYearly}
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#available-sevas"
                  className="bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[15px] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-1.5 min-h-[44px]"
                >
                  <Flame className="w-4 h-4 text-[#111111]" />
                  <span>View Pujas</span>
                </a>
                <Link
                  href="/prasad"
                  className="bg-[#FFFFFF] hover:bg-[#FFF8DB] text-[#111111] font-semibold text-[15px] px-5 py-2.5 rounded-[10px] border border-[#111111] transition inline-flex items-center gap-1.5 min-h-[44px]"
                >
                  <Package className="w-4 h-4 text-[#111111]" />
                  <span>View Prasad</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Clean Temple Image Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-[#E5E5E5] shadow-sm bg-[#FFFFFF] aspect-[4/3]">
                <img
                  src={destination.heroImage}
                  alt={destination.name}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#111111] bg-[#FFFFFF] px-2.5 py-0.5 rounded-[6px] border border-[#E5E5E5]">
                    <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                    {destination.name}
                  </span>
                  <p className="text-[14px] text-white/95 mt-1">
                    {specifics.jyotirlingaInfo}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Essential Pilgrim Guide: Darshan Timings & Priest Credentials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {/* Box 1: Daily Darshan Timings */}
          <div className="bg-white rounded-xl border border-[#EAEAEA] shadow-sm p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[#111111] font-sans font-bold text-sm sm:text-base border-b border-[#EAEAEA] pb-2.5">
              <Clock className="w-4 h-4 text-[#C62828]" />
              <span>Sanctum Aarti & Darshan Timings</span>
            </div>
            <ul className="mt-3 space-y-2 text-[14px] sm:text-sm text-[#555555]">
              {specifics.timings.map((t, idx) => (
                <li key={idx} className="flex justify-between items-center py-0.5">
                  <span className="font-medium text-[#555555]">{t.name}</span>
                  <span className="font-semibold text-[#111111]">{t.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Box 2: Authentic Prasad Inclusions */}
          <div className="bg-white rounded-xl border border-[#EAEAEA] shadow-sm p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[#111111] font-sans font-bold text-sm sm:text-base border-b border-[#EAEAEA] pb-2.5">
              <Package className="w-4 h-4 text-[#C62828]" />
              <span>Consecrated Prasad Offering</span>
            </div>
            <ul className="mt-3 space-y-2 text-[14px] sm:text-sm text-[#555555]">
              {specifics.prasadHighlights.map((h, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#111111] flex-shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Box 3: Sanctity & Archaka Credentials */}
          <div className="bg-white rounded-xl border border-[#EAEAEA] shadow-sm p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[#111111] font-sans font-bold text-sm sm:text-base border-b border-[#EAEAEA] pb-2.5">
              <ShieldCheck className="w-4 h-4 text-[#111111]" />
              <span>Pavitra & Vedic Assurance</span>
            </div>
            <p className="mt-3 text-[14px] sm:text-sm text-[#555555] leading-relaxed">
              {specifics.archakaTrust}
            </p>
            <div className="mt-4 pt-3 border-t border-[#EAEAEA] text-[14px] text-[#555555] space-y-1">
              <p className="flex items-center gap-1.5 font-medium text-[#555555]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#111111]" />
                100% Satvik Desi Cow Ghee Preparation
              </p>
              <p className="flex items-center gap-1.5 font-medium text-[#555555]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#111111]" />
                Personalized Gotra & Family Sankalp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Available Puja Sevas at this Dham */}
      <section
        id="available-sevas"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12"
      >
        <div className="border-t border-[#EAEAEA] pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[14px] font-medium text-[#555555]">
                Vedic rituals &amp; archana
              </p>
              <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
                Puja Seva at {destination.name}
              </h2>
            </div>
            <Link
              href="/all-pujas"
              className="text-[14px] font-bold text-[#C62828] hover:text-[#C62828] flex items-center gap-1 transition"
            >
              <span>View All Dhams</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {pujas.map((puja) => (
              <div
                key={puja.id}
                className="bg-white rounded-xl border border-[#EAEAEA] shadow-sm p-4 sm:p-5 flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[14px]">
                    <span className="font-semibold text-[#C62828] bg-[#FFF8DB] px-2 py-0.5 rounded border border-[#E5E5E5]">
                      {puja.tag || "Vedic Seva"}
                    </span>
                    <span className="text-[#555555] font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#555555]" />
                      {puja.duration}
                    </span>
                  </div>

                  <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] mt-2 leading-snug">
                    {puja.title}
                  </h3>
                  <p className="font-devanagari text-[14px] text-[#111111]/80 mt-0.5 font-medium">
                    {puja.hindiTitle}
                  </p>

                  <p className="text-[14px] sm:text-sm text-[#555555] mt-2.5 leading-relaxed">
                    {puja.description}
                  </p>

                  <div className="mt-3.5 pt-3 border-t border-[#EAEAEA] flex flex-wrap items-center gap-3 text-[14px] text-[#555555]">
                    <span className="flex items-center gap-1 text-[#111111] font-medium">
                      <Video className="w-3.5 h-3.5 text-[#111111]" />
                      WhatsApp Video Proof
                    </span>
                    <span className="text-[#EAEAEA]">•</span>
                    <span className="flex items-center gap-1 font-medium">
                      <Package className="w-3.5 h-3.5 text-[#555555]" />
                      Prasad Included
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-3">
                  <div className="shrink-0">
                    <span className="text-[14px] text-[#555555] font-medium block leading-tight">
                      Seva Dakshina
                    </span>
                    <span className="text-[18px] font-bold text-[#111111] whitespace-nowrap">
                      ₹{puja.onlinePrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/pujas/${puja.id}`}
                      className="min-h-[40px] px-3.5 py-2 rounded-[8px] border border-[#111111] bg-[#FFFFFF] hover:bg-[#FFF8DB] text-[14px] font-semibold text-[#111111] inline-flex items-center justify-center whitespace-nowrap transition"
                    >
                      Details
                    </Link>
                    <Link
                      href={`/puja-booking?puja=${puja.id}`}
                      className="min-h-[40px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[14px] px-3.5 py-2 rounded-[8px] inline-flex items-center justify-center gap-1 whitespace-nowrap transition"
                    >
                      <span>Book Seva</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Connected Chadhava Offerings at this Dham */}
          {chadhavaList.length > 0 && (
            <div className="mt-10 pt-8 border-t border-[#EAEAEA]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[14px] font-medium text-[#555555]">
                    Temple offerings
                  </p>
                  <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
                    Chadhava Offerings for {destination.name}
                  </h2>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {chadhavaList.map((ch) => (
                  <div
                    key={ch.id}
                    className="bg-white rounded-xl border border-[#EAEAEA] p-3.5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <img
                        src={ch.image}
                        alt={ch.name}
                        className="w-full h-28 rounded-lg object-cover border border-[#EAEAEA]"
                      />
                      <div>
                        <p className="text-[14px] font-bold text-[#111111] leading-snug">{ch.name}</p>
                        <p className="text-[14px] text-[#555555] mt-0.5 line-clamp-2">{ch.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#EAEAEA]">
                      <span className="text-sm font-bold text-[#111111]">₹{ch.price}</span>
                      <Link
                        href={`/puja-booking?puja=${pujas[0]?.id || ""}&chadhava=${ch.id}`}
                        className="text-[14px] font-semibold text-[#C62828] hover:text-[#C62828] underline underline-offset-2"
                      >
                        Offer with Puja →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Connected Prasad at this Dham */}
          {prasadList.length > 0 && (
            <div className="mt-10 pt-8 border-t border-[#EAEAEA]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[14px] font-medium text-[#555555]">
                    Temple Prasad
                  </p>
                  <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
                    Prasad from {destination.name}
                  </h2>
                </div>
                <Link
                  href="/prasad"
                  className="text-[14px] font-bold text-[#C62828] hover:text-[#C62828] flex items-center gap-1"
                >
                  <span>All Prasad</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {prasadList.map((prasad) => (
                  <Link
                    key={prasad.id}
                    href={`/prasad/${prasad.slug}`}
                    className="bg-white rounded-xl border border-[#EAEAEA] hover:border-[#D9A441] p-3.5 flex items-center gap-3 transition"
                  >
                    <img
                      src={prasad.images[0]}
                      alt={prasad.name}
                      className="w-16 h-16 rounded-lg object-cover border border-[#EAEAEA] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#111111] truncate">{prasad.name}</p>
                      <p className="text-[14px] text-[#555555] truncate">{prasad.templeName}</p>
                      <p className="text-sm font-bold text-[#111111] mt-1">₹{prasad.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. Frequently Asked Questions (Factual, Concise) */}
      <section className="bg-[#FAF6F0] border-t border-[#EAEAEA] py-8 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-sans text-lg sm:text-xl font-bold text-[#111111] text-center">
            Frequently Asked Questions — {destination.name}
          </h2>

          <div className="mt-5 space-y-2.5">
            {[
              {
                q: "Can I participate in the puja seva remotely from my home?",
                a: "Yes. Vedic priests chant your personal Gotra and family names during the Sankalp at the sanctum. You receive the complete HD video recorded video proof via WhatsApp, and sanctified Mahaprasad is dispatched directly to your address.",
              },
              {
                q: "How is the temple prasad kept fresh during delivery?",
                a: "All sweets and offerings are vacuum-packed in food-grade packaging within hours of the temple aarti. They are shipped via express courier with 30-day freshness guarantee and tracking.",
              },
              {
                q: "Are the archakas qualified according to Vedic traditions?",
                a: SHOW_UNVERIFIED_CLAIMS
          ? "Yes, all rituals are conducted strictly by initiated Vedic archakas affiliated with recognized temple sabhas (such as Kashi Vidwat Parishad) adhering to ancient shastric vidhis."
          : "Yes, all rituals are conducted by traditional temple Archakas adhering to shastric vidhis.",
              },
            ].map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-lg border border-[#EAEAEA] overflow-hidden text-[14px] sm:text-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-3.5 font-semibold text-[#111111] flex justify-between items-center gap-2 cursor-pointer hover:bg-[#FFF8DB]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#555555] transition-transform ${
                        isOpen ? "rotate-180 text-[#111111]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-3.5 pb-3.5 text-[#555555] leading-relaxed border-t border-[#EAEAEA] pt-2.5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <VedicFooter />
    </main>
  );
}

/* --------------------------------------------------------------------------
   2. PUJA DETAIL PAGE (e.g. /pujas/rudrabhishek-kashi, etc.)
   -------------------------------------------------------------------------- */
export function PujaDetailPage({ id }: { id: string }) {
  const puja = ACTIVE_PUJAS.find((item) => item.id === id);
  if (!puja) return <MissingPage />;

  const destination = DESTINATIONS.find((item) => item.id === puja.destination);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Authentic Vidhi details for Rudrabhishek & other core pujas
  const RITUAL_DETAILS: Record<
    string,
    {
      mantraText: string;
      authority: string;
      steps: { title: string; desc: string }[];
      prasadItems: string[];
      faqs: { q: string; a: string }[];
    }
  > = {
    "rudrabhishek-kashi": {
      mantraText: "॥ ॐ नमः शिवाय ॥ हर हर महादेव ॥",
      authority: SHOW_UNVERIFIED_CLAIMS
        ? "Conducted by Rigvedic Matha Shastris (Kashi Vidwat Parishad)"
        : "Conducted by traditional temple Shastris",
      steps: [
        {
          title: "1. Pavitrikaran & Gotra Sankalp",
          desc: "The priest purifies the altar with Maa Ganga jal and formally chants your family Gotra, names, and personal prayer (Manokamna) before the Jyotirlinga.",
        },
        {
          title: "2. Panchamrit Snanam & Gangajal Abhishekam",
          desc: "Continuous consecrated stream of sacred Gangajal, raw cow milk, curd, honey, and cow ghee poured over the Shivalinga while chanting the 11 Anuvakas of Sri Rudram.",
        },
        {
          title: "3. Bilva Patra Arpan & Bhasma Shringar",
          desc: "Offering of fresh tripartite Bilva Patra leaves touched with Chandan, followed by the auspicious Bhasma arpan ceremony.",
        },
        {
          title: "4. Maha Aarti, WhatsApp Video & Prasad Dispatch",
          desc: "Deepam aarti performed. Video proof recorded and sent to your WhatsApp. Sanctified Lal Peda and Ganga jal prasad kit packed for doorstep dispatch.",
        },
      ],
      prasadItems: [
        "Pure Desi Cow Ghee Kashi Lal Peda (250g)",
        "Dashashwamedh Ghat Brahma Kund Holy Gangajal (Sealed Crystal Vial)",
        "Sanctified Jyotirlinga Bhasma & Chandan Tilak",
        "Energized Raksha Kalava thread blessed by Chief Archak",
        "Laminated Darshan Card & Shiva Yantra",
      ],
      faqs: [
        {
          q: "Do I need to be physically present in Varanasi?",
          a: "No. You can participate remotely from home. The Archaka recites your Gotra and family names live during the Sankalp. You receive a personalized HD video recording on WhatsApp as proof.",
        },
        {
          q: "How many family members can be included in the Gotra Sankalp?",
          a: "You can include up to 6 immediate family members under your Gotra. Their names will all be chanted during the Sankalp invocation.",
        },
        {
          q: "When will I receive the video recording and prasad?",
          a: "The WhatsApp video proof link is shared within 2–4 hours after the puja concludes. Consecrated Prasad is dispatched the same day via express delivery (2-4 business days).",
        },
      ],
    },
    default: {
      mantraText: "॥ ॐ श्री विष्णवे नमः ॥",
      authority: "Conducted by initiated Vedic priests at the temple kshetra",
      steps: [
        {
          title: "1. Devotee Sankalp",
          desc: "Priest formally announces your family Gotra and prayer before the deity.",
        },
        {
          title: "2. Sacred Archana & Pushpanjali",
          desc: "Vedic chanting of holy names with fresh flowers, tulsi, and panchamrit.",
        },
        {
          title: "3. Maha Bhog & Aarti",
          desc: "Offering of consecrated satvik sweets followed by deepam aarti.",
        },
        {
          title: "4. WhatsApp Video & Prasad Dispatch",
          desc: "Video proof sent via WhatsApp and prasad dispatched to your home.",
        },
      ],
      prasadItems: [
        "Temple Consecrated Pure Desi Ghee Sweets (250g)",
        "Holy Tirtha Jal from the sacred river",
        "Sanctified Tilak & Energized Raksha Sutra",
      ],
      faqs: [
        {
          q: "Can I choose my preferred date for the puja?",
          a: "Yes, you can choose any preferred date in the booking form, including auspicious days like Pradosham, Ekadashi, or Purnima.",
        },
        {
          q: "How do I receive the video proof?",
          a: "The recording is sent directly to your WhatsApp number within a few hours of the ritual completion.",
        },
      ],
    },
  };

  const details = RITUAL_DETAILS[id] || RITUAL_DETAILS["default"];

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <Navbar />

      {/* 1. Breadcrumbs */}
      <div className="bg-[#FAF6F0] border-b border-[#EAEAEA] py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[14px] text-[#555555]">
          <Link href="/" className="hover:text-[#C62828] transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#555555]" />
          <Link href="/all-pujas" className="hover:text-[#C62828] transition">
            Online Puja
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#555555]" />
          {destination && (
            <>
              <Link
                href={`/tirthas/${destination.id}`}
                className="hover:text-[#C62828] transition"
              >
                {destination.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#555555]" />
            </>
          )}
          <span className="font-semibold text-[#111111] truncate">
            {puja.title}
          </span>
        </div>
      </div>

      {/* 2. Main Two-Column Puja Detail Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Detailed Puja Information & Vidhi Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            {/* Header Block */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-[14px]">
                <span className="font-bold text-[#C62828] bg-[#FFF8DB] px-2.5 py-1 rounded-md border border-[#E5E5E5] uppercase tracking-wider">
                  {puja.temple}
                </span>
                <span className="text-[#555555]">•</span>
                <span className="text-[#555555] font-medium">
                  {destination?.name}
                </span>
              </div>

              <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111]">
                {puja.title}
              </h1>

              <p className="font-devanagari text-[14px] sm:text-sm text-[#111111] font-semibold tracking-wide">
                {puja.hindiTitle} • {details.mantraText}
              </p>

              <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed pt-1">
                {puja.description}
              </p>
            </div>

            {/* Key Quick Facts Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-3 border-y border-[#EAEAEA] text-[14px] text-[#111111]">
              <div className="p-2.5 bg-[#FFF8DB] rounded-lg">
                <span className="text-[14px] text-[#555555] font-medium block">
                  Duration
                </span>
                <span className="font-semibold text-[#111111] mt-0.5 block">
                  {puja.duration}
                </span>
              </div>
              <div className="p-2.5 bg-[#FFF8DB] rounded-lg">
                <span className="text-[14px] text-[#555555] font-medium block">
                  Sankalp
                </span>
                <span className="font-semibold text-[#111111] mt-0.5 block">
                  Family Gotra
                </span>
              </div>
              <div className="p-2.5 bg-[#FFF8DB] rounded-lg">
                <span className="text-[14px] text-[#555555] font-medium block">
                  Video proof
                </span>
                <span className="font-semibold text-[#111111] mt-0.5 block">
                  WhatsApp HD video
                </span>
              </div>
              <div className="p-2.5 bg-[#FFF8DB] rounded-lg">
                <span className="text-[14px] text-[#555555] font-medium block">
                  Prasad box
                </span>
                <span className="font-semibold text-[#111111] mt-0.5 block">
                  Shipped Home
                </span>
              </div>
            </div>

            {/* Authentic Priest Authority */}
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FFF8DB] border border-[#D9A441]/50 text-[14px] sm:text-sm text-[#111111]">
              <Award className="w-5 h-5 text-[#111111] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#111111]">Vedic Archaka Authority</p>
                <p className="text-[#555555] mt-0.5 leading-relaxed text-[14px]">
                  {details.authority}. Every mantra is recited with authentic Vedic intonation (Svara).
                </p>
              </div>
            </div>

            {/* Ritual Sequence Vidhi (Step-by-Step) */}
            <div className="space-y-3 pt-2">
              <h2 className="font-sans text-lg font-bold text-[#111111] flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#C62828]" />
                <span>Puja Vidhi & Ritual Sequence</span>
              </h2>

              <div className="space-y-2.5">
                {details.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white rounded-xl border border-[#EAEAEA] shadow-2xs text-[14px] sm:text-sm"
                  >
                    <p className="font-bold text-[#111111]">{step.title}</p>
                    <p className="text-[#555555] mt-1 leading-relaxed text-[14px] sm:text-sm">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Consecrated Prasad Inclusions */}
            <div className="space-y-3 pt-2">
              <h2 className="font-sans text-lg font-bold text-[#111111] flex items-center gap-2">
                <Package className="w-4 h-4 text-[#C62828]" />
                <span>What Devotees Receive in Prasad Box</span>
              </h2>

              <div className="bg-white rounded-xl border border-[#EAEAEA] shadow-2xs p-4 space-y-2 text-[14px] sm:text-sm">
                {details.prasadItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#111111] flex-shrink-0 mt-0.5" />
                    <span className="text-[#111111] font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="space-y-3 pt-2">
              <h2 className="font-sans text-lg font-bold text-[#111111] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#C62828]" />
                <span>Questions About This Seva</span>
              </h2>

              <div className="space-y-2">
                {details.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-lg border border-[#EAEAEA] overflow-hidden text-[14px] sm:text-sm"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full text-left p-3.5 font-semibold text-[#111111] flex justify-between items-center gap-2 cursor-pointer hover:bg-[#FFF8DB]"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#555555] transition-transform ${
                            isOpen ? "rotate-180 text-[#111111]" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-3.5 pb-3.5 text-[#555555] leading-relaxed border-t border-[#EAEAEA] pt-2 text-[14px] sm:text-sm">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Dedicated Booking Card */}
          <div className="lg:col-span-5 sticky top-20">
            <div className="bg-white rounded-2xl border-2 border-[#D9A441]/60 shadow-lg overflow-hidden">
              {/* Card Header Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                <img
                  src={puja.image}
                  alt={puja.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-[14px] font-bold uppercase tracking-wider text-[#111111] bg-black/60 px-2 py-0.5 rounded border border-[#EAEAEA]">
                    Authentic Temple Seva
                  </span>
                  <p className="font-sans font-bold text-sm sm:text-base mt-1 text-white">
                    {puja.temple}
                  </p>
                </div>
              </div>

              {/* Pricing & Booking Action */}
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-baseline justify-between border-b border-[#EAEAEA] pb-3">
                  <div>
                    <span className="text-[14px] text-[#555555] font-semibold uppercase tracking-wider block">
                      Total Seva Dakshina
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-[#111111]">
                      ₹{puja.onlinePrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <span className="text-[14px] text-[#111111] font-semibold bg-[#FFF8DB] px-2.5 py-1 rounded-[8px] border border-[#E5E5E5]">
                    All Inclusive
                  </span>
                </div>

                <div className="space-y-2 text-[14px] text-[#555555]">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#111111] flex-shrink-0" />
                    <span>Personalized Gotra & Family Sankalp recitation</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#111111] flex-shrink-0" />
                    <span>HD video Sankalp video proof shared on WhatsApp</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#111111] flex-shrink-0" />
                    <span>Consecrated Prasad box delivered to doorstep</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#111111] flex-shrink-0" />
                    <span>Includes complete Puja Samagri & Purohit Dakshina</span>
                  </p>
                </div>

                {/* Primary Booking Button */}
                <Link
                  href={`/puja-booking?puja=${puja.id}`}
                  className="w-full bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-sm sm:text-base py-3.5 px-4 rounded-[10px] flex items-center justify-center gap-2 transition cursor-pointer text-center"
                >
                  <Flame className="w-4 h-4 text-[#111111]" />
                  <span>Continue to Gotra Booking</span>
                  <ArrowRight className="w-4 h-4 text-[#111111]" />
                </Link>

                <div className="pt-2 text-center">
                  <p className="text-[14px] text-[#555555] flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#111111]" />
                    <span>Need priest assistance? Call +91 96213 40116</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VedicFooter />
    </main>
  );
}

/* --------------------------------------------------------------------------
   3. REVIEWS & BLESSINGS PAGE (/reviews)
   -------------------------------------------------------------------------- */
export function ReviewsPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 text-center">
        <p className="text-[14px] font-medium text-[#555555]">
          Devotee experiences
        </p>
        <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111] mt-1">
          Reviews from Devotee Families
        </h1>
        <p className="text-[14px] sm:text-sm text-[#555555] max-w-xl mx-auto mt-2">
          Read verified experiences of devotees across India and worldwide who received sacred Mandir Prasad and participated in remote Vedic Gotra pujas.
        </p>
      </div>
      <VedicFooter />
    </main>
  );
}

/* --------------------------------------------------------------------------
   4. 404 / MISSING PAGE FALLBACK
   -------------------------------------------------------------------------- */
function MissingPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <Navbar />
      <section className="max-w-2xl mx-auto px-4 py-8 sm:py-12 text-center space-y-4">
        <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111]">
          Page Not Found
        </h1>
        <p className="text-[14px] sm:text-sm text-[#555555]">
          The requested sacred destination or puja service could not be located.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[14px] px-4 py-2.5 rounded-[10px]"
        >
          <span>Return to Home</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>
      <VedicFooter />
    </main>
  );
}
