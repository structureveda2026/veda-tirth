"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { ALL_PUJAS, PUJA_CATEGORIES } from "@/data/pujaData";
import {
  Sparkles,
  MapPin,
  Calendar,
  Clock,
  Video,
  CheckCircle2,
  ShieldCheck,
  Flame,
  Search,
  Users,
  Package,
  Droplets,
  ArrowRight,
  Phone,
} from "lucide-react";
import {
  BowArrowIcon,
  TrishulIcon,
  PeacockFeatherIcon,
  DiyaIcon,
  KalashIcon,
} from "@/components/icons/VedicIcons";

const DHAM_FILTERS = [
  { id: "all", label: "All Holy Dhams", hindi: "समस्त धाम", icon: KalashIcon },
  { id: "kashi", label: "Kashi Vishwanath", hindi: "काशी विश्वनाथ", icon: TrishulIcon },
  { id: "ayodhya", label: "Ayodhya Janmabhoomi", hindi: "अयोध्या धाम", icon: BowArrowIcon },
  { id: "vrindavan", label: "Banke Bihari Vrindavan", hindi: "वृन्दावन धाम", icon: PeacockFeatherIcon },
  { id: "haridwar", label: "Haridwar Devbhumi", hindi: "हरिद्वार तीर्थ", icon: DiyaIcon },
];

