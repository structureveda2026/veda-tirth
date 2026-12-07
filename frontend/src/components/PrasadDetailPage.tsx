"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import { PrasadItem, PRASAD_PRODUCTS, DESTINATIONS } from "@/data/tirthData";
import { toast } from "sonner";
import {
  Sparkles,
  ShoppingBag,
  Star,
  ShieldCheck,
  Clock,
  Flame,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Package,
  MapPin,
  Truck,
  Droplets,
  Scroll,
  Scale,
  PhoneCall,
  MessageSquare,
  Leaf,
  Disc,
  CircleDot,
  Ribbon,
  Feather,
  BookOpen,
  Wheat,
  Shield,
  HelpCircle,
  Home,
  ChevronRight,
  Plus,
  Minus,
  Gift,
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
} from "@/components/icons/VedicIcons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PrasadDetailPageProps {
  product: PrasadItem;
}

const DESTINATION_NAMES: Record<string, string> = {
  kashi: "Kashi (Varanasi)",
  ayodhya: "Ayodhya Dham",
  vrindavan: "Vrindavan & Mathura",
  haridwar: "Haridwar & Rishikesh",
};

function getDestinationIcon(destination: string) {
  switch (destination) {
    case "kashi":
      return <TrishulIcon className="w-4 h-4 text-[#C62828]" />;
    case "ayodhya":
      return <BowArrowIcon className="w-4 h-4 text-[#C62828]" />;
    case "vrindavan":
      return <PeacockFeatherIcon className="w-4 h-4 text-[#C62828]" />;
    case "haridwar":
      return <KalashIcon className="w-4 h-4 text-[#C62828]" />;
    default:
      return <DiyaIcon className="w-4 h-4 text-[#C62828]" />;
  }
}

function getInclusionIcon(iconName: string) {
  switch (iconName) {
    case "Candy":
      return <Package className="w-4 h-4 text-[#E65100]" />;
    case "Droplets":
      return <Droplets className="w-4 h-4 text-sky-600" />;
    case "Sparkles":
      return <Sparkles className="w-4 h-4 text-[#D9A441]" />;
    case "Leaf":
      return <Leaf className="w-4 h-4 text-emerald-600" />;
    case "Scroll":
      return <Scroll className="w-4 h-4 text-amber-700" />;
    case "Disc":
      return <Disc className="w-4 h-4 text-amber-500" />;
    case "CircleDot":
      return <CircleDot className="w-4 h-4 text-[#C62828]" />;
    case "Ribbon":
      return <Ribbon className="w-4 h-4 text-rose-600" />;
    case "Feather":
      return <Feather className="w-4 h-4 text-[#111111]" />;
    case "Flame":
      return <Flame className="w-4 h-4 text-orange-600" />;
    case "BookOpen":
      return <BookOpen className="w-4 h-4 text-amber-800" />;
    case "Wheat":
      return <Wheat className="w-4 h-4 text-amber-600" />;
    default:
      return <Sparkles className="w-4 h-4 text-[#D9A441]" />;
  }
}

