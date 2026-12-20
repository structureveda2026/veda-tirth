"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import { SHOW_UNVERIFIED_CLAIMS } from "@/data/siteConfig";
import { PrasadItem, DESTINATIONS } from "@/data/tirthData";
import { usePrasadProducts } from "@/hooks/usePrasadProducts";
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
      return <Package className="w-4 h-4 text-[#C62828]" />;
    case "Droplets":
      return <Droplets className="w-4 h-4 text-sky-600" />;
    case "Sparkles":
      return <Sparkles className="w-4 h-4 text-[#D9A441]" />;
    case "Leaf":
      return <Leaf className="w-4 h-4 text-[#111111]" />;
    case "Scroll":
      return <Scroll className="w-4 h-4 text-[#555555]" />;
    case "Disc":
      return <Disc className="w-4 h-4 text-[#D9A441]" />;
    case "CircleDot":
      return <CircleDot className="w-4 h-4 text-[#C62828]" />;
    case "Ribbon":
      return <Ribbon className="w-4 h-4 text-[#555555]" />;
    case "Feather":
      return <Feather className="w-4 h-4 text-[#111111]" />;
    case "Flame":
      return <Flame className="w-4 h-4 text-[#555555]" />;
    case "BookOpen":
      return <BookOpen className="w-4 h-4 text-[#111111]" />;
    case "Wheat":
      return <Wheat className="w-4 h-4 text-[#555555]" />;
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
  const [pincodeInput, setPincodeInput] = useState(pincode || "");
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

  const { products: allPrasadProducts } = usePrasadProducts();
  // Related products (same destination first, then others)
  const relatedProducts = allPrasadProducts.filter((p) => p.slug !== product.slug).slice(0, 3);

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
        <div className="border-b border-[#EAEAEA] bg-[#FAF4E6]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 text-[14px] text-[#555555]"
            >
              <Link
                href="/"
                className="hover:text-[#C62828] transition flex items-center gap-1 font-medium"
              >
                <Home className="w-3.5 h-3.5 text-[#555555]" />
                <span className="whitespace-nowrap">Home</span>
              </Link>
              <ChevronRight className="w-3 h-3 text-[#555555] shrink-0" />

              <Link
                href="/prasad"
                className="hover:text-[#C62828] transition font-medium whitespace-nowrap"
              >
                Sacred Prasad Store
              </Link>
              <ChevronRight className="w-3 h-3 text-[#555555] shrink-0" />

              <Link
                href={`/tirthas/${product.destination}`}
                className="hover:text-[#C62828] transition font-medium whitespace-nowrap"
              >
                {destinationName}
              </Link>
              <ChevronRight className="w-3 h-3 text-[#555555] shrink-0" />

              <span className="text-[#C62828] font-bold truncate max-w-[220px] sm:max-w-none">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Top Auspicious Holy Shloka Strip */}
        {destinationInfo?.mantra && (
          <div className="bg-[#FFF8DB] text-[#111111] py-1.5 px-4 text-center border-b border-[#D9A441]/50 shadow-inner">
            <p className="font-devanagari text-[14px] sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2">
              <span className="text-[#111111]">ॐ</span>
              <span>{destinationInfo.mantra}</span>
              <span className="text-[#111111]">ॐ</span>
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
                        <span className="inline-flex items-center gap-1 text-[14px] font-extrabold bg-[#D9A441] text-[#111111] px-2.5 py-0.5 rounded-[8px] shadow border border-[#EAEAEA]">
                          <Sparkles className="w-3 h-3 text-[#111111]" />
                          <span>{product.badge}</span>
                        </span>
                      )}
                      {SHOW_UNVERIFIED_CLAIMS && (
                        <span className="inline-flex items-center gap-1 text-[14px] font-semibold bg-emerald-950/90 text-emerald-200 px-2.5 py-0.5 rounded-[8px] border border-emerald-500/40 shadow">
                          <ShieldCheck className="w-3 h-3 text-emerald-300" />
                          <span>100% Mandir Sourced</span>
                        </span>
                      )}
                    </div>

                    {/* Rating Pill */}
                  {SHOW_UNVERIFIED_CLAIMS && (
                    <div className="bg-[#FFFFFF] text-[#111111] text-[14px] font-semibold px-2.5 py-1 rounded-[8px] flex items-center gap-1 border border-[#E5E5E5] shadow">
                      <Star className="w-3.5 h-3.5 fill-[#FFD21F] text-[#111111]" />
                      <span>{product.rating}</span>
                      <span className="text-[#555555] font-normal text-[14px]">
                        ({product.reviewCount})
                      </span>
                    </div>
                  )}
                  </div>

                  {/* Bottom Image Spec Badges */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[#111111] text-[14px]">
                    <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-[8px] font-semibold border border-[#E5E5E5] flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 text-[#111111]" />
                      <span>Net Weight: {product.packageWeight}</span>
                    </span>
                    {SHOW_UNVERIFIED_CLAIMS && (
                      <span className="bg-[#FFFFFF] px-2.5 py-1 rounded-[8px] font-semibold border border-[#E5E5E5] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#111111]" />
                        <span>{product.shelfLifeDays} Days Freshness</span>
                      </span>
                    )}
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
                            ? "border-[#111111] ring-2 ring-[#FFD21F] shadow-sm"
                            : "border-[#EAEAEA] hover:border-[#D9A441] opacity-75 hover:opacity-100"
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
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] bg-[#FFF8DB] text-[#C62828] text-[14px] font-bold border border-[#D9A441]">
                    {getDestinationIcon(product.destination)}
                    <span className="capitalize">{destinationName}</span>
                  </span>
                  {SHOW_UNVERIFIED_CLAIMS && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[8px] bg-[#FFFFFF] text-[#111111] text-[14px] font-semibold border border-[#E5E5E5]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#111111]" />
                      <span>FSSAI Certified</span>
                    </span>
                  )}
                </div>

                <div>
                  <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111]">
                    {product.name}
                  </h1>
                  <p className="font-devanagari text-[16px] font-medium text-[#555555] mt-1">
                    {product.hindiName}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-[14px] text-[#555555]">
                  <MapPin className="w-4 h-4 text-[#555555] shrink-0" />
                  <span className="font-medium text-[#111111]">{product.templeName}</span>
                  <span className="text-[#555555]">•</span>
                  <span className="font-devanagari text-[#555555] font-medium">
                    {product.hindiTempleName}
                  </span>
                </div>

                <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed pt-1">
                  {product.shortDesc}
                </p>
              </div>

              {/* Sanctum Heritage & Detailed Description */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#EAEAEA] space-y-2.5">
                <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111] flex items-center gap-2">
                  <Flame className="w-5 h-5 text-[#111111]" />
                  <span>About this Prasad</span>
                </h2>
                <p className="text-[16px] leading-[1.6] text-[#555555]">
                  {product.longDesc}
                </p>
              </div>

              {/* "What's in the Box" Icon Grid */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2">
                  <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111] flex items-center gap-2">
                    <Package className="w-5 h-5 text-[#D9A441]" />
                    <span>What&apos;s in the Box</span>
                  </h2>
                  <span className="text-[14px] font-medium bg-[#FFF8DB] text-[#555555] px-2.5 py-0.5 rounded-[8px] border border-[#EAEAEA]">
                    {product.inclusions.length} items included
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.inclusions.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white border border-[#EAEAEA] hover:border-[#D9A441] transition shadow-xs flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#FFF8DB] border border-[#EAEAEA] flex items-center justify-center shrink-0">
                        {getInclusionIcon(item.icon)}
                      </div>
                      <div className="space-y-0.5">
                        <h3 className="font-sans text-[14px] sm:text-sm font-bold text-[#111111] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[14px] sm:text-[14px] text-[#555555] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Spiritual Significance Card */}
              {product.spiritualSignificance && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF8DB] border-2 border-[#D9A441]/60 shadow-xs space-y-2">
                  <div className="flex items-center gap-2 text-[#C62828]">
                    <DiyaIcon className="w-4 h-4 text-[#C62828]" />
                    <h3 className="font-sans text-sm sm:text-base font-bold">
                      Spiritual Significance • आध्यात्मिक फल एवं महत्व
                    </h3>
                  </div>
                  <p className="text-[14px] sm:text-sm text-[#111111] leading-relaxed font-medium">
                    {product.spiritualSignificance}
                  </p>
                </div>
              )}

              {/* Sourcing & Vedic Purity Guarantee */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#EAEAEA] shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-[#C62828]">
                  <ShieldCheck className="w-4 h-4 text-[#111111]" />
                  <h3 className="font-sans text-sm sm:text-base font-bold">
                    Vedic Purity & Sourcing Guarantee • शुद्धि संकल्प
                  </h3>
                </div>

                <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed">
                  {product.sourcingDetails}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#EAEAEA] text-[14px] text-[#555555]">
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#FFF8DB] border border-[#EAEAEA]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                    <span className="font-medium">100% Pure Cow Ghee</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#FFF8DB] border border-[#EAEAEA]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                    <span className="font-medium">Dawn Aarti Consecrated</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#FFF8DB] border border-[#EAEAEA]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                    <span className="font-medium">Hermetic Vacuum Seal</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-[#FFF8DB] border border-[#EAEAEA]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                    <span className="font-medium">Zero Preservatives</span>
                  </div>
                </div>
              </div>

              {/* Devotee FAQ Accordion */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 border-b border-[#EAEAEA] pb-2">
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
                        className="bg-white rounded-xl border border-[#EAEAEA] overflow-hidden text-[14px] sm:text-sm shadow-xs transition"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="w-full text-left p-3.5 font-semibold text-[#111111] flex justify-between items-center gap-2 cursor-pointer hover:bg-[#FFF8DB]"
                        >
                          <span className="font-sans">{faq.q}</span>
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 text-[#555555] transition-transform shrink-0",
                              isOpen && "rotate-180 text-[#111111]"
                            )}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-3.5 pb-3.5 text-[#555555] leading-relaxed border-t border-[#EAEAEA] pt-2.5 text-[14px]">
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
                  <div className="flex items-center justify-between pb-3 border-b border-[#EAEAEA]">
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#C62828]">
                      <span className="w-2 h-2 rounded-[8px] bg-emerald-500 animate-pulse" />
                      <span>Consecrated &amp; Sealed Today</span>
                    </span>
                    <span className="text-[14px] font-bold text-[#555555] bg-[#FFFFFF] px-2 py-0.5 rounded">
                      SKU: {product.id}
                    </span>
                  </div>

                  {/* Pricing Display */}
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-black text-[#111111]">
                          ₹{product.price}
                        </span>
                        <span className="text-sm text-[#555555] line-through font-semibold">
                          ₹{product.originalPrice}
                        </span>
                      </div>
                      <span className="text-[14px] font-semibold text-[#C62828] whitespace-nowrap">
                        Save ₹{savingsAmount} ({discountPercent}% OFF)
                      </span>
                    </div>
                    <p className="text-[14px] text-[#555555]">
                      Inclusive of all ritual preparation, consecrated Gangajal &amp; packaging.
                    </p>
                  </div>

                  {/* Quantity Counter */}
                  <div className="space-y-1.5">
                    <label className="text-[14px] font-bold text-[#555555] flex items-center justify-between">
                      <span>Quantity:</span>
                      <span className="text-[#555555] font-normal">
                        Total: ₹{product.price * quantity}
                      </span>
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-[#EAEAEA] rounded-xl overflow-hidden bg-[#FFFFFF]">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          disabled={quantity <= 1}
                          className="w-9 h-9 flex items-center justify-center text-[#555555] hover:bg-[#FFF8DB] active:bg-[#FFD21F] disabled:opacity-40 transition cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center font-bold text-sm text-[#111111] select-none">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                          disabled={quantity >= 10}
                          className="w-9 h-9 flex items-center justify-center text-[#555555] hover:bg-[#FFF8DB] active:bg-[#FFD21F] disabled:opacity-40 transition cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex-1 text-right text-[14px] text-[#555555]">
                        <span className="inline-flex items-center gap-1 text-[#111111] font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-[#111111]" /> In stock
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Pincode Delivery Estimation Engine */}
                  <div className="p-3 rounded-xl bg-[#FFF8DB] border border-[#EAEAEA] space-y-2">
                    <div className="flex items-center justify-between text-[14px] font-bold text-[#C62828]">
                      <span className="flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-[#C62828]" />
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
                        className="flex-1 bg-white border border-[#EAEAEA] rounded-lg px-2.5 py-1.5 text-[14px] text-[#111111] focus:outline-none focus:ring-1 focus:ring-[#FFD21F]"
                      />
                      <Button
                        type="submit"
                        variant="secondary"
                        size="sm"
                        className="text-[14px] px-3 whitespace-nowrap min-h-[32px] h-8"
                      >
                        Check
                      </Button>
                    </form>

                    {/* Delivery Status Output */}
                    {(pincodeCity || SHOW_UNVERIFIED_CLAIMS) && (
                      <div className="text-[14px] text-[#555555] space-y-0.5 pt-1 border-t border-[#EAEAEA]">
                        {pincodeCity && (
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                            <span>
                              Delivering to:{" "}
                              <strong className="text-[#111111]">
                                {pincodeCity} ({pincodeInput || pincode})
                              </strong>
                            </span>
                          </div>
                        )}
                        {SHOW_UNVERIFIED_CLAIMS && (
                          <p className="text-[#111111] font-medium pl-5">
                            Dispatch within {deliveryDays || 2} Days
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Primary Single-Line CTA Buttons */}
                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[16px] px-5 py-2.5 rounded-[10px] transition-colors cursor-pointer"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" />
                          <span>Added to cart</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 shrink-0" />
                          <span>Add to cart</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleExpressOrder}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-[#FFFFFF] font-semibold text-[16px] px-5 py-2.5 rounded-[10px] transition-colors cursor-pointer"
                    >
                      <span>Buy now</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>

                  {/* Trust Guarantees List */}
                  <div className="space-y-2 pt-2 border-t border-[#E5E5E5] text-[14px] text-[#555555]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0" />
                      <span>Sourced from {product.templeName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#111111] shrink-0" />
                      <span>Free delivery on orders over ₹999</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-[#111111] shrink-0" />
                      <span>Sealed box with Gangajal</span>
                    </div>
                    {SHOW_UNVERIFIED_CLAIMS && (
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-[#111111] shrink-0" />
                        <span>Live WhatsApp Dispatch Updates</span>
                      </div>
                    )}
                  </div>

                  {/* Devotee Assistance Callout */}
                  <div className="p-3 rounded-xl bg-[#FFF8DB] border border-[#E5E5E5] text-center space-y-2">
                    <p className="text-[14px] font-semibold text-[#555555]">
                      Need help with your order?
                    </p>
                    <p className="text-[14px] text-[#555555]">
                      Available daily 6 AM – 10 PM.
                    </p>
                    <div className="flex items-center justify-center gap-2.5 pt-1 flex-wrap">
                      <a
                        href="tel:+919621340116"
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#111111] bg-[#FFFFFF] border border-[#E5E5E5] px-3 py-1.5 rounded-[8px] hover:border-[#111111] transition whitespace-nowrap"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Call us: +91 96213 40116</span>
                      </a>
                      <a
                        href="https://wa.me/919621340116?text=Pranam,%20I%20would%20like%20assistance%20ordering%20the%20Prasad%20Box"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold bg-[#E65100] hover:bg-[#BF360C] text-white px-3 py-1.5 rounded-[8px] transition whitespace-nowrap"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white shrink-0" aria-hidden="true">
                          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2.016 1.438-.531.078-1.203.141-3.234-.703-2.5-1.031-4.109-3.578-4.234-3.75-.125-.156-1.016-1.344-1.016-2.563s.641-1.813.875-2.063c.234-.25.516-.313.688-.313.172 0 .344.016.484.016.156 0 .359-.063.563.422.219.516.734 1.781.797 1.906.063.125.109.281.016.453-.094.172-.141.281-.281.438-.141.156-.297.359-.422.484-.141.141-.281.297-.125.563.156.266.703 1.156 1.516 1.875 1.047.922 1.922 1.219 2.203 1.359.266.125.438.109.594-.078.172-.188.703-.813.891-1.094.188-.281.375-.234.625-.141.266.094 1.656.781 1.938.922.281.141.469.203.531.328.078.125.078.719-.172 1.422z" />
                        </svg>
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Related Consecrated Offerings Section */}
        <section className="bg-[#FFF8DB] border-t-2 border-[#D9A441]/50 py-7 sm:py-8 mt-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#EAEAEA] pb-3">
              <div>
                <span className="inline-flex items-center gap-1 text-[14px] font-bold text-[#C62828] uppercase tracking-wider">
                  <OmIcon className="w-3 h-3 text-[#C62828]" />
                  <span>Sacred Temple Store</span>
                </span>
                <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#111111]">
                  Other Prasad Offerings
                </h2>
              </div>
              <Link
                href="/prasad"
                className="text-[14px] font-bold text-[#C62828] hover:text-[#C62828] flex items-center gap-1 transition whitespace-nowrap"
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
                    className="bg-white rounded-2xl overflow-hidden border border-[#EAEAEA] hover:border-[#D9A441] transition shadow-xs hover:shadow-md flex flex-col justify-between group"
                  >
                    <Link
                      href={`/prasad/${rel.slug}`}
                      className="block relative h-40 overflow-hidden bg-[#FFFFFF]"
                    >
                      <img
                        src={rel.images[0]}
                        alt={rel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute top-2 left-2">
                        <span className="text-[14px] font-bold bg-[#D9A441] text-[#111111] px-2 py-0.5 rounded-[8px] shadow-xs">
                          {rel.badge || "Sanctified"}
                        </span>
                      </div>
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[14px]">
                        <span className="bg-[#FFFFFF] text-[#111111] px-2 py-0.5 rounded-[6px] border border-[#E5E5E5] font-medium">
                          {rel.packageWeight}
                        </span>
                        {SHOW_UNVERIFIED_CLAIMS && (
                          <span className="bg-[#FFFFFF] text-[#111111] px-2 py-0.5 rounded-[6px] border border-[#E5E5E5] font-medium">
                            {rel.shelfLifeDays}d Freshness
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
                      <div className="space-y-1">
                        <p className="text-[14px] font-medium text-[#555555] truncate">
                          {rel.templeName}
                        </p>
                        <Link href={`/prasad/${rel.slug}`}>
                          <h3 className="font-sans text-sm font-bold text-[#111111] group-hover:text-[#C62828] transition line-clamp-1">
                            {rel.name}
                          </h3>
                        </Link>
                        <p className="text-[14px] text-[#555555] line-clamp-2">
                          {rel.shortDesc}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#EAEAEA] flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-base font-black text-[#111111]">
                            ₹{rel.price}
                          </span>
                          <span className="text-[14px] text-[#555555] line-through">
                            ₹{rel.originalPrice}
                          </span>
                        </div>

                        <Link
                          href={`/prasad/${rel.slug}`}
                          className="bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] text-[14px] font-semibold px-3 py-1.5 rounded-[8px] transition whitespace-nowrap"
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
