"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import CartDrawer from "@/components/CartDrawer";
import {
  PujaOffering,
  PujaOfferingPackage,
  PUJA_CATEGORIES,
  ALL_PUJAS,
  getCategoryBySlug,
  getPujaById,
  getPackagePrice,
  getPujaStartingDakshina,
  getPujaRitualType,
} from "@/data/pujaData";
import { getChadhavaByDestination } from "@/data/chadhavaData";
import {
  CheckCircle2,
  Clock,
  Flame,
  MapPin,
  ShieldCheck,
  Award,
  Sparkles,
  PhoneCall,
  Video,
  Package,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Check,
  Users,
  User,
  Crown,
  Leaf,
  Calendar,
  Share2,
  MessageSquare,
  Shield,
  Heart,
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
  MandirIcon,
  ShankhIcon,
} from "@/components/icons/VedicIcons";
import { toast } from "sonner";

interface PujaOfferingDetailPageProps {
  offering?: PujaOffering;
  id?: string;
  slug?: string;
}

const DESTINATION_META: Record<
  string,
  { name: string; hindiName: string; river: string; icon: React.ReactNode }
> = {
  kashi: {
    name: "Kashi (Varanasi)",
    hindiName: "श्री काशी विश्वनाथ धाम",
    river: "Maa Ganga",
    icon: <TrishulIcon className="w-4 h-4 text-[#C62828]" />,
  },
  ayodhya: {
    name: "Ayodhya Dham",
    hindiName: "श्री अयोध्या धाम",
    river: "Maa Sarayu",
    icon: <BowArrowIcon className="w-4 h-4 text-[#C62828]" />,
  },
  vrindavan: {
    name: "Vrindavan Dham",
    hindiName: "श्री वृन्दावन धाम",
    river: "Maa Yamuna",
    icon: <PeacockFeatherIcon className="w-4 h-4 text-[#C62828]" />,
  },
  haridwar: {
    name: "Haridwar Devbhumi",
    hindiName: "श्री हरिद्वार धाम",
    river: "Maa Ganga (Brahma Kund)",
    icon: <KalashIcon className="w-4 h-4 text-[#C62828]" />,
  },
};

