"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import TrackOrderModal from "@/components/TrackOrderModal";
import ProductDetailModal from "@/components/ProductDetailModal";
import PujaBookingModal from "@/components/PujaBookingModal";
import {
  ShieldCheck,
  CheckCircle2,
  Award,
  Sparkles,
  Clock,
  Video,
  PhoneCall,
  FileText,
  Lock,
  Heart,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Download,
  Droplets,
  Eye,
  Play,
  Volume2,
  Check,
  Flame,
  Star,
  ExternalLink,
  Info,
  Calendar,
  Share2,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
  OmIcon,
  MandirIcon,
  LotusIcon,
  TempleBellIcon,
  ShankhIcon,
} from "@/components/icons/VedicIcons";

// ============================================================================
// DATA STRUCTURES
// ============================================================================

interface LabReportTab {
  id: "microbial" | "ghee" | "chemical" | "vacuum";
  title: string;
  hindiTitle: string;
  badge: string;
  testStandard: string;
  nablLab: string;
  metrics: {
    parameter: string;
    fssaiLimit: string;
    vedaTirthResult: string;
    status: "pass" | "exceeds";
  }[];
  verdict: string;
}

const LAB_REPORTS: LabReportTab[] = [
  {
    id: "microbial",
    title: "Microbiological Safety Test",
    hindiTitle: "सूक्ष्मजैविक सुरक्षा परीक्षण",
    badge: "100% Sterile & Pathogen-Free",
    testStandard: "IS 5401 / IS 5887 (Part 1 & 3)",
    nablLab: "Vedic Analytical NABL Lab #TC-8492 (Govt. Approved)",
    metrics: [
      { parameter: "Total Coliform Count", fssaiLimit: "Max 10 CFU/g", vedaTirthResult: "Absent (< 1 CFU/g)", status: "pass" },
      { parameter: "Salmonella & Shigella", fssaiLimit: "Absent in 25g", vedaTirthResult: "Zero Detected (Negative)", status: "pass" },
      { parameter: "Escherichia coli (E. coli)", fssaiLimit: "Absent in 1g", vedaTirthResult: "Zero Detected (Negative)", status: "pass" },
      { parameter: "Yeast & Mold Count", fssaiLimit: "Max 50 CFU/g", vedaTirthResult: "< 5 CFU/g (Satvik Safe)", status: "pass" },
      { parameter: "Aflatoxin (B1, B2, G1, G2)", fssaiLimit: "Max 15 µg/kg", vedaTirthResult: "Nil (< 0.1 µg/kg)", status: "pass" },
    ],
    verdict: "Batch certified 100% microbiologically safe for immediate prasad sevan across all age groups including infants and elders.",
  },
  {
    id: "ghee",
    title: "Pure Desi Cow Ghee (Bilona) Audit",
    hindiTitle: "शुद्ध पारम्परिक बिलोना गोघृत परीक्षण",
    badge: "A2 Gir Cow Churned • Zero Adulteration",
    testStandard: "FSSAI Compendium / Agmark Special Grade",
    nablLab: "National Dairy & Satvik Standards Authority #AG-1102",
    metrics: [
      { parameter: "Baudouin Test (Vanaspati/Palm Oil)", fssaiLimit: "Negative", vedaTirthResult: "Negative (Confirmed Zero Palm Oil)", status: "pass" },
      { parameter: "Reichert-Meissl (RM) Value", fssaiLimit: "Min 28.0", vedaTirthResult: "29.8 (Exceeds Pure Cow Ghee Norm)", status: "pass" },
      { parameter: "Polenske Value", fssaiLimit: "1.0 - 2.0", vedaTirthResult: "1.65 (Optimal Butterfat Balance)", status: "pass" },
      { parameter: "Free Fatty Acids (as Oleic Acid)", fssaiLimit: "Max 1.4%", vedaTirthResult: "0.22% (Ultra-Fresh Bilona)", status: "pass" },
      { parameter: "A2 Beta-Casein Protein Marker", fssaiLimit: "Presence Verified", vedaTirthResult: "100% Indigenous Bos Indicus Allele", status: "pass" },
    ],
    verdict: "Crafted exclusively from curd of grass-fed desi Gir & Sahiwal cows using ancient wooden bilona churning. No chemical refinement.",
  },
  {
    id: "chemical",
    title: "Heavy Metal & Synthetic Additives Screening",
    hindiTitle: "विषाक्त धातु एवं रसायन रहित प्रमाणन",
    badge: "Zero Lead • Zero Synthetic Dyes",
    testStandard: "ICP-MS / AOAC 2015.01",
    nablLab: "Geo-Vedic Toxicology & Purity Centre #NABL-9921",
    metrics: [
      { parameter: "Lead (Pb)", fssaiLimit: "Max 2.5 mg/kg", vedaTirthResult: "Undetected (< 0.01 mg/kg)", status: "pass" },
      { parameter: "Arsenic (As)", fssaiLimit: "Max 1.1 mg/kg", vedaTirthResult: "Undetected (< 0.01 mg/kg)", status: "pass" },
      { parameter: "Cadmium (Cd)", fssaiLimit: "Max 1.0 mg/kg", vedaTirthResult: "Undetected (< 0.005 mg/kg)", status: "pass" },
      { parameter: "Artificial Food Colour (Tartrazine/Sunset)", fssaiLimit: "Permitted Max 100ppm", vedaTirthResult: "0% Added (Pure Kesar & Haldi Only)", status: "pass" },
      { parameter: "Chemical Preservatives (Benzoate/Sorbate)", fssaiLimit: "Class II Preservatives", vedaTirthResult: "0.0% (Completely Preservative-Free)", status: "pass" },
    ],
    verdict: "All offerings are colored naturally with pure Kashmiri saffron (Kesar) and organic turmeric. No petroleum-derived food dyes.",
  },
  {
    id: "vacuum",
    title: "High-Barrier Vacuum Packaging Integrity",
    hindiTitle: "निर्वात स्वर्ण-पात्र एवं ताजगी परीक्षण",
    badge: "30-Day Freshness Guarantee",
    testStandard: "ASTM F1929 / ASTM D3078 Leak Test",
    nablLab: "Advanced Barrier Packaging Laboratory #PKG-7740",
    metrics: [
      { parameter: "Residual Headspace Oxygen (O2)", fssaiLimit: "< 2.0%", vedaTirthResult: "0.42% (Ultra-Inert Nitrogen Seal)", status: "pass" },
      { parameter: "Moisture Vapor Transmission Rate (MVTR)", fssaiLimit: "< 0.5 g/m²/day", vedaTirthResult: "0.08 g/m²/day (Gold Foil Barrier)", status: "pass" },
      { parameter: "Hermetic Bubble Emission Test", fssaiLimit: "Zero Bubbles at -50 kPa", vedaTirthResult: "100% Pass (No Micro-Punctures)", status: "pass" },
      { parameter: "Aroma Retention Index (30 Days)", fssaiLimit: "Min 85%", vedaTirthResult: "99.4% (Fresh Temple Sanctum Aroma)", status: "pass" },
      { parameter: "Tamper Hologram Delamination Force", fssaiLimit: "> 15 N/25mm", vedaTirthResult: "Destructive Tamper-Evident Void Seal", status: "pass" },
    ],
    verdict: "Maintains consecrated aarti freshness, crispness, and aroma for 30 days without any refrigeration or artificial stabilizing additives.",
  },
];