export default function PrasadDetailPage({ product }: PrasadDetailPageProps) {
  const {
    addToCart,
    setIsCartOpen,
    setIsCheckoutOpen,
    pincode,
    pincodeCity,
    deliveryDays,
    isServiceable,
    checkPincode,
  } = useCart();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincodeInput, setPincodeInput] = useState(pincode || "221001");
  const [isAdded, setIsAdded] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const destinationInfo = DESTINATIONS.find((d) => d.id === product.destination);
  const destinationName = DESTINATION_NAMES[product.destination] || "Sacred Tirth";
  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
  const savingsAmount = product.originalPrice - product.price;

  // Handle adding to cart
  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    toast.success(`🙏 Added ${quantity} × ${product.name} to Sacred Thali`);
    setTimeout(() => setIsAdded(false), 1800);
  };

  // Handle express order now
  const handleExpressOrder = () => {
    addToCart(product, quantity);
    setIsCheckoutOpen(true);
  };

  // Pincode submission
  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincodeInput.trim()) {
      checkPincode(pincodeInput.trim());
      toast.info(`📍 Checking delivery for pincode ${pincodeInput.trim()}...`);
    }
  };

  // Related products (same destination first, then others)
  const relatedProducts = PRASAD_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  // Dynamic FAQs for the product
  const productFaqs = [
    {
      q: `Is this prasad genuinely sourced from the sanctum sanctorum of ${product.templeName}?`,
      a: `Yes. Every sacred prasad box is collected directly through registered and initiated temple archakas during daily morning Aarti rituals. It is handled under strict Satvik protocols with consecrated touch to the deity's holy feet.`,
    },
    {
      q: `How long does the prasad remain fresh during transit?`,
      a: `All perishable sweets and offerings are vacuum-sealed in multi-layer food-grade packaging with oxygen absorbers within hours of preparation. This preserves the natural aroma, texture, and taste for up to ${product.shelfLifeDays} days with zero artificial preservatives.`,
    },
    {
      q: `What should our family do upon receiving the Holy Prasad Box?`,
      a: `Devotees are advised to place the sealed prasad box in their home mandir, light a ghee diya or dhoop, chant the holy mantra (${destinationInfo?.mantra || "ॐ नमः शिवाय"}), and partake of the Mahaprasad with family members while offering heartfelt prayers.`,
    },
    {
      q: `How does delivery tracking work across India?`,
      a: `Every consecrated box is shipped via premium express courier (Blue Dart/Delhivery Air). Real-time tracking links with tamper-evident seal photos are shared via WhatsApp and SMS immediately upon dispatch from ${destinationName}.`,
    },
  ];

  // Structured Data JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        image: `https://vedatirth.com${product.images[0]}`,
        description: product.longDesc,
        sku: product.id,
        brand: {
          "@type": "Brand",
          name: product.templeName,
        },
        offers: {
          "@type": "Offer",
          price: product.price,
          priceCurrency: "INR",
          availability: product.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          url: `https://vedatirth.com/prasad/${product.slug}`,
          priceValidUntil: "2027-12-31",
          itemCondition: "https://schema.org/NewCondition",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://vedatirth.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Sacred Prasad Store",
            item: "https://vedatirth.com/prasad",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: destinationName,
            item: `https://vedatirth.com/tirthas/${product.destination}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: product.name,
            item: `https://vedatirth.com/prasad/${product.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: productFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Global Navigation */}
      <Navbar />

      <main className="flex-1 w-full pb-16 md:pb-8">
        {/* Breadcrumb Navigation - Compact & Clean */}
        <div className="border-b border-amber-200/60 bg-[#FAF4E6]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 text-[13px] text-stone-600"
            >
              <Link
                href="/"
                className="hover:text-[#C62828] transition flex items-center gap-1 font-medium"
              >
                <Home className="w-3.5 h-3.5 text-stone-500" />
                <span className="whitespace-nowrap">Home</span>
              </Link>
              <ChevronRight className="w-3 h-3 text-stone-400 shrink-0" />

              <Link
                href="/prasad"
                className="hover:text-[#C62828] transition font-medium whitespace-nowrap"
              >
                Sacred Prasad Store
              </Link>
              <ChevronRight className="w-3 h-3 text-stone-400 shrink-0" />

              <Link
                href={`/tirthas/${product.destination}`}
                className="hover:text-[#C62828] transition font-medium whitespace-nowrap"
              >
                {destinationName}
              </Link>
              <ChevronRight className="w-3 h-3 text-stone-400 shrink-0" />

              <span className="text-[#C62828] font-bold truncate max-w-[220px] sm:max-w-none">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Top Auspicious Holy Shloka Strip */}
        {destinationInfo?.mantra && (
          <div className="bg-[#111111] text-amber-100 py-1.5 px-4 text-center border-b border-[#D9A441]/50 shadow-inner">
            <p className="font-devanagari text-[13px] sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2">
              <span className="text-amber-300">ॐ</span>
              <span>{destinationInfo.mantra}</span>
              <span className="text-amber-300">ॐ</span>
            </p>
          </div>
        )}

        {/* Main Product Layout (2-Column Responsive: Left 7 cols, Right 5 cols) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* ===============================================================
                LEFT COLUMN (lg:col-span-7): Photo Gallery, Badges, Details
                =============================================================== */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Photo Gallery & Thumbnail Selector */}
              <div className="space-y-3">
                {/* Main Image Container */}
                <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden bg-stone-900 border-2 border-[#D9A441]/40 shadow-sm group">
                  <img
                    src={product.images[selectedImageIndex] || product.images[0]}
                    alt={`${product.name} - ${product.templeName}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
                    <div className="flex flex-col gap-1.5">
                      {product.badge && (
                        <span className="inline-flex items-center gap-1 text-[13px] font-extrabold bg-[#D9A441] text-[#111111] px-2.5 py-0.5 rounded-[8px] shadow border border-amber-200">
                          <Sparkles className="w-3 h-3 text-[#111111]" />
                          <span>{product.badge}</span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[13px] font-bold bg-emerald-950/90 text-emerald-200 px-2.5 py-0.5 rounded-[8px]  border border-emerald-500/40 shadow">
                        <ShieldCheck className="w-3 h-3 text-emerald-300" />
                        <span>100% Mandir Sourced</span>
                      </span>
                    </div>

                    {/* Rating Pill */}
                    <div className="bg-black/70  text-amber-300 text-[13px] font-bold px-2.5 py-1 rounded-[8px] flex items-center gap-1 border border-amber-300/40 shadow">
                      <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                      <span>{product.rating}</span>
                      <span className="text-stone-300 font-normal text-[13px]">
                        ({product.reviewCount} Devotees)
                      </span>
                    </div>
                  </div>

                  {/* Bottom Image Spec Badges */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[13px]">
                    <span className="bg-black/65  px-2.5 py-1 rounded-md font-semibold border border-white/20 flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 text-[#D9A441]" />
                      <span>Net Weight: {product.packageWeight}</span>
                    </span>
                    <span className="bg-black/65  px-2.5 py-1 rounded-md font-semibold border border-white/20 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-300" />
                      <span>{product.shelfLifeDays} Days Sealed Freshness</span>
                    </span>
                  </div>
                </div>

                {/* Thumbnails Row */}
                {product.images.length > 1 && (
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImageIndex(idx)}
                        className={cn(
                          "relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer whitespace-nowrap",
                          selectedImageIndex === idx
                            ? "border-[#E65100] ring-2 ring-[#E65100]/30 shadow-sm"
                            : "border-stone-300 hover:border-[#D9A441] opacity-75 hover:opacity-100"
                        )}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Title & Temple Sanctum Header */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] bg-amber-100 text-[#C62828] text-[13px] font-bold border border-[#D9A441]">
                    {getDestinationIcon(product.destination)}
                    <span className="capitalize">{destinationName}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] bg-emerald-100 text-emerald-800 text-[13px] font-bold border border-emerald-300">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    <span>FSSAI Certified Satvik</span>
                  </span>
                </div>

                <div>
                  <h1 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111111] leading-tight">
                    {product.name}
                  </h1>
                  <p className="font-devanagari text-lg sm:text-xl font-bold text-[#C62828] mt-1">
                    {product.hindiName}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-[13px] text-stone-600">
                  <MandirIcon className="w-4 h-4 text-[#C62828] shrink-0" />
                  <span className="font-semibold text-stone-800">{product.templeName}</span>
                  <span className="text-stone-400">•</span>
                  <span className="font-devanagari text-[#C62828] font-medium">
                    {product.hindiTempleName}
                  </span>
                </div>

                <p className="text-[13px] sm:text-sm text-stone-700 leading-relaxed pt-1">
                  {product.shortDesc}
                </p>
              </div>

              {/* Sanctum Heritage & Detailed Description */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#D9A441]/50 shadow-xs space-y-2.5">
                <h2 className="font-sans text-base sm:text-lg font-bold text-[#C62828] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#E65100]" />
                  <span>Sanctum Heritage & Devotional Essence • मन्दिर महिमा</span>
                </h2>
                <p className="text-[13px] sm:text-sm text-stone-700 leading-relaxed">
                  {product.longDesc}
                </p>
              </div>

              {/* "What's in the Holy Box" Icon Grid */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-amber-200/80 pb-2">
                  <h2 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#D9A441]" />
                    <span>What&apos;s in the Holy Box • पवित्र प्रसाद सामग्री</span>
                  </h2>
                  <span className="text-[13px] font-bold bg-amber-100 text-[#C62828] px-2.5 py-0.5 rounded-[8px] border border-amber-300">
                    {product.inclusions.length} Consecrated Relics
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.inclusions.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white border border-stone-200 hover:border-[#D9A441] transition shadow-xs flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                        {getInclusionIcon(item.icon)}
                      </div>
                      <div className="space-y-0.5">
                        <h3 className="font-sans text-[13px] sm:text-sm font-bold text-stone-900 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[13px] sm:text-[13px] text-stone-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Spiritual Significance Card */}
              {product.spiritualSignificance && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF5EB] via-orange-50/50 to-amber-50 border-2 border-[#D9A441]/60 shadow-xs space-y-2">
                  <div className="flex items-center gap-2 text-[#C62828]">
                    <DiyaIcon className="w-4 h-4 text-[#E65100]" />
                    <h3 className="font-sans text-sm sm:text-base font-bold">
                      Spiritual Significance • आध्यात्मिक फल एवं महत्व
                    </h3>
                  </div>
                  <p className="text-[13px] sm:text-sm text-stone-800 leading-relaxed font-medium">
                    {product.spiritualSignificance}
                  </p>
                </div>
              )}

              {/* Sourcing & Vedic Purity Guarantee */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-[#C62828]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <h3 className="font-sans text-sm sm:text-base font-bold">
                    Vedic Purity & Sourcing Guarantee • शुद्धि संकल्प
                  </h3>
                </div>

                <p className="text-[13px] sm:text-sm text-stone-700 leading-relaxed">
                  {product.sourcingDetails}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-amber-100 text-[13px] text-stone-700">
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-amber-50/60 border border-amber-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium">100% Pure Cow Ghee</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-amber-50/60 border border-amber-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium">Dawn Aarti Consecrated</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-amber-50/60 border border-amber-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium">Hermetic Vacuum Seal</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-amber-50/60 border border-amber-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium">Zero Preservatives</span>
                  </div>
                </div>
              </div>

              {/* Devotee FAQ Accordion */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 border-b border-amber-200/80 pb-2">
                  <HelpCircle className="w-4 h-4 text-[#C62828]" />
                  <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111]">
                    Frequently Asked Questions • Devotee Clarifications
                  </h3>
                </div>

                <div className="space-y-2">
                  {productFaqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={idx}
                        className="bg-white rounded-xl border border-stone-200 overflow-hidden text-[13px] sm:text-sm shadow-xs transition"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="w-full text-left p-3.5 font-semibold text-stone-800 flex justify-between items-center gap-2 cursor-pointer hover:bg-amber-50/60"
                        >
                          <span className="font-sans">{faq.q}</span>
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 text-stone-400 transition-transform shrink-0",
                              isOpen && "rotate-180 text-[#E65100]"
                            )}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-3.5 pb-3.5 text-stone-600 leading-relaxed border-t border-stone-100 pt-2.5 text-[13px]">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* ===============================================================
                RIGHT COLUMN (lg:col-span-5): Sticky Booking Action Card
                =============================================================== */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-20 space-y-4">
                
                {/* Main Order Card */}
                <div className="bg-white rounded-2xl border-2 border-[#D9A441] shadow-lg p-4 sm:p-5 space-y-4">
                  
                  {/* Consecration Status Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-amber-100">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#C62828]">
                      <span className="w-2 h-2 rounded-[8px] bg-emerald-500 animate-pulse" />
                      <span>Consecrated &amp; Sealed Today</span>
                    </span>
                    <span className="text-[13px] font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                      SKU: {product.id}
                    </span>
                  </div>

                  {/* Pricing Display */}
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-black text-[#E65100]">
                          ₹{product.price}
                        </span>
                        <span className="text-sm text-stone-400 line-through font-semibold">
                          ₹{product.originalPrice}
                        </span>
                      </div>
                      <span className="text-[13px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-[8px] border border-emerald-300 whitespace-nowrap">
                        Save ₹{savingsAmount} ({discountPercent}% OFF)
                      </span>
                    </div>
                    <p className="text-[13px] text-stone-500">
                      Inclusive of all ritual preparation, consecrated Gangajal &amp; packaging.
                    </p>
                  </div>

                  {/* Quantity Counter */}
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-bold text-stone-700 flex items-center justify-between">
                      <span>Sacred Thali Quantity:</span>
                      <span className="text-stone-500 font-normal">
                        Total: ₹{product.price * quantity}
                      </span>
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-stone-300 rounded-xl overflow-hidden bg-stone-50">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          disabled={quantity <= 1}
                          className="w-9 h-9 flex items-center justify-center text-stone-700 hover:bg-amber-100 active:bg-amber-200 disabled:opacity-40 transition cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center font-bold text-sm text-stone-900 select-none">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                          disabled={quantity >= 10}
                          className="w-9 h-9 flex items-center justify-center text-stone-700 hover:bg-amber-100 active:bg-amber-200 disabled:opacity-40 transition cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex-1 text-right text-[13px] text-stone-600">
                        <span className="text-emerald-700 font-bold">In Stock</span> • Shipped Fresh
                      </div>
                    </div>
                  </div>

                  {/* Pincode Delivery Estimation Engine */}
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
                    <div className="flex items-center justify-between text-[13px] font-bold text-[#C62828]">
                      <span className="flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-[#E65100]" />
                        <span>Check Delivery to Your Pincode:</span>
                      </span>
                    </div>

                    <form onSubmit={handlePincodeSubmit} className="flex gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        value={pincodeInput}
                        onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter 6-digit Pincode"
                        className="flex-1 bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-[13px] text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#E65100]"
                      />
                      <Button
                        type="submit"
                        variant="secondary"
                        size="sm"
                        className="text-[13px] px-3 whitespace-nowrap min-h-[32px] h-8"
                      >
                        Check
                      </Button>
                    </form>

                    {/* Delivery Status Output */}
                    <div className="text-[13px] text-stone-600 space-y-0.5 pt-1 border-t border-amber-200/50">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-[#C62828] shrink-0" />
                        <span>
                          Delivering to:{" "}
                          <strong className="text-stone-900">
                            {pincodeCity || "All India"} ({pincodeInput || pincode})
                          </strong>
                        </span>
                      </div>
                      <p className="text-emerald-700 font-bold pl-4">
                        Dispatch within {deliveryDays || 2} Days • Blue Dart Air Express
                      </p>
                    </div>
                  </div>

                  {/* Primary Single-Line CTA Buttons */}
                  <div className="space-y-2 pt-1">
                    <Button
                      type="button"
                      variant={isAdded ? "default" : "luxury"}
                      size="lg"
                      onClick={handleAddToCart}
                      className={cn(
                        "w-full font-bold text-[13px] sm:text-sm whitespace-nowrap min-h-[46px] h-11 shadow-md",
                        isAdded && "bg-emerald-700 text-white hover:bg-emerald-800"
                      )}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" />
                          <span className="whitespace-nowrap">Added to Sacred Thali!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 shrink-0" />
                          <span className="whitespace-nowrap">Add to Sacred Thali • थाली में जोड़ें</span>
                        </>
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="maroon"
                      size="lg"
                      onClick={handleExpressOrder}
                      className="w-full font-bold text-[13px] sm:text-sm whitespace-nowrap min-h-[44px] h-11"
                    >
                      <span className="whitespace-nowrap">Order Now (Express Checkout) • सीधा ऑर्डर</span>
                      <ArrowRight className="w-4 h-4 ml-1 shrink-0" />
                    </Button>
                  </div>

                  {/* Trust Guarantees List */}
                  <div className="space-y-2 pt-2 border-t border-amber-100 text-[13px] text-stone-600">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>100% Sanctified Mahaprasad from {product.templeName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#E65100] shrink-0" />
                      <span>FREE Delivery across India on orders over ₹999</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Vacuum-Sealed Tamper-Evident Box with Gangajal</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#111111] shrink-0" />
                      <span>Live WhatsApp Dispatch Updates with Blue Dart AWB</span>
                    </div>
                  </div>

                  {/* Devotee Assistance Callout */}
                  <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-300/80 text-center space-y-1">
                    <p className="text-[13px] font-bold text-[#C62828] uppercase tracking-wider">
                      Need Elder or WhatsApp Assistance?
                    </p>
                    <p className="text-[13px] text-stone-700">
                      Our sevadars are available 8 AM – 9 PM daily to guide your sankalp.
                    </p>
                    <div className="flex items-center justify-center gap-3 pt-1">
                      <a
                        href="tel:18008332847"
                        className="inline-flex items-center gap-1 text-[13px] font-bold text-[#C62828] hover:text-[#E65100] transition whitespace-nowrap"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>1800-VEDA-TIRTH</span>
                      </a>
                      <span className="text-stone-300">•</span>
                      <a
                        href="https://wa.me/9118008332847?text=Pranam,%20I%20would%20like%20assistance%20ordering%20the%20Prasad%20Box"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-bold text-emerald-700 hover:text-emerald-800 transition whitespace-nowrap"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp Seva</span>
                      </a>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Related Consecrated Offerings Section */}
        <section className="bg-[#FAF5EB] border-t-2 border-[#D9A441]/50 py-7 sm:py-8 mt-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-amber-200/80 pb-3">
              <div>
                <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#C62828] uppercase tracking-wider">
                  <OmIcon className="w-3 h-3 text-[#C62828]" />
                  <span>Sacred Temple Store</span>
                </span>
                <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111]">
                  Other Consecrated <span className="text-[#D9A441] font-black">Mahaprasad</span> Offerings
                </h2>
              </div>
              <Link
                href="/prasad"
                className="text-[13px] font-bold text-[#C62828] hover:text-[#E65100] flex items-center gap-1 transition whitespace-nowrap"
              >
                <span>View All Prasad Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {relatedProducts.map((rel) => {
                const relDiscount = Math.round(
                  ((rel.originalPrice - rel.price) / rel.originalPrice) * 100
                );
                return (
                  <div
                    key={rel.id}
                    className="bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-[#D9A441] transition shadow-xs hover:shadow-md flex flex-col justify-between group"
                  >
                    <Link
                      href={`/prasad/${rel.slug}`}
                      className="block relative h-40 overflow-hidden bg-stone-100"
                    >
                      <img
                        src={rel.images[0]}
                        alt={rel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute top-2 left-2">
                        <span className="text-[13px] font-bold bg-[#D9A441] text-[#111111] px-2 py-0.5 rounded-[8px] shadow-xs">
                          {rel.badge || "Sanctified"}
                        </span>
                      </div>
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-[13px]">
                        <span>{rel.packageWeight}</span>
                        <span>{rel.shelfLifeDays}d Freshness</span>
                      </div>
                    </Link>

                    <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
                      <div className="space-y-1">
                        <p className="text-[13px] font-bold text-[#C62828] uppercase tracking-wider truncate">
                          {rel.templeName}
                        </p>
                        <Link href={`/prasad/${rel.slug}`}>
                          <h3 className="font-sans text-sm font-bold text-stone-900 group-hover:text-[#E65100] transition line-clamp-1">
                            {rel.name}
                          </h3>
                        </Link>
                        <p className="text-[13px] text-stone-600 line-clamp-2">
                          {rel.shortDesc}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-amber-100 flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-base font-black text-[#E65100]">
                            ₹{rel.price}
                          </span>
                          <span className="text-[13px] text-stone-400 line-through">
                            ₹{rel.originalPrice}
                          </span>
                        </div>

                        <Link
                          href={`/prasad/${rel.slug}`}
                          className="bg-[#E65100] hover:bg-[#BF360C] text-white text-white text-[13px] font-bold px-3 py-1.5 rounded-lg shadow-xs hover:shadow transition whitespace-nowrap"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Vedic Footer */}
      <VedicFooter />

      {/* Mobile Sticky Navigation */}
      <MobileStickyBar />
    </div>
  );
}