function AllPujasContent() {
  const [activeDham, setActiveDham] = useState<string>("all");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredPujas = useMemo(() => {
    return ALL_PUJAS.filter((puja) => {
      // 1. Dham match
      const matchesDham = activeDham === "all" || puja.destination === activeDham;

      // 2. Category match
      const matchesCategory =
        activeCategory === "all" ||
        puja.categorySlug === activeCategory ||
        puja.category === activeCategory;

      // 3. Search query match
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        puja.title.toLowerCase().includes(query) ||
        puja.hindiTitle.toLowerCase().includes(query) ||
        puja.temple.toLowerCase().includes(query) ||
        puja.deity.toLowerCase().includes(query) ||
        puja.description.toLowerCase().includes(query);

      return matchesDham && matchesCategory && matchesSearch;
    });
  }, [activeDham, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#261612]">
      <Navbar />

      {/* 1. Auspicious Real-time Daily Panchang & Tithi Banner */}
      <div className="bg-gradient-to-r from-[#3D0B0B] via-[#4A0E0E] to-[#3D0B0B] text-amber-100 border-b border-[#D4AF37]/50 shadow-inner px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs gap-2 text-center md:text-left">
          <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
            <span className="font-serif font-bold text-[#D4AF37] tracking-wider text-[11px] sm:text-xs">
              ॥ ॐ नमः शिवाय • जय श्री राम • राधे राधे ॥
            </span>
            <span className="hidden sm:inline text-amber-400/50">•</span>
            <span className="text-amber-200/90 font-medium text-[11px] sm:text-xs">
              आज का पंचांग: <strong className="text-white font-semibold">द्वादशी तिथि</strong> • शुभ अभिजीत मुहूर्त (11:48 AM - 12:36 PM) • गंगा स्नान पुण्य
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 text-[11px]">
            <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-semibold">148 Devotees Sankalpas in Progress</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Hero Section: Cultural Temple Architecture Styling */}
      <section className="bg-[#1A0505] text-white py-6 sm:py-9 border-b-4 border-[#D4AF37] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center gap-2 text-xs text-amber-300/80 font-medium pb-1">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-[#D4AF37] font-bold">All Sacred Vedic Pujas</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 border border-[#D4AF37]/70 text-amber-200 text-xs font-bold uppercase tracking-wider shadow-md">
            <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>॥ सर्व तीर्थ मयी पूजा • सपरिवार गोत्र संकल्प सेवा सूची ॥</span>
          </div>

          <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-lg">
            All Sacred Vedic Pujas & Sevas
          </h1>

          <p className="text-xs sm:text-sm text-stone-200 leading-relaxed max-w-3xl mx-auto">
            Select any consecrated Vedic Puja across Kashi Vishwanath, Ayodhya Janmabhoomi, Vrindavan Banke Bihari, and Haridwar. Certified Matha Acharyas perform your individualized Gotra Sankalp before the sanctum sanctorum with 100% WhatsApp video proof and doorstep Mahaprasad delivery.
          </p>

          {/* Quick Stats Pill */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-1 text-xs text-amber-200">
            <span className="flex items-center gap-1 bg-black/50 px-3 py-1 rounded-lg border border-[#D4AF37]/40">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> 21 Verified Sevas
            </span>
            <span className="flex items-center gap-1 bg-black/50 px-3 py-1 rounded-lg border border-[#D4AF37]/40">
              <Video className="w-3.5 h-3.5 text-emerald-400" /> 100% WhatsApp Video Darshan
            </span>
            <span className="flex items-center gap-1 bg-black/50 px-3 py-1 rounded-lg border border-[#D4AF37]/40">
              <Package className="w-3.5 h-3.5 text-amber-400" /> Doorstep Consecrated Prasad
            </span>
          </div>

          {/* Clean Central Search Console inside Hero */}
          <div className="max-w-xl mx-auto pt-2 w-full">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-300/80" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Puja, Deity, or Mandir (e.g. Rudrabhishek, Kashi, Ram Lalla)..."
                className="w-full pl-10 pr-9 py-2 rounded-full border border-[#D4AF37]/60 bg-black/50 backdrop-blur-md text-xs sm:text-sm text-white placeholder-amber-200/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] shadow-inner"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-amber-200 hover:text-white cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filter Controls (Non-Sticky, Natural Scroll, Sleek & Compact) */}
      <section className="bg-[#FAF6EE] border-b border-amber-200/80 py-2.5 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-2">
          
          {/* Row 1: Compact Dham Filter Chips */}
          <div className="overflow-x-auto no-scrollbar py-0.5">
            <div className="flex items-center gap-1.5 min-w-max">
              <span className="text-[11px] font-bold text-stone-700 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#7A1B1B]" /> Dham:
              </span>
              {DHAM_FILTERS.map((dham) => {
                const Icon = dham.icon;
                const isActive = activeDham === dham.id;
                const count =
                  dham.id === "all"
                    ? ALL_PUJAS.length
                    : ALL_PUJAS.filter((p) => p.destination === dham.id).length;

                return (
                  <button
                    key={dham.id}
                    type="button"
                    onClick={() => setActiveDham(dham.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer border whitespace-nowrap shrink-0 shadow-2xs ${
                      isActive
                        ? "bg-[#7A1B1B] text-amber-100 border-[#D4AF37] ring-1 ring-[#D4AF37] shadow-xs"
                        : "bg-white text-stone-700 hover:text-[#7A1B1B] hover:bg-amber-50 border-stone-200"
                    }`}
                  >
                    <Icon className={`w-3 h-3 ${isActive ? "text-amber-300" : "text-[#7A1B1B]"}`} />
                    <span>{dham.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        isActive ? "bg-[#D4AF37] text-[#480D0D]" : "bg-stone-100 text-stone-600"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: Compact Category Filter Tabs */}
          <div className="overflow-x-auto no-scrollbar pt-1.5 border-t border-amber-200/60">
            <div className="flex items-center gap-1.5 min-w-max text-xs">
              <span className="text-[11px] font-bold text-stone-700 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#E65100]" /> Category:
              </span>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === "all"
                    ? "bg-[#D4AF37] text-[#4A0E0E] shadow-2xs"
                    : "bg-white text-stone-700 hover:text-[#7A1B1B] hover:bg-amber-50 border border-stone-200"
                }`}
              >
                All Sevas ({ALL_PUJAS.length})
              </button>
              {PUJA_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.slug;
                const count = ALL_PUJAS.filter(
                  (p) => p.categorySlug === cat.slug || p.category === cat.slug
                ).length;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? "bg-[#D4AF37] text-[#4A0E0E] font-bold shadow-2xs"
                        : "bg-white text-stone-700 hover:text-[#7A1B1B] hover:bg-amber-50 border border-stone-200"
                    }`}
                  >
                    <span>{cat.title}</span>
                    <span className="ml-1 text-[10px] opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Puja Cards Grid */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full">
        {filteredPujas.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-amber-200 p-8 space-y-4 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-[#7A1B1B] flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#4A0E0E]">
              No Sacred Pujas Found
            </h3>
            <p className="text-xs text-stone-500">
              No pujas matched your selected filters. Try changing the Dham, category, or search keywords.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveDham("all");
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded-xl bg-[#7A1B1B] text-amber-100 text-xs font-bold hover:bg-[#581010] transition cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {filteredPujas.map((puja) => {
              const onlineDakshina = puja.onlinePrice || puja.startingPrice || 2100;
              const inPersonDakshina =
                puja.inPersonPrice || Math.round((puja.startingPrice || 2100) * 1.6);

              return (
                <div
                  key={puja.id}
                  className="bg-white rounded-2xl border border-amber-200/90 hover:border-[#D4AF37] transition-all duration-200 flex flex-col overflow-hidden shadow-xs hover:shadow-md group relative"
                >
                  {/* Temple Image with Sanctum Badges */}
                  <div className="relative h-44 sm:h-48 overflow-hidden bg-stone-900">
                    <img
                      src={puja.image}
                      alt={puja.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md text-amber-200 text-[10px] font-bold border border-[#D4AF37]/50 shadow-xs">
                        <MapPin className="w-3 h-3 text-[#D4AF37]" />
                        <span>{puja.destination === "kashi" ? "Kashi Vishwanath Dham" : puja.destination === "ayodhya" ? "Ayodhya Janmabhoomi" : puja.destination === "vrindavan" ? "Vrindavan Dham" : "Haridwar Devbhumi"}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-[10px] font-bold border border-emerald-500/40">
                        <Video className="w-3 h-3 text-emerald-400" />
                        <span>1080p Video Proof</span>
                      </span>
                    </div>

                    {/* Bottom Image Overlay: Deity Mantra */}
                    <div className="absolute bottom-2 left-2.5 right-2.5">
                      <p className="font-serif text-[11px] text-amber-300 font-bold tracking-wide truncate drop-shadow">
                        {puja.deityMantra}
                      </p>
                    </div>
                  </div>

                  {/* Card Content (Zero Duplicate Content) */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      {/* Single, Canonical Title Header */}
                      <div>
                        <h3 className="font-serif text-base sm:text-lg font-bold text-[#4A0E0E] leading-snug group-hover:text-[#E65100] transition">
                          {puja.title}
                        </h3>
                        <p className="font-devanagari text-xs text-amber-800 font-semibold mt-0.5">
                          {puja.hindiTitle}
                        </p>
                      </div>

                      {/* Mandir & Priest Authority Breakdown */}
                      <div className="space-y-1 text-xs text-stone-700 bg-[#FAF6EE] p-2.5 rounded-xl border border-amber-200/70">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3 h-3 text-[#E65100] shrink-0" />
                          <span className="font-bold text-stone-800 truncate text-[11px]">
                            {puja.temple}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1 text-[11px] text-stone-600">
                          <span className="truncate">
                            <strong>Priest:</strong> {puja.shastriAuthority ? puja.shastriAuthority.split("(")[0] : "Verified Temple Acharyas"}
                          </span>
                          <span className="shrink-0 font-medium text-amber-900 bg-amber-100/80 px-1.5 py-0.2 rounded text-[10px]">
                            {puja.duration}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {puja.description}
                      </p>

                      {/* Inclusions Pills */}
                      <div className="grid grid-cols-2 gap-1 text-[10px] font-medium text-stone-700 pt-0.5">
                        <div className="flex items-center gap-1 bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/60 truncate">
                          <Package className="w-2.5 h-2.5 text-[#E65100] shrink-0" />
                          <span className="truncate">Prasad Box (Ghee Sweets)</span>
                        </div>
                        <div className="flex items-center gap-1 bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/60 truncate">
                          <Droplets className="w-2.5 h-2.5 text-sky-600 shrink-0" />
                          <span className="truncate">Holy Gangajal Flask</span>
                        </div>
                        <div className="flex items-center gap-1 bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/60 truncate">
                          <Sparkles className="w-2.5 h-2.5 text-amber-600 shrink-0" />
                          <span className="truncate">Bhasma & Raksha Sutra</span>
                        </div>
                        <div className="flex items-center gap-1 bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/60 truncate">
                          <Video className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                          <span className="truncate">WhatsApp Video Proof</span>
                        </div>
                      </div>
                    </div>

                    {/* Price & Action Buttons */}
                    <div className="pt-3 border-t border-amber-200/80 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">
                            Dakshina (All-Inclusive)
                          </span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-lg sm:text-xl font-black text-[#E65100]">
                              ₹{onlineDakshina}
                            </span>
                            <span className="text-[10px] text-stone-500 font-medium">
                              (Online) / ₹{inPersonDakshina} (In-Person)
                            </span>
                          </div>
                        </div>

                        <span className="text-[9px] text-emerald-800 bg-emerald-100 font-bold px-1.5 py-0.5 rounded border border-emerald-300 shrink-0">
                          Tax & Delivery Incl.
                        </span>
                      </div>

                      {/* Prominent Action Button: Directly Routes to Dedicated Puja Booking Page */}
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/pujas/${puja.id}`}
                          className="flex-1 py-2 px-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1 bg-amber-50 hover:bg-amber-100 text-[#7A1B1B] border border-amber-300 transition cursor-pointer text-center whitespace-nowrap min-h-[38px]"
                        >
                          <span>View Details</span>
                        </Link>

                        <Link
                          href={`/puja-booking?puja=${puja.id}&mode=online`}
                          className="flex-[1.5] py-2 px-3 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#E65100] via-[#FF6F00] to-[#E65100] text-white hover:from-[#BF360C] hover:to-[#E65100] shadow-md shadow-orange-900/15 transition cursor-pointer text-center whitespace-nowrap min-h-[38px]"
                        >
                          <Flame className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                          <span>Book Gotra Sankalp →</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Help & Trust Reassurance */}
        <section className="mt-10 bg-gradient-to-r from-[#FAF6EE] via-[#FFFDF9] to-[#FAF6EE] p-5 sm:p-6 rounded-2xl border border-amber-300/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-amber-100 text-[#7A1B1B] flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#7A1B1B]" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#261612]">
                Need Custom Gotra Sankalp or Specialized Anushthan at Any Dham?
              </p>
              <p className="text-xs text-stone-500">
                Our certified Temple Trust Acharyas can arrange customized Mahamrityunjaya, Baglamukhi, or Navchandi paths.
              </p>
            </div>
          </div>
          <a
            href="tel:18008332847"
            className="px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37] text-xs font-bold text-[#7A1B1B] hover:bg-amber-50 transition whitespace-nowrap cursor-pointer shadow-xs flex items-center gap-1.5 shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#E65100]" />
            <span>Talk to Temple Purohit: 1800-VEDA-TIRTH</span>
          </a>
        </section>
      </main>

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}

export default function AllPujasPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFDF9] flex items-center justify-center text-stone-600 text-sm font-serif">
          ॥ ॐ नमः शिवाय ॥ Loading All Sacred Vedic Pujas...
        </div>
      }
    >
      <AllPujasContent />
    </Suspense>
  );
}
