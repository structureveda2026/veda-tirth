import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import {
  PUJA_CATEGORIES,
  ALL_PUJAS,
} from "@/data/pujaData";
import {
  ArrowRight,
  ShieldCheck,
  Video,
  Package,
  ChevronRight,
  Sparkles,
  PhoneCall,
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

export const metadata: Metadata = {
  title: "Online Puja Categories (पूजा श्रेणियां) | VedaTirth Vedic Sevas",
  description:
    "Explore all 7 sacred Vedic Puja categories across Kashi, Ayodhya, Vrindavan, and Haridwar. Sanctum sanctorum rituals performed in your family Gotra with 1080p video proof and consecrated prasad.",
  alternates: {
    canonical: "https://vedatirth.com/pujas/category",
  },
  openGraph: {
    title: "All 7 Sacred Puja Categories | VedaTirth Temple Sevas",
    description:
      "Daily Puja, Abhishek, Aarti & Havan, Gotra Sankalp, Dosh Nivaran, Pind Daan, and Festival Pujas performed live by initiated Vedic priests.",
    url: "https://vedatirth.com/pujas/category",
    siteName: "VedaTirth",
    locale: "en_IN",
    type: "website",
  },
};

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

export default function PujaCategoriesIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "VedaTirth Online Puja Categories",
    "url": "https://vedatirth.com/pujas/category",
    "description":
      "Explore all 7 sacred Vedic Puja categories across Kashi, Ayodhya, Vrindavan, and Haridwar.",
    "hasPart": PUJA_CATEGORIES.map((cat) => ({
      "@type": "WebPage",
      "name": cat.title,
      "url": `https://vedatirth.com/pujas/category/${cat.slug}`,
      "description": cat.description,
    })),
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-stone-900 flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* 1. BREADCRUMBS */}
        <nav
          aria-label="Breadcrumb"
          className="border-b border-amber-100/80 bg-white/70  sticky top-14 z-20 shadow-xs"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <ol className="flex items-center space-x-1 sm:space-x-2 text-[13px] text-stone-500 overflow-x-auto whitespace-nowrap">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#E65100] transition-colors flex items-center gap-1 font-medium"
                >
                  <OmIcon className="w-3.5 h-3.5 text-[#E65100]" />
                  <span>Home</span>
                </Link>
              </li>
              <ChevronRight className="w-3.5 h-3.5 text-stone-300 flex-shrink-0" />
              <li className="font-semibold text-[#C62828]">
                Online Puja Categories
              </li>
            </ol>
          </div>
        </nav>

        {/* 2. HERO HEADER */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#2A0808] via-[#3E0C0C] to-[#1F0505] text-white py-6 sm:py-8 border-b-2 border-[#D9A441]/40 shadow-md">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,81,0,0.18),transparent_60%)] pointer-events-none" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-[13px] font-semibold bg-[#E65100]/30 border border-[#E65100]/60 text-amber-300 tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>7 Canonical Vedic Seva Categories • ७ पावन पूजा श्रेणियां</span>
            </span>

            <h1 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Online Puja Categories
            </h1>

            <p className="font-devanagari text-[13px] sm:text-sm text-amber-200/90 italic max-w-2xl mx-auto">
              ॥ यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः । तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥
            </p>

            <p className="text-[13px] sm:text-sm text-stone-200 leading-relaxed max-w-3xl mx-auto">
              Select from 7 canonical Puja categories conducted strictly under Agamic traditions at Kashi, Ayodhya, Vrindavan, and Haridwar. Every puja includes personalized family Gotra Sankalp, 1080p live video proof on WhatsApp, and door-delivered consecrated temple Mahaprasad.
            </p>

            {/* Quick stats strip */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-[13px] text-amber-200/90">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>21 Verified Vedic Offerings</span>
              </span>
              <span className="flex items-center gap-1">
                <Video className="w-4 h-4 text-amber-400" />
                <span>1080p Live WhatsApp Video Proof</span>
              </span>
              <span className="flex items-center gap-1">
                <Package className="w-4 h-4 text-orange-400" />
                <span>Doorstep Consecrated Prasad</span>
              </span>
            </div>
          </div>
        </section>

        {/* 3. ALL 7 CATEGORIES GRID */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PUJA_CATEGORIES.map((category) => {
              const categoryOfferings = ALL_PUJAS.filter(
                (p) => p.categorySlug === category.slug
              );
              const minPrice = categoryOfferings.length > 0
                ? Math.min(...categoryOfferings.map((o) => o.startingPrice))
                : 1100;

              return (
                <article
                  key={category.slug}
                  className="bg-white rounded-xl border border-amber-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Top image banner */}
                    <div className="relative aspect-16/9 overflow-hidden bg-stone-100">
                      <img
                        src={category.heroImage}
                        alt={category.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                      {/* Floating Badge */}
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-black/60  px-2.5 py-0.5 rounded-[8px] border border-white/20 text-[13px] font-semibold text-amber-300">
                        {getCategoryIcon(category.icon, "w-3 h-3 text-amber-400")}
                        <span>{category.badge}</span>
                      </div>

                      {/* Offering count badge */}
                      <div className="absolute top-2.5 right-2.5 bg-[#C62828]/80  px-2 py-0.5 rounded-[8px] border border-amber-400/30 text-[13px] font-medium text-amber-200">
                        {category.offeringsCount} Holy Sevas
                      </div>

                      {/* Devanagari bottom banner on image */}
                      <div className="absolute bottom-2 left-2.5 right-2.5 text-white">
                        <p className="font-devanagari text-[13px] text-amber-200 font-medium truncate">
                          {category.hindiTitle}
                        </p>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-3.5 sm:p-4 space-y-2.5">
                      <h2 className="font-sans text-base sm:text-lg font-bold text-stone-900 leading-snug group-hover:text-[#E65100] transition-colors">
                        {category.title}
                      </h2>

                      {/* Sanskrit Quote */}
                      <p className="font-devanagari text-[13px] text-amber-900/80 italic border-l border-amber-400 pl-2 line-clamp-1">
                        {category.quote}
                      </p>

                      <p className="text-[13px] text-stone-600 line-clamp-2 leading-relaxed">
                        {category.description}
                      </p>

                      {/* Offerings previews */}
                      <div className="bg-amber-50/60 rounded-lg p-2 border border-amber-100 space-y-1">
                        <span className="text-[13px] font-bold text-[#C62828] uppercase tracking-wider block">
                          Included Offerings:
                        </span>
                        <ul className="text-[13px] text-stone-700 space-y-0.5">
                          {categoryOfferings.map((offering) => (
                            <li key={offering.id} className="truncate flex items-center gap-1">
                              <span className="w-1 h-1 rounded-[8px] bg-[#E65100]" />
                              <span>{offering.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Starting Dakshina & Single-Line CTA */}
                  <div className="p-3.5 sm:p-4 bg-stone-50/80 border-t border-amber-100 space-y-2.5">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-stone-500 font-medium">Dakshina from:</span>
                      <span className="font-sans font-bold text-stone-900 text-sm">
                        ₹{minPrice.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/pujas/category/${category.slug}`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[13px] font-semibold text-stone-700 hover:text-stone-900 bg-white hover:bg-stone-100 border border-stone-300 rounded-lg transition-colors whitespace-nowrap shadow-2xs"
                      >
                        <span>View All {category.offeringsCount} Sevas</span>
                        <ChevronRight className="w-3 h-3 text-stone-400" />
                      </Link>

                      <Link
                        href={`/puja-booking?category=${category.slug}&puja=${categoryOfferings[0]?.id || ""}&mode=online`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[13px] font-bold text-white bg-gradient-to-r from-[#E65100] to-[#C83800] hover:from-[#BF360C] hover:to-[#A32A00] rounded-lg transition-all whitespace-nowrap shadow-xs hover:shadow"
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

          {/* Devotee Helpline Card */}
          <div className="mt-8 bg-gradient-to-r from-amber-100/80 via-orange-50 to-amber-100/80 rounded-xl border border-amber-300/80 p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[8px] bg-[#E65100] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-stone-900 text-sm">
                  Confused About Which Puja Fits Your Kundali or Manokamna?
                </h3>
                <p className="text-[13px] text-stone-600">
                  Speak directly with our senior Tirth Purohits for Gotra guidance.
                </p>
              </div>
            </div>
            <a
              href="tel:18002035544"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C62828] hover:bg-[#5C1414] text-white text-[13px] font-bold rounded-lg transition-colors whitespace-nowrap shadow-xs"
            >
              <span>Call Toll-Free: 1800-VEDA-TIRTH</span>
            </a>
          </div>
        </section>
      </main>

      <VedicFooter />
      <MobileStickyBar />
    </div>
  );
}