export default function PujaOfferingDetailPage(props: PujaOfferingDetailPageProps) {
  // Resolve offering data
  const offering =
    props.offering ||
    (props.slug ? getPujaById(props.slug) : undefined) ||
    (props.id ? getPujaById(props.id) : undefined);

  if (!offering) {
    return (
      <main className="min-h-screen bg-[#FFFFFF] text-[#111111]">
        <Navbar />
        <section className="max-w-2xl mx-auto px-4 py-12 text-center space-y-4">
          <h1 className="font-sans text-2xl font-bold text-stone-900">
            Puja Offering Not Found
          </h1>
          <p className="text-[13px] sm:text-sm text-stone-600">
            The requested sacred Vedic puja could not be found or has been rescheduled.
          </p>
          <div className="pt-2">
            <Link
              href="/all-pujas"
              className="inline-flex items-center gap-1.5 bg-[#E65100] hover:bg-[#BF360C] text-white text-white font-bold text-[13px] px-4 py-2.5 rounded-xl shadow whitespace-nowrap"
            >
              <span>Explore All Puja Sevas</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
        <VedicFooter />
        <MobileStickyBar />
      </main>
    );
  }

  const category = getCategoryBySlug(offering.categorySlug);
  const destination = DESTINATION_META[offering.destination] || DESTINATION_META.kashi;

  // Selected package tier
  const defaultPackage =
    offering.packages?.find((p) => p.recommended) ||
    offering.packages?.[0] || {
      id: "individual",
      name: "Single Devotee Seva",
      price: offering.startingPrice || offering.onlinePrice,
      description: "Individual Sankalp with doorstep prasad and video proof.",
      features: ["1 Devotee Gotra Sankalp", "Consecrated Prasad", "WhatsApp Video Recording"],
    };

  const [selectedPackageId, setSelectedPackageId] = useState<string>(defaultPackage.id);
  const selectedPackage =
    offering.packages?.find((p) => p.id === selectedPackageId) || defaultPackage;

  // Selected Mode: Online Sankalp vs In-Person Darshan
  const [selectedMode, setSelectedMode] = useState<"online" | "in-person">("online");

  // Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [samagriOpen, setSamagriOpen] = useState<boolean>(false);
  const [prasadOpen, setPrasadOpen] = useState<boolean>(false);

  const ritualType = getPujaRitualType(offering);
  const expandedFaqs = [
    ...(offering.faqs || []),
    {
      q: "When will I receive the Puja video on WhatsApp?",
      a: "[Editable Placeholder: Specify exact WhatsApp video delivery timeline after Sankalp completion.]",
    },
    {
      q: "How long does Prasad delivery take?",
      a: "[Editable Placeholder: Specify dispatch & delivery timeline for consecrated Prasad.]",
    },
    {
      q: "What is the cancellation or rescheduling policy?",
      a: "[Editable Placeholder: Specify cancellation window and rescheduling rules before Muhurat.]",
    },
    {
      q: "What if I do not know my family Gotra?",
      a: "[Editable Placeholder: Guidance on selecting Kashyap Gotra when ancestral Gotra is unknown.]",
    },
    {
      q: "Can NRI devotees book this Puja from outside India?",
      a: "[Editable Placeholder: Specify NRI booking support, WhatsApp video delivery, and international/India Prasad options.]",
    },
  ];

  // Relevant Chadhava offerings for this temple
  const templeChadhava = getChadhavaByDestination(offering.destination);
  const [selectedChadhavaIds, setSelectedChadhavaIds] = useState<string[]>([]);

  const toggleChadhava = (chadhavaId: string) => {
    setSelectedChadhavaIds((prev) =>
      prev.includes(chadhavaId)
        ? prev.filter((item) => item !== chadhavaId)
        : [...prev, chadhavaId]
    );
  };

  const chadhavaTotal = selectedChadhavaIds.reduce((sum, chId) => {
    const found = templeChadhava.find((c) => c.id === chId);
    return sum + (found ? found.price : 0);
  }, 0);

  // Dynamic price calculation (single pricing source)
  const currentPrice = getPackagePrice(selectedPackage, selectedMode) + chadhavaTotal;

  // Related offerings in same category or dham
  const relatedOfferings = ALL_PUJAS.filter(
    (p) => p.id !== offering.id && (p.categorySlug === offering.categorySlug || p.destination === offering.destination)
  ).slice(0, 3);

  const handleShare = async () => {
    if (typeof window !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: offering.title,
          text: `Book authentic ${offering.title} at ${offering.temple} through VedaTirth.`,
          url: window.location.href,
        });
      } catch {
        // Devotee dismissed share sheet
      }
    } else if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      toast.success("Puja link copied to clipboard");
    }
  };

  const chadhavaQuery =
    selectedChadhavaIds.length > 0
      ? `&chadhava=${encodeURIComponent(selectedChadhavaIds.join(","))}`
      : "";
  const bookingHref = `/puja-booking?puja=${offering.id}&mode=${selectedMode}&package=${selectedPackage.id}${chadhavaQuery}`;

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-stone-900 flex flex-col font-sans">
      <Navbar />

      {/* 1. Sacred Breadcrumb Navigation Bar */}
      <div className="bg-[#FAF5EB] border-b border-amber-200/60 py-2 sm:py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 text-[13px] text-stone-600">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-0.5">
            <Link
              href="/"
              className="hover:text-[#E65100] transition flex items-center gap-1 shrink-0"
            >
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <Link
              href="/all-pujas"
              className="hover:text-[#E65100] transition shrink-0"
            >
              <span>Online Puja Seva</span>
            </Link>
            {category && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <Link
                  href={`/pujas/category/${category.slug}`}
                  className="hover:text-[#E65100] transition shrink-0 max-w-[140px] sm:max-w-none truncate"
                >
                  <span>{category.title}</span>
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="font-semibold text-stone-900 truncate max-w-[180px] sm:max-w-xs">
              {offering.title}
            </span>
          </nav>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share this sacred puja seva"
            className="hidden sm:inline-flex items-center gap-1.5 text-stone-600 hover:text-[#E65100] transition text-[13px] shrink-0 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="whitespace-nowrap">Share Seva</span>
          </button>
        </div>
      </div>

      {/* 2. Main 12-Column Responsive Offering Detail Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 md:py-8 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* ================================================================
              LEFT COLUMN (lg:col-span-7): Sanctum Details, Vidhi & Significance
              ================================================================ */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* A. Hero Sanctum Header Block */}
            <div className="space-y-3">
              {/* Badges Strip */}
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="inline-flex items-center gap-1 font-bold text-[#E65100] bg-orange-50 px-2.5 py-1 rounded-md border border-orange-200">
                  <MandirIcon className="w-3.5 h-3.5 text-[#E65100]" />
                  <span className="truncate">{offering.temple}</span>
                </span>
                <Link
                  href={`/tirthas/${offering.destination}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#C62828] bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200/80 hover:border-[#D9A441] transition"
                >
                  {destination.icon}
                  <span>{destination.name}</span>
                </Link>
                <span className="inline-flex items-center gap-1 font-medium text-stone-700 bg-stone-100 px-2.5 py-1 rounded-md border border-stone-200">
                  <Clock className="w-3 h-3 text-stone-500" />
                  <span>{offering.duration}</span>
                </span>
                {category && (
                  <Link
                    href={`/pujas/category/${category.slug}`}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-amber-800 bg-amber-100/70 hover:bg-amber-100 px-2 py-0.5 rounded border border-amber-300 transition"
                  >
                    <span>{category.hindiTitle}</span>
                  </Link>
                )}
              </div>

              {/* Main Puja Title */}
              <div>
                <h1 className="font-sans text-2xl sm:text-3xl lg:text-3.5xl font-bold text-stone-950 leading-tight">
                  {offering.title}
                </h1>
                <p className="font-devanagari text-base sm:text-lg font-bold text-[#C62828] mt-1">
                  {offering.hindiTitle}
                </p>
              </div>

              {/* B. Sacred Devanagari Sanskrit Mantra Invocation Box */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-[#FAF5EB] via-orange-50/60 to-amber-50 border border-[#D9A441]/60 shadow-2xs space-y-1.5">
                <div className="flex items-center justify-between text-[13px] text-amber-800 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <OmIcon className="w-4 h-4 text-[#E65100]" />
                    <span>Sacred Devanagari Invocation • देव स्तुति</span>
                  </span>
                  <span className="text-[13px] text-[#C62828] font-semibold">
                    {offering.deityHindiName || offering.deity}
                  </span>
                </div>
                <p className="font-devanagari text-base sm:text-lg text-amber-950 font-bold tracking-wide leading-relaxed">
                  {offering.deityMantra}
                </p>
                <p className="text-[13px] sm:text-[13px] text-stone-600">
                  Recited with authentic Vedic Svara by initiated purohits during Gotra Sankalp.
                </p>
              </div>

              {/* C. Sacred Temple Heritage & Significance Description */}
              <div className="space-y-2 pt-1">
                <h2 className="font-sans text-base font-bold text-stone-900 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#E65100]" />
                  <span>Sacred Temple Heritage & Ritual Significance</span>
                </h2>
                <p className="text-[13px] sm:text-sm text-stone-700 leading-relaxed">
                  {offering.description}
                </p>
              </div>

              {/* Quick Facts Strip (4-cell Compact Grid) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 text-[13px] text-stone-800">
                <div className="p-2.5 bg-[#FAF5EB] rounded-lg border border-amber-200/50">
                  <span className="text-[13px] text-stone-500 uppercase font-semibold block">
                    Duration
                  </span>
                  <span className="font-bold text-stone-900 mt-0.5 block truncate">
                    {offering.duration}
                  </span>
                </div>
                <div className="p-2.5 bg-[#FAF5EB] rounded-lg border border-amber-200/50">
                  <span className="text-[13px] text-stone-500 uppercase font-semibold block">
                    Sankalp
                  </span>
                  <span className="font-bold text-stone-900 mt-0.5 block truncate">
                    Family Gotra
                  </span>
                </div>
                <div className="p-2.5 bg-[#FAF5EB] rounded-lg border border-amber-200/50">
                  <span className="text-[13px] text-stone-500 uppercase font-semibold block">
                    Video Proof
                  </span>
                  <span className="font-bold text-emerald-800 mt-0.5 block truncate">
                    1080p WhatsApp
                  </span>
                </div>
                <div className="p-2.5 bg-[#FAF5EB] rounded-lg border border-amber-200/50">
                  <span className="text-[13px] text-stone-500 uppercase font-semibold block">
                    Prasad Box
                  </span>
                  <span className="font-bold text-stone-900 mt-0.5 block truncate">
                    Shipped Home
                  </span>
                </div>
              </div>
            </div>

            {/* D. Shastri Credentials & Vedic Archaka Authority */}
            <div className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-[#FAF5EB] border border-[#D9A441]/60 text-[13px] sm:text-sm text-stone-800 shadow-2xs">
              <Award className="w-5 h-5 text-[#E65100] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-stone-950">Vedic Archaka Authority</p>
                  <span className="text-[13px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded border border-emerald-300">
                    Verified
                  </span>
                </div>
                <p className="text-stone-700 text-[13px] leading-relaxed">
                  {offering.shastriAuthority}. Conducted strictly according to Shastric Agamas with pure Desi Cow Ghee, unbroken Akshat grains, and sacred samagri. Every mantra is chanted in authentic Vedic intonation (Svara).
                </p>
              </div>
            </div>

            {/* E. 4-Step Vidhi / Ritual Progression Timeline */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <h2 className="font-sans text-lg font-bold text-stone-900 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#E65100]" />
                  <span>Puja Vidhi & Ritual Sequence • पूजा विधि</span>
                </h2>
                <span className="text-[13px] text-amber-800 font-semibold">4 Sacred Steps</span>
              </div>

              <div className="space-y-2.5">
                {offering.rituals?.map((ritual, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white rounded-xl border border-stone-200/90 shadow-2xs flex items-start gap-3 text-[13px] sm:text-sm"
                  >
                    <div className="w-7 h-7 rounded-[8px] bg-amber-100 border border-amber-300 text-[#C62828] font-bold text-[13px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold text-stone-900">{ritual.title}</p>
                      <p className="text-stone-600 leading-relaxed text-[13px] sm:text-sm">
                        {ritual.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* F. Consecrated Puja Samagri List (Collapsible Accordion) */}
            {offering.samagri && offering.samagri.length > 0 && (
              <div className="bg-white rounded-xl border border-stone-200/90 shadow-2xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSamagriOpen(!samagriOpen)}
                  aria-expanded={samagriOpen}
                  className="w-full p-4 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-amber-50/40 transition"
                >
                  <h2 className="font-sans text-base sm:text-lg font-bold text-stone-900 flex items-center gap-2">
                    <Leaf className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Puja Samagri<span className="hidden sm:inline"> • पवित्र पूजन सामग्री</span>
                    </span>
                  </h2>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-500 transition-transform ${
                      samagriOpen ? "rotate-180 text-[#E65100]" : ""
                    }`}
                  />
                </button>

                {samagriOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-stone-100">
                    <p className="text-[13px] text-stone-500 mb-3">
                      Ingredients procured and purified for the ritual:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] sm:text-sm">
                      {offering.samagri.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-1.5 rounded-lg bg-amber-50/50">
                          <Check className="w-3.5 h-3.5 text-[#E65100] shrink-0" />
                          <span className="text-stone-800 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* G. Divine Spiritual & Material Benefits */}
            {offering.benefits && offering.benefits.length > 0 && (
              <div className="space-y-3 pt-1">
                <h2 className="font-sans text-lg font-bold text-stone-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D9A441]" />
                  <span>Divine Benefits & Spiritual Fruits • पूजा फल एवं कृपा</span>
                </h2>

                <div className="bg-white rounded-xl border border-stone-200/90 shadow-2xs p-4 space-y-2.5 text-[13px] sm:text-sm">
                  {offering.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-stone-800 leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* H. Relevant Temple Chadhava Offerings */}
            {templeChadhava.length > 0 && (
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <h2 className="font-sans text-lg font-bold text-stone-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#E65100]" />
                    <span>Temple Chadhava Offerings • चढ़ावा सेवा</span>
                  </h2>
                  <span className="text-[13px] text-stone-500">
                    Optional add-ons for {destination.name}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {templeChadhava.map((item) => {
                    const isChecked = selectedChadhavaIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleChadhava(item.id)}
                        className={`text-left p-3 rounded-xl border transition flex items-start gap-3 ${
                          isChecked
                            ? "bg-amber-50/80 border-[#E65100] ring-1 ring-[#E65100]/30"
                            : "bg-white border-stone-200 hover:border-amber-300"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-lg object-cover shrink-0 border border-stone-200"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[13px] font-bold text-stone-900 leading-snug">
                              {item.name}
                            </p>
                            <span className="text-[13px] font-bold text-[#E65100] shrink-0">
                              +₹{item.price}
                            </span>
                          </div>
                          <p className="text-[13px] text-stone-500 mt-0.5 line-clamp-2">
                            {item.description}
                          </p>
                          <span
                            className={`inline-block mt-1.5 text-[13px] font-semibold px-2 py-0.5 rounded ${
                              isChecked
                                ? "bg-[#E65100] text-white"
                                : "bg-stone-100 text-stone-700"
                            }`}
                          >
                            {isChecked ? "Selected for Booking" : "Add Chadhava"}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* I. Available Schedule & Next Available Date */}
            <div className="space-y-3 pt-1">
              <h2 className="font-sans text-base sm:text-lg font-bold text-stone-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#E65100]" />
                <span>
                  Schedule &amp; Muhurat<span className="hidden sm:inline"> • पूजा समय</span>
                </span>
              </h2>
              <div className="p-3.5 bg-[#FAF5EB] rounded-xl border border-[#D9A441]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]">
                <div>
                  <span className="font-bold text-[#C62828] uppercase tracking-wider text-[13px] block">
                    {ritualType === "festival" ? "Fixed Festival Tithi" : "Next Available Date"}
                  </span>
                  <span className="font-bold text-stone-900 text-sm">
                    {ritualType === "festival"
                      ? offering.fixedFestivalDate || "Fixed Panchang Date (Confirm with Pandit)"
                      : offering.nextAvailableDate || "Select preferred date in booking"}
                  </span>
                </div>
                <span className="text-[13px] text-stone-600">
                  {ritualType === "festival"
                    ? "Festival puja runs on fixed tithi only"
                    : "Morning, Madhyahna & Sandhya slots"}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[13px]">
                <div className="p-3 bg-white rounded-xl border border-stone-200">
                  <p className="font-bold text-stone-900">Morning Mangala</p>
                  <p className="text-stone-500 mt-0.5">06:00 AM – 08:30 AM IST</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-stone-200">
                  <p className="font-bold text-stone-900">Madhyahna Bhog</p>
                  <p className="text-stone-500 mt-0.5">11:30 AM – 01:00 PM IST</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-stone-200">
                  <p className="font-bold text-stone-900">Sandhya Aarti</p>
                  <p className="text-stone-500 mt-0.5">06:30 PM – 08:30 PM IST</p>
                </div>
              </div>
            </div>

            {/* J. Prasad Information (Collapsible Accordion) */}
            <div className="bg-white rounded-xl border border-stone-200/90 shadow-2xs overflow-hidden">
              <button
                type="button"
                onClick={() => setPrasadOpen(!prasadOpen)}
                aria-expanded={prasadOpen}
                className="w-full p-4 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-amber-50/40 transition"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <Package className="w-4 h-4 text-[#E65100] shrink-0" />
                  <h2 className="font-sans text-base sm:text-lg font-bold text-stone-900">
                    Prasad Info<span className="hidden sm:inline"> • मन्दिर महाप्रसाद</span>
                  </h2>
                  <span className="text-[13px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {offering.includesPrasad ? "Included" : "Digital Sankalp"}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-stone-500 transition-transform ${
                    prasadOpen ? "rotate-180 text-[#E65100]" : ""
                  }`}
                />
              </button>

              {prasadOpen && (
                <div className="px-4 pb-4 pt-2 border-t border-stone-100 space-y-3">
                  {offering.includesPrasad ? (
                    <>
                      {offering.prasadSummary && (
                        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200/70 text-[13px] text-stone-800 font-medium">
                          <span className="font-bold text-[#C62828]">Summary: </span>
                          <span>{offering.prasadSummary}</span>
                        </div>
                      )}

                      <div className="space-y-2 text-[13px] sm:text-sm">
                        {offering.prasadItems?.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="text-stone-800 font-medium">{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[13px] text-stone-500">
                        {offering.verifiedFlags?.fssaiVerified ? (
                          <span className="flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span>FSSAI Certified Satvik Kitchen</span>
                          </span>
                        ) : (
                          <span>Prepared in temple kitchen</span>
                        )}
                        <span>Delivery details collected in booking step</span>
                      </div>
                    </>
                  ) : (
                    <p className="text-[13px] sm:text-sm text-stone-600">
                      This ritual is performed as a temple Sankalp and video seva. Physical Prasad box delivery is not included, so no shipping address is required during booking.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* I. Devotee FAQ Accordion */}
            {expandedFaqs.length > 0 && (
              <div className="space-y-3 pt-1">
                <h2 className="font-sans text-base sm:text-lg font-bold text-stone-900 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#E65100]" />
                  <span>
                    Devotee FAQs<span className="hidden sm:inline"> • शंका समाधान</span>
                  </span>
                </h2>

                <div className="space-y-2">
                  {expandedFaqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={idx}
                        className="bg-white rounded-lg border border-stone-200/90 overflow-hidden text-[13px] sm:text-sm"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full text-left p-3.5 font-semibold text-stone-800 flex justify-between items-center gap-2 cursor-pointer hover:bg-amber-50/50 transition"
                        >
                          <span className="font-sans">{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-stone-400 transition-transform ${
                              isOpen ? "rotate-180 text-[#E65100]" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-3.5 pb-3.5 text-stone-600 leading-relaxed border-t border-stone-100 pt-2 text-[13px] sm:text-sm bg-stone-50/40">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* ================================================================
              RIGHT COLUMN (lg:col-span-5): Sticky Booking Card & Tier Selector
              ================================================================ */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
            <div className="bg-white rounded-2xl border-2 border-[#D9A441]/70 shadow-lg overflow-hidden">
              {/* Card Header Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                <img
                  src={offering.image}
                  alt={offering.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="text-[13px] font-bold uppercase tracking-wider text-amber-200 bg-black/60  px-2.5 py-1 rounded border border-amber-400/40 inline-flex items-center gap-1">
                    <MandirIcon className="w-3 h-3 text-[#D9A441]" />
                    <span>Authentic Temple Seva</span>
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="font-sans font-bold text-sm sm:text-base text-white">
                    {offering.temple}
                  </p>
                  <p className="text-[13px] text-amber-200/90 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#E65100]" />
                    <span>{destination.name}</span>
                    <span className="text-amber-400/50">•</span>
                    <span>{destination.river}</span>
                  </p>
                </div>
              </div>

              {/* Booking Body */}
              <div className="p-4 sm:p-5 space-y-4">
                {/* 1. Mode Selector: Online Sankalp vs In-Person */}
                <div className="space-y-1.5">
                  <label className="text-[13px] text-stone-500 font-bold uppercase tracking-wider block">
                    Choose Seva Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2 bg-stone-100 p-1 rounded-xl text-[13px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setSelectedMode("online")}
                      className={`py-2 px-2.5 rounded-lg text-center transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                        selectedMode === "online"
                          ? "bg-white text-[#E65100] shadow-xs font-bold"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Online Sankalp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedMode("in-person")}
                      className={`py-2 px-2.5 rounded-lg text-center transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                        selectedMode === "in-person"
                          ? "bg-white text-[#E65100] shadow-xs font-bold"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>In-Person Darshan</span>
                    </button>
                  </div>
                </div>

                {/* 2. Package Tier Selector */}
                {offering.packages && offering.packages.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-[13px] text-stone-500 font-bold uppercase tracking-wider block">
                      Select Package Tier
                    </label>
                    <div className="space-y-2">
                      {offering.packages.map((pkg) => {
                        const isSelected = selectedPackageId === pkg.id;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setSelectedPackageId(pkg.id)}
                            className={`w-full text-left p-3 rounded-xl border transition cursor-pointer relative ${
                              isSelected
                                ? "bg-amber-50/80 border-[#E65100] ring-1 ring-[#E65100]/30 shadow-xs"
                                : "bg-white border-stone-200 hover:border-amber-300"
                            }`}
                          >
                            <div className="text-left flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-[13px] sm:text-sm text-stone-900">
                                    {pkg.name}
                                  </span>
                                  {pkg.recommended && (
                                    <span className="text-[13px] font-bold text-white bg-[#E65100] px-1.5 py-0.2 rounded-[8px] uppercase tracking-wider">
                                      Popular
                                    </span>
                                  )}
                                </div>
                                <p className="text-[13px] text-stone-600 mt-0.5">
                                  {pkg.description}
                                </p>
                                {isSelected && pkg.features && pkg.features.length > 0 && (
                                  <ul className="mt-2 space-y-1 border-t border-amber-200/60 pt-2">
                                    {pkg.features.map((feat, fIdx) => (
                                      <li key={fIdx} className="flex items-center gap-1.5 text-[13px] text-stone-700">
                                        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                                        <span>{feat}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                              <div className="text-right shrink-0">
                                <span className="font-black text-sm sm:text-base text-[#E65100]">
                                  ₹{getPackagePrice(pkg, selectedMode).toLocaleString("en-IN")}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3. Pricing Display */}
                <div className="flex items-baseline justify-between border-t border-b border-stone-100 py-3">
                  <div>
                    <span className="text-[13px] text-stone-500 font-semibold uppercase tracking-wider block">
                      Dakshina
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-[#E65100]">
                      ₹{currentPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <span className="text-[13px] text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-[8px] border border-emerald-200">
                    All Inclusive
                  </span>
                </div>

                {/* 4. Inclusions Checklist */}
                <div className="space-y-2 text-[13px] text-stone-600">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Personalized Gotra & Family Sankalp recitation</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>1080p Sankalp video proof shared on WhatsApp</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Consecrated Prasad box delivered to doorstep</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Includes complete Puja Samagri & Purohit Dakshina</span>
                  </p>
                </div>

                {/* 5. Single-Line CTA Button (Zero Modals / Direct Full-Page Routing) */}
                <Link
                  href={bookingHref}
                  className="w-full bg-[#E65100] hover:bg-[#BF360C] text-white text-white font-extrabold text-sm sm:text-base py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] transition cursor-pointer text-center whitespace-nowrap"
                >
                  <Flame className="w-4 h-4 text-amber-200" />
                  <span>
                    {selectedMode === "online" ? "Book Sankalp Seva" : "Book In-Person Darshan"}
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-200" />
                </Link>

                {/* 6. Priest Helpline & Trust Badges */}
                <div className="pt-2 space-y-2 text-center">
                  <p className="text-[13px] text-stone-600 flex items-center justify-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-[#E65100]" />
                    <span>Need priest assistance? Call </span>
                    <a
                      href="tel:18008332847"
                      className="font-bold text-stone-900 hover:text-[#E65100] transition"
                    >
                      1800-VEDA-TIRTH
                    </a>
                  </p>
                  <div className="flex items-center justify-center gap-3 text-[13px] text-stone-500 pt-1">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      <span>Vedic Purohits</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Shield className="w-3 h-3 text-[#D9A441]" />
                      <span>Satvik Vidhi</span>
                    </span>
                    {offering.verifiedFlags?.secureUpi && (
                      <>
                        <span>•</span>
                        <span>Secure UPI</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Related Offerings in Same Sacred Dham / Category */}
        {relatedOfferings.length > 0 && (
          <section className="mt-10 sm:mt-12 pt-8 border-t border-amber-200/60">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div>
                <p className="text-[13px] font-bold text-[#E65100] uppercase tracking-wider">
                  Devotees Also Participated In
                </p>
                <h2 className="font-sans text-xl sm:text-2xl font-bold text-stone-900 mt-0.5">
                  Related Sacred Puja Sevas
                </h2>
              </div>
              <Link
                href="/all-pujas"
                className="text-[13px] font-bold text-[#E65100] hover:text-[#C62828] transition flex items-center gap-1 whitespace-nowrap"
              >
                <span>View All 21 Sevas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {relatedOfferings.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-[#D9A441] transition shadow-2xs hover:shadow-md flex flex-col justify-between group"
                >
                  <Link
                    href={`/pujas/${rel.id}`}
                    className="block relative h-36 overflow-hidden bg-stone-100"
                  >
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute top-2 left-2">
                      <span className="text-[13px] font-bold bg-[#D9A441] text-[#111111] px-2 py-0.5 rounded-[8px] shadow-2xs">
                        {rel.tag || "Authentic Seva"}
                      </span>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 text-white text-[13px] font-semibold truncate">
                      {rel.temple}
                    </div>
                  </Link>

                  <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
                    <div className="space-y-1">
                      <Link href={`/pujas/${rel.id}`}>
                        <h3 className="font-sans text-sm font-bold text-stone-900 group-hover:text-[#E65100] transition line-clamp-1">
                          {rel.title}
                        </h3>
                      </Link>
                      <p className="text-[13px] text-stone-600 line-clamp-2">
                        {rel.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-amber-100 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[13px] text-stone-500 block uppercase font-medium">Dakshina</span>
                        <span className="text-base font-black text-[#E65100]">
                          ₹{getPujaStartingDakshina(rel).toLocaleString("en-IN")}
                        </span>
                      </div>

                      <Link
                        href={`/pujas/${rel.id}`}
                        className="bg-[#E65100] hover:bg-[#BF360C] text-white text-white text-[13px] font-bold px-3 py-1.5 rounded-lg shadow-2xs hover:shadow transition whitespace-nowrap"
                      >
                        View Seva
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* 4. Mobile Quick-Booking Floating Bar (Bottom-0, no overlapping bottom nav) */}
      <div className="block md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#1E0808]/95  border-t border-amber-500/40 p-3 px-4 shadow-2xl">
        <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
          <div>
            <span className="text-[13px] text-amber-200/80 uppercase font-semibold block">
              Dakshina
            </span>
            <span className="text-lg font-black text-amber-300">
              ₹{currentPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <Link
            href={bookingHref}
            className="bg-[#E65100] hover:bg-[#BF360C] text-white text-white text-[13px] font-extrabold py-2.5 px-4 rounded-xl shadow flex items-center gap-1.5 whitespace-nowrap min-h-[44px]"
          >
            <Flame className="w-3.5 h-3.5 text-amber-200" />
            <span>Book Sankalp Seva</span>
          </Link>
        </div>
      </div>

      {/* Cart Drawer for Sacred Thali */}
      <CartDrawer />

      {/* Vedic Footer with mobile clearance */}
      <div className="pb-16 md:pb-0">
        <VedicFooter />
      </div>
    </div>
  );
}
