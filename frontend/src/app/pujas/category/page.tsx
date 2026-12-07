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
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* 1. BREADCRUMBS */}
        <nav
          aria-label="Breadcrumb"
          className="border-b border-[#EAEAEA] bg-white/70  sticky top-14 z-20 shadow-xs"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <ol className="flex items-center space-x-1 sm:space-x-2 text-[14px] text-[#555555] overflow-x-auto whitespace-nowrap">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#C62828] transition-colors flex items-center gap-1 font-medium"
                >
                  <OmIcon className="w-3.5 h-3.5 text-[#C62828]" />
                  <span>Home</span>
                </Link>
              </li>
              <ChevronRight className="w-3.5 h-3.5 text-[#EAEAEA] flex-shrink-0" />
              <li className="font-semibold text-[#C62828]">
                Online Puja Categories
              </li>
            </ol>
          </div>
        </nav>

        {/* 2. HERO HEADER */}
        <section className="bg-[#FFFFFF] text-[#111111] py-8 sm:py-10 border-b border-[#EAEAEA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
            <h1 className="font-sans text-[30px] leading-[38px] sm:text-[40px] sm:leading-[48px] font-bold text-[#111111] tracking-[-0.01em]">
              Online Puja Categories
            </h1>

            <p className="font-sacred text-[16px] text-[#555555] italic max-w-2xl mx-auto">
              ॥ यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः । तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥
            </p>

            <p className="text-[16px] leading-[26px] text-[#555555] max-w-3xl mx-auto">
              Select from 7 Puja categories conducted at Kashi, Ayodhya, Vrindavan, and Haridwar. Every puja includes family Gotra Sankalp, 1080p video proof on WhatsApp, and temple Prasad.
            </p>

            {/* Quick stats strip */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-[14px] text-[#111111]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>21 Verified Vedic Offerings</span>
              </span>
              <span className="flex items-center gap-1">
                <Video className="w-4 h-4 text-[#D9A441]" />
                <span>1080p Live WhatsApp Video Proof</span>
              </span>
              <span className="flex items-center gap-1">
                <Package className="w-4 h-4 text-[#D9A441]" />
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
                  className="bg-white rounded-xl border border-[#EAEAEA] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Top image banner */}
                    <div className="relative aspect-16/9 overflow-hidden bg-[#FFFFFF]">
                      <img
                        src={category.heroImage}
                        alt={category.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                      {/* Image Chips — White bg + #111111 text */}
                      {category.badge?.trim() && (
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-[#FFFFFF] px-2.5 py-0.5 rounded-[6px] border border-[#E5E5E5] text-[14px] font-semibold text-[#111111]">
                          {getCategoryIcon(category.icon, "w-3.5 h-3.5 text-[#111111]")}
                          <span>{category.badge}</span>
                        </div>
                      )}

                      {category.offeringsCount > 0 && (
                        <div className="absolute top-2.5 right-2.5 bg-[#FFFFFF] px-2.5 py-0.5 rounded-[6px] border border-[#E5E5E5] text-[14px] font-semibold text-[#111111]">
                          {category.offeringsCount} Pujas
                        </div>
                      )}

                      {category.hindiTitle?.trim() && (
                        <div className="absolute bottom-2 left-2.5 right-2.5">
                          <p className="font-devanagari text-[14px] text-white font-medium truncate drop-shadow">
                            {category.hindiTitle}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-3.5 sm:p-4 space-y-2.5">
                      <h2 className="font-sans text-base sm:text-lg font-bold text-[#111111] leading-snug group-hover:text-[#C62828] transition-colors">
                        {category.title}
                      </h2>

                      {/* Sanskrit Quote */}
                      <p className="font-devanagari text-[14px] text-[#111111]/80 italic border-l border-[#EAEAEA] pl-2 line-clamp-1">
                        {category.quote}
                      </p>

                      <p className="text-[14px] text-[#555555] line-clamp-2 leading-relaxed">
                        {category.description}
                      </p>

                      {/* Offerings previews — wrap cleanly without horizontal clipping */}
                      <div className="bg-[#FFF8DB] rounded-lg p-2.5 border border-[#E5E5E5] space-y-1.5">
                        <span className="text-[14px] font-semibold text-[#555555] block">
                          Included offerings
                        </span>
                        <ul className="text-[14px] text-[#111111] space-y-1">
                          {categoryOfferings.slice(0, 2).map((offering) => (
                            <li key={offering.id} className="flex items-start gap-1.5 leading-snug">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#111111] mt-2 shrink-0" />
                              <span>{offering.title}</span>
                            </li>
                          ))}
                          {categoryOfferings.length > 2 && (
                            <li className="text-[14px] font-semibold text-[#555555]">
                              +{categoryOfferings.length - 2} more
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Starting Dakshina & Single-Line CTA */}
                  <div className="p-3.5 sm:p-4 bg-[#FFFFFF]/80 border-t border-[#EAEAEA] space-y-2.5">
                    <div className="flex items-center justify-between text-[14px]">
                      <span className="text-[#555555] font-medium">Dakshina from:</span>
                      <span className="font-sans font-bold text-[#111111] text-sm">
                        ₹{minPrice.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/pujas/category/${category.slug}`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[14px] font-semibold text-[#555555] hover:text-[#111111] bg-white hover:bg-[#FFFFFF] border border-[#EAEAEA] rounded-lg transition-colors whitespace-nowrap shadow-2xs"
                      >
                        <span>View All {category.offeringsCount} Sevas</span>
                        <ChevronRight className="w-3 h-3 text-[#555555]" />
                      </Link>

                      <Link
                        href={`/puja-booking?category=${category.slug}&puja=${categoryOfferings[0]?.id || ""}&mode=online`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[14px] font-semibold text-[#111111] bg-[#FFD21F] hover:bg-[#D9A441] rounded-[8px] transition-all whitespace-nowrap"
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
          <div className="mt-8 bg-[#FFF8DB] rounded-xl border border-[#E5E5E5] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[8px] bg-[#FFD21F] text-[#111111] flex items-center justify-center flex-shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-[#111111] text-sm">
                  Confused About Which Puja Fits Your Kundali or Manokamna?
                </h3>
                <p className="text-[14px] text-[#555555]">
                  Speak directly with our senior Tirth Purohits for Gotra guidance.
                </p>
              </div>
            </div>
            <a
              href="tel:+919621340116"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] text-[14px] font-semibold rounded-[10px] transition-colors whitespace-nowrap"
            >
              <span>Call us: +91 96213 40116</span>
            </a>
          </div>
        </section>
      </main>

      <VedicFooter />
      <MobileStickyBar />
    </div>
  );
}
