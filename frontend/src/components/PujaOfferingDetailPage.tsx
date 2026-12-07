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
          <h1 className="font-sans text-2xl font-bold text-[#111111]">
            Puja Offering Not Found
          </h1>
          <p className="text-[14px] sm:text-sm text-[#555555]">
            The requested sacred Vedic puja could not be found or has been rescheduled.
          </p>
          <div className="pt-2">
            <Link
              href="/all-pujas"
              className="inline-flex items-center gap-1.5 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[14px] px-4 py-2.5 rounded-[10px] whitespace-nowrap"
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
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] flex flex-col font-sans">
      <Navbar />

      {/* 1. Sacred Breadcrumb Navigation Bar */}
      <div className="bg-[#FFF8DB] border-b border-[#EAEAEA] py-2 sm:py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 text-[14px] text-[#555555]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-0.5">
            <Link
              href="/"
              className="hover:text-[#C62828] transition flex items-center gap-1 shrink-0"
            >
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#555555] shrink-0" />
            <Link
              href="/all-pujas"
              className="hover:text-[#C62828] transition shrink-0"
            >
              <span>Online Puja Seva</span>
            </Link>
            {category && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[#555555] shrink-0" />
                <Link
                  href={`/pujas/category/${category.slug}`}
                  className="hover:text-[#C62828] transition shrink-0 max-w-[140px] sm:max-w-none truncate"
                >
                  <span>{category.title}</span>
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-[#555555] shrink-0" />
            <span className="font-semibold text-[#111111] truncate max-w-[180px] sm:max-w-xs">
              {offering.title}
            </span>
          </nav>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share this sacred puja seva"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#555555] hover:text-[#C62828] transition text-[14px] shrink-0 cursor-pointer"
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
              <div className="flex flex-wrap items-center gap-2 text-[14px]">
                <span className="inline-flex items-center gap-1 font-bold text-[#C62828] bg-[#FFF8DB] px-2.5 py-1 rounded-md border border-[#E5E5E5]">
                  <MandirIcon className="w-3.5 h-3.5 text-[#C62828]" />
                  <span className="truncate">{offering.temple}</span>
                </span>
                <Link
                  href={`/tirthas/${offering.destination}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#C62828] bg-[#FFF8DB] px-2.5 py-1 rounded-md border border-[#EAEAEA] hover:border-[#D9A441] transition"
                >
                  {destination.icon}
                  <span>{destination.name}</span>
                </Link>
                <span className="inline-flex items-center gap-1 font-medium text-[#555555] bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#EAEAEA]">
                  <Clock className="w-3 h-3 text-[#555555]" />
                  <span>{offering.duration}</span>
                </span>
                {category && category.hindiTitle?.trim() && (
                  <Link
                    href={`/pujas/category/${category.slug}`}
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#111111] bg-[#FFF8DB] px-2.5 py-1 rounded-[6px] border border-[#EAEAEA] transition"
                  >
                    <span>{category.hindiTitle}</span>
                  </Link>
                )}
              </div>

              {/* Main Puja Title */}
              <div>
                <h1 className="font-sans text-2xl sm:text-3xl lg:text-3.5xl font-bold text-[#111111] leading-tight">
                  {offering.title}
                </h1>
                <p className="font-devanagari text-base sm:text-lg font-bold text-[#C62828] mt-1">
                  {offering.hindiTitle}
                </p>
              </div>

              {/* C. Temple Heritage & Significance Description */}
              <div className="space-y-2 pt-1">
                <h2 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#C62828]" />
                  <span>Temple Heritage &amp; Ritual Significance</span>
                </h2>
                <p className="text-[16px] leading-[26px] text-[#555555]">
                  {offering.description}
                </p>
              </div>

              {/* Quick Facts Strip (4-cell Compact Grid) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 text-[14px] text-[#111111]">
                <div className="p-3 bg-[#FFF8DB] rounded-[10px] border border-[#EAEAEA]">
                  <span className="text-[14px] leading-[20px] text-[#555555] uppercase font-semibold block">
                    Duration
                  </span>
                  <span className="font-semibold text-[#111111] mt-0.5 block truncate">
                    {offering.duration}
                  </span>
                </div>
                <div className="p-3 bg-[#FFF8DB] rounded-[10px] border border-[#EAEAEA]">
                  <span className="text-[14px] leading-[20px] text-[#555555] uppercase font-semibold block">
                    Sankalp
                  </span>
                  <span className="font-semibold text-[#111111] mt-0.5 block truncate">
                    Family Gotra
                  </span>
                </div>
                <div className="p-3 bg-[#FFF8DB] rounded-[10px] border border-[#EAEAEA]">
                  <span className="text-[14px] leading-[20px] text-[#555555] uppercase font-semibold block">
                    Video Proof
                  </span>
                  <span className="font-semibold text-[#111111] mt-0.5 block truncate">
                    1080p WhatsApp
                  </span>
                </div>
                <div className="p-3 bg-[#FFF8DB] rounded-[10px] border border-[#EAEAEA]">
                  <span className="text-[14px] leading-[20px] text-[#555555] uppercase font-semibold block">
                    Prasad Box
                  </span>
                  <span className="font-semibold text-[#111111] mt-0.5 block truncate">
                    Shipped Home
                  </span>
                </div>
              </div>
            </div>

            {/* E. 4-Step Vidhi / Ritual Progression Timeline */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <h2 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#C62828]" />
                  <span>Puja Vidhi &amp; Ritual Sequence</span>
                </h2>
                <span className="text-[14px] text-[#555555] font-semibold">4 Steps</span>
              </div>

              <div className="space-y-2.5">
                {offering.rituals?.map((ritual, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] flex items-start gap-3 text-[14px] leading-[22px]"
                  >
                    <div className="w-7 h-7 rounded-[8px] bg-[#FFD21F] text-[#111111] font-bold text-[14px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-semibold text-[#111111]">{ritual.title}</p>
                      <p className="text-[#555555]">
                        {ritual.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* F. Consecrated Puja Samagri List (Collapsible Accordion) */}
            {offering.samagri && offering.samagri.length > 0 && (
              <div className="bg-white rounded-xl border border-[#EAEAEA] shadow-2xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSamagriOpen(!samagriOpen)}
                  aria-expanded={samagriOpen}
                  className="w-full p-4 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-[#FFF8DB] transition"
                >
                  <h2 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                    <Leaf className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Puja Samagri<span className="hidden sm:inline"> • पवित्र पूजन सामग्री</span>
                    </span>
                  </h2>
                  <ChevronDown
                    className={`w-4 h-4 text-[#555555] transition-transform ${
                      samagriOpen ? "rotate-180 text-[#111111]" : ""
                    }`}
                  />
                </button>

                {samagriOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-[#EAEAEA]">
                    <p className="text-[14px] text-[#555555] mb-3">
                      Ingredients procured and purified for the ritual:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[14px] sm:text-sm">
                      {offering.samagri.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-1.5 rounded-lg bg-[#FFF8DB]">
                          <Check className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                          <span className="text-[#111111] font-medium">{item}</span>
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
                <h2 className="font-sans text-lg font-bold text-[#111111] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D9A441]" />
                  <span>Divine Benefits & Spiritual Fruits • पूजा फल एवं कृपा</span>
                </h2>

                <div className="bg-white rounded-xl border border-[#EAEAEA] shadow-2xs p-4 space-y-2.5 text-[14px] sm:text-sm">
                  {offering.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-[#111111] leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* H. Relevant Temple Chadhava Offerings */}
            {templeChadhava.length > 0 && (
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <h2 className="font-sans text-lg font-bold text-[#111111] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#D9A441]" />
                    <span>Temple Chadhava Offerings • चढ़ावा सेवा</span>
                  </h2>
                  <span className="text-[14px] text-[#555555]">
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
                            ? "bg-[#FFF8DB] border-[#111111] ring-1 ring-[#FFD21F]"
                            : "bg-white border-[#EAEAEA] hover:border-[#EAEAEA]"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-lg object-cover shrink-0 border border-[#EAEAEA]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[14px] font-bold text-[#111111] leading-snug">
                              {item.name}
                            </p>
                            <span className="text-[14px] font-bold text-[#111111] shrink-0">
                              +₹{item.price}
                            </span>
                          </div>
                          <p className="text-[14px] text-[#555555] mt-0.5 line-clamp-2">
                            {item.description}
                          </p>
                          <span
                            className={`inline-block mt-1.5 text-[14px] font-semibold px-2 py-0.5 rounded ${
                              isChecked
                                ? "bg-[#FFD21F] text-[#111111]"
                                : "bg-[#FFFFFF] text-[#555555]"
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
              <h2 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#C62828]" />
                <span>
                  Schedule &amp; Muhurat<span className="hidden sm:inline"> • पूजा समय</span>
                </span>
              </h2>
              <div className="p-3.5 bg-[#FFF8DB] rounded-xl border border-[#D9A441]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]">
                <div>
                  <span className="font-bold text-[#C62828] uppercase tracking-wider text-[14px] block">
                    {ritualType === "festival" ? "Fixed Festival Tithi" : "Next Available Date"}
                  </span>
                  <span className="font-bold text-[#111111] text-sm">
                    {ritualType === "festival"
                      ? offering.fixedFestivalDate || "Fixed Panchang Date (Confirm with Pandit)"
                      : offering.nextAvailableDate || "Select preferred date in booking"}
                  </span>
                </div>
                <span className="text-[14px] text-[#555555]">
                  {ritualType === "festival"
                    ? "Festival puja runs on fixed tithi only"
                    : "Morning, Madhyahna & Sandhya slots"}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[14px]">
                <div className="p-3 bg-white rounded-xl border border-[#EAEAEA]">
                  <p className="font-bold text-[#111111]">Morning Mangala</p>
                  <p className="text-[#555555] mt-0.5">06:00 AM – 08:30 AM IST</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#EAEAEA]">
                  <p className="font-bold text-[#111111]">Madhyahna Bhog</p>
                  <p className="text-[#555555] mt-0.5">11:30 AM – 01:00 PM IST</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#EAEAEA]">
                  <p className="font-bold text-[#111111]">Sandhya Aarti</p>
                  <p className="text-[#555555] mt-0.5">06:30 PM – 08:30 PM IST</p>
                </div>
              </div>
            </div>

            {/* J. Prasad Information (Collapsible Accordion) */}
            <div className="bg-white rounded-xl border border-[#EAEAEA] shadow-2xs overflow-hidden">
              <button
                type="button"
                onClick={() => setPrasadOpen(!prasadOpen)}
                aria-expanded={prasadOpen}
                className="w-full p-4 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-[#FFF8DB] transition"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <Package className="w-4 h-4 text-[#C62828] shrink-0" />
                  <h2 className="font-sans text-base sm:text-lg font-bold text-[#111111]">
                    Prasad Info<span className="hidden sm:inline"> • मन्दिर महाप्रसाद</span>
                  </h2>
                  <span className="text-[14px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {offering.includesPrasad ? "Included" : "Digital Sankalp"}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#555555] transition-transform ${
                    prasadOpen ? "rotate-180 text-[#111111]" : ""
                  }`}
                />
              </button>

              {prasadOpen && (
                <div className="px-4 pb-4 pt-2 border-t border-[#EAEAEA] space-y-3">
                  {offering.includesPrasad ? (
                    <>
                      {offering.prasadSummary && (
                        <div className="p-2.5 rounded-lg bg-[#FFF8DB] border border-[#EAEAEA] text-[14px] text-[#111111] font-medium">
                          <span className="font-bold text-[#C62828]">Summary: </span>
                          <span>{offering.prasadSummary}</span>
                        </div>
                      )}

                      <div className="space-y-2 text-[14px] sm:text-sm">
                        {offering.prasadItems?.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="text-[#111111] font-medium">{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-[#EAEAEA] flex items-center justify-between text-[14px] text-[#555555]">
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
                    <p className="text-[14px] sm:text-sm text-[#555555]">
                      This ritual is performed as a temple Sankalp and video seva. Physical Prasad box delivery is not included, so no shipping address is required during booking.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* I. Devotee FAQ Accordion */}
            {expandedFaqs.length > 0 && (
              <div className="space-y-3 pt-1">
                <h2 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#C62828]" />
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
                        className="bg-white rounded-lg border border-[#EAEAEA] overflow-hidden text-[14px] sm:text-sm"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full text-left p-3.5 font-semibold text-[#111111] flex justify-between items-center gap-2 cursor-pointer hover:bg-[#FFF8DB] transition"
                        >
                          <span className="font-sans">{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#555555] transition-transform ${
                              isOpen ? "rotate-180 text-[#111111]" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-3.5 pb-3.5 text-[#555555] leading-relaxed border-t border-[#EAEAEA] pt-2 text-[14px] sm:text-sm bg-[#FFFFFF]/40">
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
                  <span className="text-[14px] font-semibold text-[#111111] bg-[#FFFFFF] px-2.5 py-1 rounded-[8px] border border-[#E5E5E5] inline-flex items-center gap-1.5">
                    <MandirIcon className="w-3.5 h-3.5 text-[#111111]" />
                    <span>Temple Seva</span>
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="font-sans font-bold text-sm sm:text-base text-white">
                    {offering.temple}
                  </p>
                  {destination?.name && (
                    <p className="text-[14px] text-white/90 flex items-center gap-1 mt-0.5">
                      <span>{destination.name}</span>
                      {destination.river && (
                        <>
                          <span>•</span>
                          <span>{destination.river}</span>
                        </>
                      )}
                    </p>
                  )}
                </div>
              </div>

              {/* Booking Body */}
              <div className="p-4 sm:p-5 space-y-4">
                {/* 1. Mode Selector: Online Sankalp vs In-Person */}
                <div className="space-y-1.5">
                  <label className="text-[14px] text-[#555555] font-bold uppercase tracking-wider block">
                    Choose Seva Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2 bg-[#FFFFFF] p-1 rounded-xl text-[14px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setSelectedMode("online")}
                      className={`py-2 px-2.5 rounded-lg text-center transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                        selectedMode === "online"
                          ? "bg-white text-[#111111] shadow-xs font-bold"
                          : "text-[#555555] hover:text-[#111111]"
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
                          ? "bg-white text-[#111111] shadow-xs font-bold"
                          : "text-[#555555] hover:text-[#111111]"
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
                    <label className="text-[14px] text-[#555555] font-bold uppercase tracking-wider block">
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
                                ? "bg-[#FFF8DB] border-[#111111] ring-1 ring-[#FFD21F] shadow-xs"
                                : "bg-white border-[#EAEAEA] hover:border-[#EAEAEA]"
                            }`}
                          >
                            <div className="text-left flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-[14px] sm:text-sm text-[#111111]">
                                    {pkg.name}
                                  </span>
                                  {pkg.recommended && (
                                    <span className="text-[14px] font-bold text-[#111111] bg-[#FFD21F] px-1.5 py-0.2 rounded-[8px] uppercase tracking-wider">
                                      Popular
                                    </span>
                                  )}
                                </div>
                                <p className="text-[14px] text-[#555555] mt-0.5">
                                  {pkg.description}
                                </p>
                                {isSelected && pkg.features && pkg.features.length > 0 && (
                                  <ul className="mt-2 space-y-1 border-t border-[#EAEAEA] pt-2">
                                    {pkg.features.map((feat, fIdx) => (
                                      <li key={fIdx} className="flex items-center gap-1.5 text-[14px] text-[#555555]">
                                        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                                        <span>{feat}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                              <div className="text-right shrink-0">
                                <span className="font-black text-sm sm:text-base text-[#111111]">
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
                <div className="flex items-baseline justify-between border-t border-b border-[#EAEAEA] py-3">
                  <div>
                    <span className="text-[14px] text-[#555555] font-semibold uppercase tracking-wider block">
                      Dakshina
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-[#111111]">
                      ₹{currentPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[14px] text-[#111111] font-semibold">
                    <Check className="w-4 h-4 text-[#111111]" />
                    <span>All Inclusive</span>
                  </span>
                </div>

                {/* 4. Inclusions Checklist */}
                <div className="space-y-2 text-[14px] text-[#555555]">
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
                  className="w-full bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-sm sm:text-base py-3.5 px-4 rounded-[10px] flex items-center justify-center gap-2 transition cursor-pointer text-center whitespace-nowrap"
                >
                  <Flame className="w-4 h-4 text-[#111111]" />
                  <span>
                    {selectedMode === "online" ? "Book Sankalp Seva" : "Book In-Person Darshan"}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#111111]" />
                </Link>

                {/* 6. Priest Helpline & Trust Badges */}
                <div className="pt-2 space-y-2 text-center">
                  <p className="text-[14px] text-[#555555] flex items-center justify-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-[#C62828]" />
                    <span>Need priest assistance? Call </span>
                    <a
                      href="tel:+919621340116"
                      className="font-bold text-[#111111] hover:text-[#C62828] transition"
                    >
                      +91 96213 40116
                    </a>
                  </p>
                  <div className="flex items-center justify-center gap-3 text-[14px] text-[#555555] pt-1">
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
          <section className="mt-10 sm:mt-12 pt-8 border-t border-[#EAEAEA]">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div>
                <p className="text-[14px] font-bold text-[#C62828] uppercase tracking-wider">
                  Devotees Also Participated In
                </p>
                <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111] mt-0.5">
                  Related Sacred Puja Sevas
                </h2>
              </div>
              <Link
                href="/all-pujas"
                className="text-[14px] font-bold text-[#111111] hover:text-[#C62828] transition flex items-center gap-1 whitespace-nowrap"
              >
                <span>View All 21 Sevas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {relatedOfferings.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#EAEAEA] hover:border-[#D9A441] transition shadow-2xs hover:shadow-md flex flex-col justify-between group"
                >
                  <Link
                    href={`/pujas/${rel.id}`}
                    className="block relative h-36 overflow-hidden bg-[#FFFFFF]"
                  >
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute top-2 left-2">
                      <span className="text-[14px] font-bold bg-[#D9A441] text-[#111111] px-2 py-0.5 rounded-[8px] shadow-2xs">
                        {rel.tag || "Authentic Seva"}
                      </span>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 text-white text-[14px] font-semibold truncate">
                      {rel.temple}
                    </div>
                  </Link>

                  <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
                    <div className="space-y-1">
                      <Link href={`/pujas/${rel.id}`}>
                        <h3 className="font-sans text-sm font-bold text-[#111111] group-hover:text-[#C62828] transition line-clamp-1">
                          {rel.title}
                        </h3>
                      </Link>
                      <p className="text-[14px] text-[#555555] line-clamp-2">
                        {rel.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#EAEAEA] flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[14px] text-[#555555] block uppercase font-medium">Dakshina</span>
                        <span className="text-base font-black text-[#111111]">
                          ₹{getPujaStartingDakshina(rel).toLocaleString("en-IN")}
                        </span>
                      </div>

                      <Link
                        href={`/pujas/${rel.id}`}
                        className="bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] text-[14px] font-semibold px-3 py-1.5 rounded-[8px] transition whitespace-nowrap"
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

      {/* 4. Mobile Quick-Booking Floating Bar */}
      <div className="block md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF] border-t border-[#E5E5E5] p-3 px-4 shadow-[0_-4px_12px_rgba(17,17,17,0.06)]">
        <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
          <div>
            <span className="text-[14px] text-[#555555] font-medium block">
              Dakshina
            </span>
            <span className="text-lg font-bold text-[#111111]">
              ₹{currentPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <Link
            href={bookingHref}
            className="bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] text-[15px] font-semibold py-2.5 px-4 rounded-[10px] flex items-center gap-1.5 whitespace-nowrap min-h-[44px]"
          >
            <Flame className="w-4 h-4 text-[#111111]" />
            <span>Book Puja</span>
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