export default function SanctityClientView() {
  const { openPujaBooking, setIsTrackOrderOpen } = useCart();
  const [activeLabTab, setActiveLabTab] = useState<LabReportTab["id"]>("microbial");
  const [selectedReportForModal, setSelectedReportForModal] = useState<LabReportTab | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const currentTab = LAB_REPORTS.find((r) => r.id === activeLabTab) || LAB_REPORTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#261612] selection:bg-[#E65100]/20 selection:text-[#7A1B1B]">
      {/* 1. Header & Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* ==================================================================
            1. ROYAL HERO BANNER & DEVANAGARI INVOCATION
            ================================================================== */}
        <section className="relative overflow-hidden bg-black text-white pt-6 sm:pt-10 pb-12 sm:pb-16 border-b-2 border-[#D4AF37] shadow-2xl">
          {/* Authentic Sanctity Temple & Prasad Background Banner - Vivid & Clear */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div 
              className="w-full h-full bg-cover bg-center opacity-85 scale-105"
              style={{ backgroundImage: `url('/hero_kashi_temple.jpg')` }}
            />
            {/* Clean Subtle Dark Vignette for Banner Visibility & Legibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/65" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)]" />
          </div>

          {/* Subtle Sacred Yantra Geometric Grid */}
          <div className="absolute inset-0 opacity-[0.045] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:28px_28px]" />

          {/* Golden Divine Glows */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#D4AF37]/15 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-1/3 -left-32 w-[450px] h-[450px] bg-[#E65100]/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 -right-32 w-[450px] h-[450px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5 sm:space-y-6">
            
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-amber-200/80">
              <Link href="/" className="hover:text-amber-100 transition flex items-center gap-1">
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-amber-300 font-semibold">Sanctity Guarantee & Vedic Purity</span>
            </nav>

            {/* Sacred Inscription Crest */}
            <div className="text-center space-y-2.5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/65 border border-[#D4AF37]/80 shadow-xl backdrop-blur-md">
                <DiyaIcon className="w-4 h-4 text-[#D4AF37] animate-pulse" />
                <span className="font-devanagari text-xs sm:text-sm font-bold text-amber-300 tracking-widest">
                  ॥ पवित्रता परमो धर्मः ॥
                </span>
                <span className="text-[11px] text-amber-200/90 font-medium">
                  • Purity is the Highest Dharma
                </span>
              </div>

              {/* Majestic Headline */}
              <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.15] max-w-4xl mx-auto drop-shadow-lg">
                Sanctity Guarantee &{" "}
                <span className="relative inline-block">
                  <span className="gold-foil-text font-black">
                    Vedic Purity Protocol
                  </span>
                  <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#FF6F00] to-transparent rounded-full" />
                </span>
              </h1>

              {/* Reverent Subtitle for Devotees */}
              <p className="font-sans text-xs sm:text-sm md:text-base text-amber-100/95 max-w-3xl mx-auto leading-relaxed drop-shadow-sm font-medium">
                Bridging sacred temple altars to your home with uncompromised Vedic sanctity. Every offering is consecrated at the sanctum sanctorum during morning Mangala Aarti, crafted in pure A2 Bilona cow ghee, and vacuum-sealed with holy Kashi Gangajal.
              </p>
            </div>

            {/* 4 Quick Assurance Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-4 max-w-4xl mx-auto">
              <div className="bg-black/65 border border-[#D4AF37]/50 rounded-2xl p-3.5 text-center backdrop-blur-md shadow-lg flex flex-col items-center justify-center space-y-1">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 text-[#D4AF37] flex items-center justify-center mb-0.5">
                  <MandirIcon className="w-4 h-4" />
                </div>
                <p className="font-serif font-bold text-xs sm:text-sm text-white">100% Mandir Sourced</p>
                <p className="text-[10px] text-amber-200/80">Sanctum Trusts Direct</p>
              </div>

              <div className="bg-black/65 border border-[#D4AF37]/50 rounded-2xl p-3.5 text-center backdrop-blur-md shadow-lg flex flex-col items-center justify-center space-y-1">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 text-[#D4AF37] flex items-center justify-center mb-0.5">
                  <Flame className="w-4 h-4" />
                </div>
                <p className="font-serif font-bold text-xs sm:text-sm text-white">A2 Bilona Cow Ghee</p>
                <p className="text-[10px] text-amber-200/80">Zero Preservatives / Palm Oil</p>
              </div>

              <div className="bg-black/65 border border-[#D4AF37]/50 rounded-2xl p-3.5 text-center backdrop-blur-md shadow-lg flex flex-col items-center justify-center space-y-1">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 text-[#D4AF37] flex items-center justify-center mb-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <p className="font-serif font-bold text-xs sm:text-sm text-white">FSSAI & NABL Tested</p>
                <p className="text-[10px] text-amber-200/80">Central Lic. #10024099000128</p>
              </div>

              <div className="bg-black/65 border border-[#D4AF37]/50 rounded-2xl p-3.5 text-center backdrop-blur-md shadow-lg flex flex-col items-center justify-center space-y-1">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 text-[#D4AF37] flex items-center justify-center mb-0.5">
                  <Video className="w-4 h-4" />
                </div>
                <p className="font-serif font-bold text-xs sm:text-sm text-white">WhatsApp Video Proof</p>
                <p className="text-[10px] text-amber-200/80">1080p Gotra Recitation</p>
              </div>
            </div>

            {/* Quick Action Ribbon */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="#sacred-pillars"
                className="btn-gold-luxury text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm shadow-xl flex items-center gap-2 ring-1 ring-[#D4AF37]/60"
              >
                <span>Read 4 Pillars of Purity</span>
                <ChevronDown className="w-4 h-4" />
              </a>

              <a
                href="#lab-reports"
                className="bg-white/10 hover:bg-white/20 text-amber-200 font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm border border-[#D4AF37]/70 backdrop-blur-md transition flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#D4AF37]" />
                <span>View NABL Lab Reports</span>
              </a>
            </div>

          </div>
        </section>

        {/* ==================================================================
            2. THE 4 SACRED PILLARS OF PURITY (DETAILED BREAKDOWN)
            ================================================================== */}
        <section id="sacred-pillars" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 border border-[#D4AF37]/40 text-[#7A1B1B] text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E65100]" />
              <span>THE 4 SACRED PILLARS • चतुर्विध पवित्रता स्तम्भ</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#261612]">
              How Every Offering Remains 100% Satvik & Divine
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              We understand that consecrated prasad is not mere food — it is the living blessing of Bhagwan. Our rigorous Vedic standard ensures complete transparency from sanctum arpanam to your home altar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            
            {/* Pillar 1: 100% Mandir Sourced */}
            <div className="gold-bevel-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden bg-[#FFFDF9]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full pointer-events-none" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7A1B1B] to-[#480D0D] text-amber-200 flex items-center justify-center shadow-md">
                    <MandirIcon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold text-[#7A1B1B] bg-amber-100/90 border border-amber-300 px-3 py-1 rounded-full">
                    Pillar I • प्रथम स्तम्भ
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    100% Mandir Sourced
                  </h3>
                  <p className="font-devanagari text-xs sm:text-sm font-semibold text-[#E65100]">
                    सीधे मंदिर गर्भगृह से मंगल आरती उपरांत अर्पण
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Every gram of prasad is procured daily from authorized temple trust sanctum kitchens during morning Mangala Aarti. We do not engage with commercial market aggregators or secondary confectioners.
                </p>

                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                  <p className="text-xs font-bold text-[#7A1B1B] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Authorized Sanctum Sources:</span>
                  </p>
                  <ul className="text-xs text-stone-700 space-y-1.5">
                    <li className="flex items-start gap-2">
                      <TrishulIcon className="w-3.5 h-3.5 text-[#7A1B1B] mt-0.5 flex-shrink-0" />
                      <span><strong>Kashi:</strong> Shri Kashi Vishwanath Dham Trust Sewa Bhandar (4:00 AM Aarti).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <BowArrowIcon className="w-3.5 h-3.5 text-[#E65100] mt-0.5 flex-shrink-0" />
                      <span><strong>Ayodhya:</strong> Shri Ram Janmabhoomi Teerth Kshetra (Shringar Aarti).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <PeacockFeatherIcon className="w-3.5 h-3.5 text-emerald-700 mt-0.5 flex-shrink-0" />
                      <span><strong>Vrindavan:</strong> Shri Banke Bihari Ji Mandir Goswami Parivar (Rajbhog).</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-amber-100 flex items-center justify-between text-xs text-stone-500">
                <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                  <Check className="w-3.5 h-3.5" /> Daily Trust Verification Seal
                </span>
                <span className="font-mono text-[11px]">Dispatch: Same Day</span>
              </div>
            </div>

            {/* Pillar 2: Pure Desi Cow Ghee (Bilona) */}
            <div className="gold-bevel-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden bg-[#FFFDF9]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full pointer-events-none" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E65100] to-[#BF360C] text-amber-100 flex items-center justify-center shadow-md">
                    <Flame className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold text-[#E65100] bg-orange-100/90 border border-orange-300 px-3 py-1 rounded-full">
                    Pillar II • द्वितीय स्तम्भ
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Pure Desi Cow Ghee (Bilona)
                  </h3>
                  <p className="font-devanagari text-xs sm:text-sm font-semibold text-[#E65100]">
                    पारम्परिक बिलोना विधि • शून्य मिलावट • शून्य पाम तेल
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Handcrafted strictly from the curd of grass-fed indigenous A2 Gir and Sahiwal cows using bidirectional wooden churners before sunrise. Zero palm oil, zero animal fat, and zero artificial vanaspati essences.
                </p>

                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                  <p className="text-xs font-bold text-[#7A1B1B] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Vedic Culinary Principles:</span>
                  </p>
                  <ul className="text-xs text-stone-700 space-y-1.5">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E65100] mt-1.5 flex-shrink-0" />
                      <span><strong>Curd-Churned (Bilona):</strong> Extracted from cultured yogurt (dahi), not commercial industrial cream.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E65100] mt-1.5 flex-shrink-0" />
                      <span><strong>Strict Satvik Standard:</strong> 100% free from onion, garlic, gelatin, alcohol, or artificial preservatives.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E65100] mt-1.5 flex-shrink-0" />
                      <span><strong>Kashmiri Saffron (Kesar):</strong> Naturally perfumed with pure saffron threads and cardamom seeds.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-amber-100 flex items-center justify-between text-xs text-stone-500">
                <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                  <Check className="w-3.5 h-3.5" /> Baudouin Test Passed (Zero Vanaspati)
                </span>
                <span className="font-mono text-[11px]">RM Value: 29.8</span>
              </div>
            </div>

            {/* Pillar 3: Certified Vedic Brahmins */}
            <div className="gold-bevel-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden bg-[#FFFDF9]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full pointer-events-none" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7A1B1B] to-[#991B1B] text-amber-200 flex items-center justify-center shadow-md">
                    <OmIcon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold text-[#7A1B1B] bg-amber-100/90 border border-amber-300 px-3 py-1 rounded-full">
                    Pillar III • तृतीय स्तम्भ
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Certified Vedic Brahmins
                  </h3>
                  <p className="font-devanagari text-xs sm:text-sm font-semibold text-[#E65100]">
                    दीक्षित वैदिक शास्त्री द्वारा शुद्ध गोत्र संकल्प
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Preparation and puja arpanam are presided by lifelong Vedic scholars trained in Varanasi, Mathura, and Ayodhya Mathas. Devotee Gotra, Nakshatra, and family names are distinctly invoked with authentic Vedic swara intonations.
                </p>

                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                  <p className="text-xs font-bold text-[#7A1B1B] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Shastric Lineage Protocols:</span>
                  </p>
                  <ul className="text-xs text-stone-700 space-y-1.5">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7A1B1B] mt-1.5 flex-shrink-0" />
                      <span><strong>Vedic Shiksha:</strong> Authentic graduates of Kashi Sampurnanand Sanskrit Vishwavidyalaya.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7A1B1B] mt-1.5 flex-shrink-0" />
                      <span><strong>Apastamba & Bodhayana:</strong> Pujas strictly follow Shraut ritual traditions with sacred Kusha grass.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7A1B1B] mt-1.5 flex-shrink-0" />
                      <span><strong>Personalized Sankalp:</strong> Inscribing your family Gotra and special prayer in the temple registry.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-amber-100 flex items-center justify-between text-xs text-stone-500">
                <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                  <Check className="w-3.5 h-3.5" /> Video Proof with Gotra Chanting
                </span>
                <span className="font-mono text-[11px]">Rigveda & Yajurveda</span>
              </div>
            </div>

            {/* Pillar 4: Tamper-Proof Vacuum Packaging */}
            <div className="gold-bevel-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden bg-[#FFFDF9]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-full pointer-events-none" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-800 to-teal-900 text-amber-200 flex items-center justify-center shadow-md">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100/90 border border-emerald-300 px-3 py-1 rounded-full">
                    Pillar IV • चतुर्थ स्तम्भ
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                    Tamper-Proof Vacuum Packaging
                  </h3>
                  <p className="font-devanagari text-xs sm:text-sm font-semibold text-[#E65100]">
                    30 दिवसीय ताजगी गारंटी • खाद्य-ग्रेड स्वर्ण पात्र
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Packed in pharmaceutical-grade gold foil containers flushed with inert food-grade nitrogen. Prevents oxygenation, humidity, and transit damage while retaining temple altar aroma for a guaranteed 30 days.
                </p>

                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                  <p className="text-xs font-bold text-[#7A1B1B] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Advanced Food-Barrier Features:</span>
                  </p>
                  <ul className="text-xs text-stone-700 space-y-1.5">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 mt-1.5 flex-shrink-0" />
                      <span><strong>Nitrogen Vacuum Flush:</strong> Zero moisture accumulation or rancidity without synthetic preservatives.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 mt-1.5 flex-shrink-0" />
                      <span><strong>Temple Hologram Seal:</strong> Destructive void seal prevents opening or tampering in transit.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 mt-1.5 flex-shrink-0" />
                      <span><strong>Crystal Protection:</strong> Gangajal vial sealed in leak-proof copper threaded crystal phial.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-amber-100 flex items-center justify-between text-xs text-stone-500">
                <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                  <Check className="w-3.5 h-3.5" /> 30-Day Sealed Shelf Life
                </span>
                <span className="font-mono text-[11px]">Oxygen: &lt; 0.5%</span>
              </div>
            </div>

          </div>

        </section>

        {/* ==================================================================
            3. LAB REPORTS & FSSAI CERTIFICATION SHOWCASE
            ================================================================== */}
        <section id="lab-reports" className="py-14 sm:py-20 bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EA] to-[#FFFDF9] border-y border-[#D4AF37]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D4AF37]/30">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>GOVERNMENT OF INDIA CENTRAL FSSAI LICENSE #10024099000128</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#261612]">
                  Scientific Validation & NABL Lab Reports
                </h2>
                <p className="text-xs sm:text-sm text-stone-600">
                  Devotion paired with rigorous modern science. Every production batch undergoes independent multi-parameter testing before sacred dispatch.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#D4AF37]/50 shadow-md flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-[#480D0D] font-extrabold flex items-center justify-center text-sm shadow-inner">
                  NABL
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-[#261612]">ISO/IEC 17025:2017</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">Accredited Testing Laboratory</p>
                  <p className="text-[10px] text-stone-400">Batch Validity: Active Daily</p>
                </div>
              </div>
            </div>

            {/* Interactive Tab Selectors */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-amber-50 rounded-2xl border border-[#D4AF37]/40">
              {LAB_REPORTS.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setActiveLabTab(report.id)}
                  className={`flex-1 min-w-[200px] py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer ${
                    activeLabTab === report.id
                      ? "bg-gradient-to-r from-[#7A1B1B] to-[#480D0D] text-amber-100 shadow-md ring-1 ring-[#D4AF37]"
                      : "text-stone-700 hover:bg-white hover:text-[#7A1B1B]"
                  }`}
                >
                  <FileText className="w-4 h-4 text-[#D4AF37]" />
                  <span>{report.title}</span>
                </button>
              ))}
            </div>

            {/* Tab Content Display Card */}
            <div className="bg-white rounded-3xl border-2 border-[#D4AF37]/50 shadow-xl overflow-hidden p-6 sm:p-8 space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-amber-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E65100]">
                      {currentTab.hindiTitle}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                      {currentTab.badge}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#261612] mt-1">
                    {currentTab.title}
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    <strong>Testing Standard:</strong> {currentTab.testStandard} • <strong>Accredited Facility:</strong> {currentTab.nablLab}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedReportForModal(currentTab)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100/80 hover:bg-amber-200 text-[#7A1B1B] text-xs font-bold transition border border-amber-300 shadow-xs cursor-pointer whitespace-nowrap self-start sm:self-auto"
                >
                  <Eye className="w-4 h-4 text-[#E65100]" />
                  <span>Inspect Official Certificate</span>
                </button>
              </div>

              {/* Metrics Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-amber-50/80 text-stone-700 font-bold border-b border-amber-200">
                      <th className="py-3 px-4 rounded-l-xl">Test Parameter</th>
                      <th className="py-3 px-4">FSSAI / Shastric Benchmark</th>
                      <th className="py-3 px-4">VedaTirth Batch Result</th>
                      <th className="py-3 px-4 rounded-r-xl text-right">Certification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-100/70">
                    {currentTab.metrics.map((row, idx) => (
                      <tr key={idx} className="hover:bg-amber-50/40 transition">
                        <td className="py-3.5 px-4 font-semibold text-[#261612]">
                          {row.parameter}
                        </td>
                        <td className="py-3.5 px-4 text-stone-600 font-mono text-xs">
                          {row.fssaiLimit}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-emerald-900 font-mono text-xs bg-emerald-50/40">
                          {row.vedaTirthResult}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>100% PASS</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Lab Verdict Bar */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border border-emerald-200 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-700 mt-0.5 flex-shrink-0" />
                <div className="space-y-0.5 text-xs text-emerald-950">
                  <p className="font-bold">Chief Food Technologist & Vedic Quality Assessor Verdict:</p>
                  <p className="text-emerald-900/90 leading-relaxed">{currentTab.verdict}</p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ==================================================================
            4. SACRED INCLUSIONS IN EVERY OFFERING
            ================================================================== */}
        <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold border border-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>DIVINE UPCHARA • पावन अनुष्ठान सामग्री</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#261612]">
              Sacred Inclusions in Every Offering Box
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              When you welcome VedaTirth prasad, you receive not just sweets, but a complete temple sanctum blessing package designed to sanctify your family home altar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Inclusion 1: Holy Gangajal Crystal Vial */}
            <div className="bg-[#FFFDF9] rounded-3xl border border-[#D4AF37]/50 p-6 flex flex-col justify-between shadow-md hover:shadow-xl transition-all space-y-4 group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center group-hover:scale-105 transition">
                  <Droplets className="w-6 h-6 text-teal-700" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#261612]">
                  Holy Gangajal Crystal Vial
                </h3>
                <p className="font-devanagari text-xs text-[#E65100] font-semibold">
                  काशी ब्रह्मवर्त घाट का शुद्ध उत्तरवाहिनी जल
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Collected directly from Brahmavart Ghat, Kashi at Brahmamuhurta in sterilized copper urns. Naturally rich in minerals, sealed in leak-proof crystal phials with copper threaded lids.
                </p>
              </div>

              <div className="pt-3 border-t border-amber-100 text-[11px] text-teal-800 font-semibold flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-teal-600" />
                <span>Unfiltered, 100% Pure Sacred Water</span>
              </div>
            </div>

            {/* Inclusion 2: Energized Bhasma / Vibhuti */}
            <div className="bg-[#FFFDF9] rounded-3xl border border-[#D4AF37]/50 p-6 flex flex-col justify-between shadow-md hover:shadow-xl transition-all space-y-4 group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-[#7A1B1B] flex items-center justify-center group-hover:scale-105 transition">
                  <Flame className="w-6 h-6 text-[#7A1B1B]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#261612]">
                  Energized Bhasma / Vibhuti
                </h3>
                <p className="font-devanagari text-xs text-[#E65100] font-semibold">
                  दैनिक महायज्ञ व भस्म आरती से अभिमंत्रित
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Consecrated during daily Maha Rudra Homa at Kashi Vishwanath with chanting of Sri Rudram and Maha Mrityunjaya mantras. For sacred tilak on forehead for family protection.
                </p>
              </div>

              <div className="pt-3 border-t border-amber-100 text-[11px] text-[#7A1B1B] font-semibold flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#E65100]" />
                <span>Energized Shiva Bhasma Packet</span>
              </div>
            </div>

            {/* Inclusion 3: Consecrated Raksha Sutra */}
            <div className="bg-[#FFFDF9] rounded-3xl border border-[#D4AF37]/50 p-6 flex flex-col justify-between shadow-md hover:shadow-xl transition-all space-y-4 group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 text-[#E65100] flex items-center justify-center group-hover:scale-105 transition">
                  <KalashIcon className="w-6 h-6 text-[#E65100]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#261612]">
                  Sanctified Raksha Sutra (Kalava)
                </h3>
                <p className="font-devanagari text-xs text-[#E65100] font-semibold">
                  आरती में अभिमंत्रित रक्षा सूत्र • कलावा
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Seven-fold pure cotton sacred thread tied to the deity sanctum during Mangala Aarti. Blessed with Gayatri protection mantras to safeguard the health and fortune of your family.
                </p>
              </div>

              <div className="pt-3 border-t border-amber-100 text-[11px] text-[#E65100] font-semibold flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#E65100]" />
                <span>Consecrated with Gayatri Mantra</span>
              </div>
            </div>

            {/* Inclusion 4: Gotra Sankalp Certificate */}
            <div className="bg-[#FFFDF9] rounded-3xl border border-[#D4AF37]/50 p-6 flex flex-col justify-between shadow-md hover:shadow-xl transition-all space-y-4 group">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 text-[#7A1B1B] flex items-center justify-center group-hover:scale-105 transition">
                  <FileText className="w-6 h-6 text-[#7A1B1B]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#261612]">
                  Gotra Sankalp Certificate
                </h3>
                <p className="font-devanagari text-xs text-[#E65100] font-semibold">
                  शास्त्री जी द्वारा हस्ताक्षरित संकल्प पत्र
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  A dignified archival certificate bearing your family Gotra, the presiding Shastri's temple seal, and an illustrated Sthapana instruction guide for respectful altar unboxing.
                </p>
              </div>

              <div className="pt-3 border-t border-amber-100 text-[11px] text-[#7A1B1B] font-semibold flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#7A1B1B]" />
                <span>Signed Shastric Blessing Document</span>
              </div>
            </div>

          </div>

        </section>

        {/* ==================================================================
            5. VIDEO PROOF PROTOCOL & INTERACTIVE WHATSAPP SIMULATOR
            ================================================================== */}
        <section className="py-14 sm:py-20 bg-radial-[at_50%_0%] from-[#4A0E0E] via-[#350A0A] to-[#1F0505] text-white border-y-2 border-[#D4AF37]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-[#D4AF37]/60 text-amber-300 text-xs font-bold">
                <Video className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% TRANSPARENCY • प्रत्यक्ष वीडियो दर्शन प्रमाण</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                How WhatsApp Video Darshan Proof Reaches You
              </h2>
              <p className="text-sm sm:text-base text-amber-100/80 leading-relaxed">
                Elderly parents and devotees across the globe deserve absolute certainty that their offering was consecrated in their family name. Here is our exact 3-step proof protocol.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: 3-Step Protocol */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Step 1 */}
                <div className="bg-black/40 border border-[#D4AF37]/40 rounded-2xl p-5 backdrop-blur-md flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-[#D4AF37] font-black flex items-center justify-center flex-shrink-0 border border-[#D4AF37]/50">
                    1
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif font-bold text-base text-white">
                        Personalized Gotra & Family Name Chanting
                      </h3>
                      <span className="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded border border-amber-400/40 font-mono">
                        06:15 AM
                      </span>
                    </div>
                    <p className="text-xs text-amber-100/80 leading-relaxed">
                      Before commencing the aarti or puja, the presiding Shastri holds a copper sankalp patra facing the Deity, reading your exact Gotra, devotee name, and special prayer on camera.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="bg-black/40 border border-[#D4AF37]/40 rounded-2xl p-5 backdrop-blur-md flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-[#D4AF37] font-black flex items-center justify-center flex-shrink-0 border border-[#D4AF37]/50">
                    2
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif font-bold text-base text-white">
                        Live Sanctum Arpanam & Aarti Touch
                      </h3>
                      <span className="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded border border-amber-400/40 font-mono">
                        1080p HD
                      </span>
                    </div>
                    <p className="text-xs text-amber-100/80 leading-relaxed">
                      The prasad thali or puja pushpanjali is presented inside the sanctum sanctorum. High-definition video captures the priest placing your bhog before the sanctum altar with temple bells sounding.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="bg-black/40 border border-[#D4AF37]/40 rounded-2xl p-5 backdrop-blur-md flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-[#D4AF37] font-black flex items-center justify-center flex-shrink-0 border border-[#D4AF37]/50">
                    3
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif font-bold text-base text-white">
                        Automated WhatsApp Video Dispatch Within 2 Hours
                      </h3>
                      <span className="text-[10px] bg-emerald-400/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-400/40 font-mono">
                        Instant
                      </span>
                    </div>
                    <p className="text-xs text-amber-100/80 leading-relaxed">
                      You receive an official WhatsApp notification containing the unedited video recording, digital Sankalp certificate, and temple priest audio blessings directly on your phone.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-950/60 border border-[#D4AF37]/40 flex items-center justify-between text-xs text-amber-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Elderly-Friendly: Works automatically on WhatsApp without installing apps.</span>
                  </div>
                </div>

              </div>

              {/* Right Column: Interactive WhatsApp Mobile Simulator */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-sm rounded-[36px] bg-[#111B21] border-4 border-[#D4AF37]/80 shadow-2xl overflow-hidden text-white flex flex-col">
                  
                  {/* Phone Header */}
                  <div className="bg-[#202C33] px-4 py-3 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E65100] to-[#D4AF37] flex items-center justify-center text-xs font-bold text-white shadow-inner">
                        <KalashIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold text-white">VedaTirth Seva Official</p>
                          <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] font-bold">
                            ✓
                          </span>
                        </div>
                        <p className="text-[10px] text-emerald-400">Verified Mandir Sanctum Dispatch</p>
                      </div>
                    </div>
                    <PhoneCall className="w-4 h-4 text-stone-300" />
                  </div>

                  {/* Chat Area */}
                  <div className="p-3 space-y-3 bg-[#0B141A] text-xs font-sans min-h-[360px] flex flex-col justify-end">
                    
                    <div className="text-center">
                      <span className="bg-[#182229] text-[10px] text-stone-400 px-3 py-1 rounded-md border border-white/5">
                        Today • Morning Mangala Aarti
                      </span>
                    </div>

                    {/* WhatsApp Inbound Message */}
                    <div className="bg-[#202C33] p-3 rounded-2xl rounded-tl-sm max-w-[90%] space-y-2 border border-white/5 shadow-md">
                      <p className="text-[11px] text-amber-200 font-semibold flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                        <span>Pranam! Blessed Gotra Sankalp Completed</span>
                      </p>
                      <p className="text-[11px] text-stone-300 leading-relaxed">
                        Shri Kashi Vishwanath Mangala Aarti has concluded. Below is your sacred video darshan proof and Sankalp recitation:
                      </p>
                      
                      {/* Video Player Card Mockup */}
                      <div className="relative rounded-xl overflow-hidden bg-black border border-[#D4AF37]/50 shadow-inner group">
                        <img
                          src="/hero_kashi_temple.jpg"
                          alt="Mandir Aarti Video Darshan"
                          className="w-full h-36 object-cover opacity-80 group-hover:opacity-95 transition"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                        
                        <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded text-[9px] text-emerald-400 font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>02:18 • 1080p HD</span>
                        </div>

                        <button
                          onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                          className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#E65100]/90 text-white flex items-center justify-center hover:scale-110 transition shadow-lg cursor-pointer"
                        >
                          <Play className="w-5 h-5 ml-0.5 fill-white" />
                        </button>

                        <div className="absolute bottom-2 left-2 right-2 text-[10px] text-white truncate flex items-center justify-between">
                          <span className="font-semibold text-amber-200">Gotra Sankalp: Kashyap Gotra</span>
                          <span className="text-[9px] text-stone-300">Priest: Pt. Ramesh Shastri</span>
                        </div>
                      </div>

                      {/* Attached PDF Slip */}
                      <div className="p-2 bg-[#111B21] rounded-xl border border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-red-400" />
                          <div>
                            <p className="text-[10px] font-bold text-white">Sankalp_Seal_2026.pdf</p>
                            <p className="text-[9px] text-stone-400">142 KB • Digital Mandir Seal</p>
                          </div>
                        </div>
                        <Download className="w-3.5 h-3.5 text-stone-400" />
                      </div>

                      <div className="flex items-center justify-end gap-1 text-[9px] text-stone-400">
                        <span>08:12 AM</span>
                        <span className="text-teal-400">✓✓</span>
                      </div>
                    </div>

                  </div>

                  {/* Simulator Footer Note */}
                  <div className="bg-[#202C33] px-3 py-2 text-center text-[10px] text-amber-200/80 border-t border-white/5">
                    Live Video sent automatically to your registered WhatsApp
                  </div>

                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ==================================================================
            6. DEVOTEE SANCTITY PLEDGE (ROYAL VEDIC MAHA SANKALP)
            ================================================================== */}
        <section className="py-14 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#FFFDF9] via-[#FAF3E0] to-[#FFFDF9] rounded-3xl border-2 border-[#D4AF37] p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center space-y-6">
            
            {/* Corner Ornaments */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#D4AF37] pointer-events-none" />
            <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#D4AF37] pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#D4AF37] pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#D4AF37] pointer-events-none" />

            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7A1B1B] to-[#480D0D] text-amber-200 flex items-center justify-center mx-auto shadow-md ring-4 ring-[#D4AF37]/40">
              <OmIcon className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#E65100] tracking-widest uppercase">
                THE VEDATIRTH SACRED PLEDGE • महा संकल्प
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#7A1B1B]">
                100% Sanctity or Unconditional Redelivery
              </h2>
            </div>

            <p className="font-devanagari text-base sm:text-lg text-stone-800 font-semibold leading-relaxed max-w-2xl mx-auto">
              "यदि किसी भी कारणवश प्रसाद की पवित्रता, सात्विकता अथवा पैकेट की अखंडता में लेशमात्र भी संशय हो, तो हम बिना किसी प्रश्न के निःशुल्क पुनः नवीन प्रसाद प्रेषित करने अथवा संपूर्ण दक्षिणा वापसी का पावन वचन देते हैं।"
            </p>

            <p className="text-xs sm:text-sm text-stone-600 max-w-2xl mx-auto leading-relaxed italic">
              "If for any reason you or your family elders feel even 0.001% doubt regarding the sanctity, freshness, or consecrated source of your offering, we pledge an unconditional immediate sacred replacement or 100% full dakshina refund."
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-stone-700">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span className="font-bold">Trust-Backed Since Inception</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span className="font-bold">Verified Over 50,000+ Blessed Homes</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-bold">Matha Acharya Endorsed</span>
              </div>
            </div>

          </div>
        </section>

        {/* ==================================================================
            7. DEVOTEE FAQ ACCORDION (ANSWERING ELDERLY PARENTS' DOUBTS)
            ================================================================== */}
        <section className="py-14 sm:py-20 bg-amber-50/50 border-t border-[#D4AF37]/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold border border-amber-300">
                <Info className="w-3.5 h-3.5 text-[#E65100]" />
                <span>DEVOTEE CLARIFICATIONS • शंका समाधान</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#261612]">
                Frequently Asked Questions on Vedic Sanctity
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Transparent answers to clear doubts for pious families and elderly parents.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  q: "क्या यह प्रसाद वास्तव में मुख्य मंदिर के गर्भगृह से ही अर्पण होता है?",
                  enQ: "Is the prasad genuinely consecrated directly in the sanctum sanctorum?",
                  a: "हाँ, शत-प्रतिशत। VedaTirth सीधे श्री काशी विश्वनाथ धाम, अयोध्या राम जन्मभूमि और वृन्दावन बांके बिहारी मंदिर न्यास के साथ समन्वय से कार्य करता है। प्रातःकालीन मंगला आरती के समय गर्भगृह में भोग लगाने के पश्चात ही प्रसाद प्राप्त कर उसी दिन डिस्पैच किया जाता है। किसी भी बाहरी सामान्य मिष्ठान विक्रेता का उपयोग नहीं किया जाता।",
                },
                {
                  q: "क्या घी और अन्य सामग्री 100% सात्विक है? क्या लहसुन-प्याज का लेशमात्र भी अंश है?",
                  enQ: "Is the preparation 100% satvik without any trace of onion, garlic, or animal fats?",
                  a: "बिलकुल नहीं। हमारे सभी प्रसाद पूर्णतः सात्विक हैं। निर्माण केवल शुद्ध बिलोना देसी गोघृत, शुद्ध केसर, इलायची एवं ड्राई फ्रूट्स से होता है। लहसुन, प्याज, कृत्रिम रंग, जिलेटिन अथवा रासायनिक प्रिजर्वेटिव का उपयोग 100% निषिद्ध है। यह FSSAI एवं NABL लैब परीक्षणों द्वारा प्रमाणित है।",
                },
                {
                  q: "घर तक पहुँचने में कितने दिन लगते हैं और क्या प्रसाद खराब नहीं होगा?",
                  enQ: "How long does delivery take and does vacuum packaging prevent spoilage?",
                  a: "मेट्रो शहरों एवं उत्तर भारत में डिलीवरी 2 दिनों के भीतर हो जाती है (दक्षिण एवं पश्चिम भारत में 3 दिन)। हमारा फ़ूड-ग्रेड हाई-बैरियर गोल्ड फॉइल कंटेनर नाइट्रोजन फ्लश के साथ वैक्यूम सील होता है, जिससे 30 दिनों तक बिना किसी प्रिजर्वेटिव के भोग की ताजगी, महक और स्वाद जस का तस सुरक्षित रहता है।",
                },
                {
                  q: "मुझे कैसे पता चलेगा कि मेरे ही गोत्र और नाम से संकल्प हुआ है?",
                  enQ: "How do I know my family Gotra was actually chanted during the puja?",
                  a: "पूजा एवं भोग अर्पण से पूर्व, मंदिर के शास्त्री जी कैमरा के समक्ष आपका नाम, गोत्र और निवास स्थान स्पष्ट रूप से बोलकर संकल्प का पाठ करते हैं। यह वीडियो फुटेज बिना किसी संपादन के सीधे आपके व्हाट्सएप पर भेजा जाता है, साथ ही मुद्रित संकल्प पत्रक भी आपके पार्सल में संलग्न रहता है।",
                },
                {
                  q: "क्या गंगाजल असली और प्राकृतिक है?",
                  enQ: "Is the holy Gangajal genuinely sourced from Kashi?",
                  a: "हाँ। काशी में माँ गंगा जहाँ उत्तरवाहिनी होती हैं (ब्रह्मवर्त घाट), वहाँ से ब्रह्ममुहूर्त में शुद्ध तांबे के पात्रों में गंगाजल का संचयन किया जाता है। यह जल किसी भी प्रकार के रासायनिक शोधन से मुक्त, प्राकृतिक और पवित्र है, जिसे सीलबंद क्रिस्टल शीशी में भेजा जाता है।",
                },
                {
                  q: "क्या विदेश में रहने वाले बच्चे भारत में अपने माता-पिता के लिए संकल्प और प्रसाद बुक कर सकते हैं?",
                  enQ: "Can NRI devotees living abroad book for their parents in India?",
                  a: "हाँ, विदेश में रहने वाले भक्त (USA, UK, Canada, Australia आदि) अंतरराष्ट्रीय कार्ड द्वारा बुकिंग कर सकते हैं। प्रसाद उनके भारत स्थित माता-पिता के पते पर डिलीवर होगा, और वीडियो दर्शन व्हाट्सएप पर दोनों (भक्त और उनके माता-पिता) को प्राप्त होगा।",
                },
              ].map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-amber-200/80 shadow-xs overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-amber-50/50 transition"
                    >
                      <div className="space-y-1">
                        <p className="font-devanagari font-bold text-sm sm:text-base text-[#261612]">
                          {faq.q}
                        </p>
                        <p className="text-xs text-stone-500 font-medium">
                          {faq.enQ}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#E65100] flex-shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-700 leading-relaxed border-t border-amber-100 bg-amber-50/30">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* ==================================================================
            8. DIRECT CALL-TO-ACTIONS (EXPLORE PRASAD & BOOK PUJA)
            ================================================================== */}
        <section className="py-14 sm:py-20 bg-gradient-to-r from-[#7A1B1B] via-[#480D0D] to-[#260707] text-white relative overflow-hidden border-t-2 border-[#D4AF37]">
          {/* Background Aura */}
          <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/50 border border-[#D4AF37]/70 shadow-lg text-amber-300 text-xs font-bold">
              <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>आरंभ करें अपनी पावन तीर्थ यात्रा • Begin Your Sacred Connection</span>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                Welcome the Sacred Sanctum Blessings to Your Home
              </h2>
              <p className="text-sm sm:text-base text-amber-100/85 max-w-2xl mx-auto leading-relaxed">
                Choose authentic consecrated prasad from Kashi, Ayodhya, and Vrindavan, or book an auspicious Vedic puja in your family's Gotra.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
              <Link
                href="/#prasad-store"
                className="w-full sm:w-auto flex-1 btn-gold-luxury text-white font-extrabold px-6 py-3.5 rounded-xl shadow-xl hover:scale-105 transition-all text-sm flex items-center justify-center gap-2 ring-2 ring-[#D4AF37]/60 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Explore Sacred Prasad</span>
                <ArrowRight className="w-4 h-4 text-amber-200" />
              </Link>

              <button
                onClick={() => openPujaBooking()}
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-amber-200 font-bold px-6 py-3.5 rounded-xl border border-[#D4AF37]/70 backdrop-blur-md transition-all text-sm shadow-lg cursor-pointer"
              >
                <Flame className="w-4 h-4 text-[#FF6F00]" />
                <span>Book Live Vedic Puja</span>
              </button>
            </div>

            {/* Devotee Assistance Strip */}
            <div className="pt-4 border-t border-[#D4AF37]/30 flex flex-wrap items-center justify-center gap-6 text-xs text-amber-200/80">
              <span className="flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Devotee Helpline: <strong>1800-833-2847</strong> (Toll Free, 6 AM - 10 PM)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Pan-India Doorstep Dispatch Guaranteed</span>
              </span>
            </div>

          </div>
        </section>

      </main>

      {/* 9. Vedic Footer */}
      <VedicFooter />

      {/* ==================================================================
          INTERACTIVE CERTIFICATE MODAL LIGHTBOX
          ================================================================== */}
      {selectedReportForModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] rounded-3xl border-2 border-[#D4AF37] max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedReportForModal(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center font-bold text-sm transition cursor-pointer"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-4 pb-4 border-b border-amber-200">
              <div className="w-12 h-12 rounded-2xl bg-[#7A1B1B] text-amber-200 flex items-center justify-center flex-shrink-0 shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#E65100]">
                  Official NABL Laboratory Certificate Summary
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#261612]">
                  {selectedReportForModal.title}
                </h3>
                <p className="text-xs text-stone-500">
                  {selectedReportForModal.nablLab}
                </p>
              </div>
            </div>

            {/* Certificate Details Body */}
            <div className="space-y-4 text-xs">
              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-stone-800">Protocol Code: <strong>VT-NABL-2026/09</strong></p>
                  <p className="text-[11px] text-stone-500">Governing Standard: {selectedReportForModal.testStandard}</p>
                </div>
                <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full border border-emerald-300">
                  VERIFIED AUTHENTIC
                </span>
              </div>

              <div className="border border-stone-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                    <tr>
                      <th className="p-2.5">Parameter</th>
                      <th className="p-2.5">Benchmark</th>
                      <th className="p-2.5">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {selectedReportForModal.metrics.map((m, i) => (
                      <tr key={i} className="hover:bg-amber-50/50">
                        <td className="p-2.5 font-medium text-stone-800">{m.parameter}</td>
                        <td className="p-2.5 text-stone-500 font-mono text-[11px]">{m.fssaiLimit}</td>
                        <td className="p-2.5 text-emerald-800 font-bold font-mono text-[11px]">{m.vedaTirthResult}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950 text-xs">
                <strong>Certification Statement:</strong> {selectedReportForModal.verdict}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedReportForModal(null)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7A1B1B] to-[#480D0D] text-white text-xs font-bold hover:bg-[#621414] transition cursor-pointer shadow-md"
              >
                Close Certificate View
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Global Modals for Seamless Context Flow */}
      <CartDrawer />
      <ProductDetailModal />
      <CheckoutModal />
      <TrackOrderModal />
      <PujaBookingModal />
    </div>
  );
}
