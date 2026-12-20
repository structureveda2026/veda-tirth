import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { PUJA_CATEGORIES, ALL_PUJAS } from "@/data/pujaData";
import { PageHero, SectionShell, OrnateHeading, VedaBadge, cardBase } from "@/components/page";

export const metadata: Metadata = {
  title: "Online Puja Categories | VedaTirth",
  description:
    "Explore sacred Vedic Puja categories across Kashi, Ayodhya, Vrindavan, and Haridwar with Gotra Sankalp, video proof, and prasad.",
  alternates: {
    canonical: "https://vedatirth.com/pujas/category",
  },
  openGraph: {
    title: "Online Puja Categories | VedaTirth",
    description:
      "Daily Puja, Abhishek, Aarti & Havan, Gotra Sankalp, Dosh Nivaran, Pind Daan, and Festival Pujas.",
    url: "https://vedatirth.com/pujas/category",
    siteName: "VedaTirth",
    locale: "en_IN",
    type: "website",
  },
};

export default function PujaCategoriesIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "VedaTirth Online Puja Categories",
    url: "https://vedatirth.com/pujas/category",
    description:
      "Explore all sacred Vedic Puja categories across Kashi, Ayodhya, Vrindavan, and Haridwar.",
    hasPart: PUJA_CATEGORIES.map((cat) => ({
      "@type": "WebPage",
      name: cat.title,
      url: `https://vedatirth.com/pujas/category/${cat.slug}`,
      description: cat.description,
    })),
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <PageHero
        title="Puja Categories by Purpose"
        hindiEyebrow="॥ पूजा श्रेणियां ॥"
        description="Choose a ritual category based on your family sankalp, dosh nivaran, or auspicious festival."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pujas", href: "/all-pujas" },
          { label: "Categories", href: "/pujas/category" },
        ]}
        imageSrc="/banner_puja_hero.jpg"
        imageAlt="Vedic Puja Categories"
        primaryCta={{ label: "Browse All Pujas", href: "/all-pujas" }}
      />

      <SectionShell className="flex-1">
        <OrnateHeading
          title="All Sacred Categories"
          subtitle="Select a category to view available temple pujas and packages."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {PUJA_CATEGORIES.map((cat) => {
            const count = ALL_PUJAS.filter(
              (p) => p.categorySlug === cat.slug || p.category === cat.slug
            ).length;
            return (
              <Link
                key={cat.id}
                href={`/pujas/category/${cat.slug}`}
                className={`${cardBase} bg-white overflow-hidden flex flex-col group`}
              >
                <div className="relative aspect-[16/10] bg-[#FBEFD6] overflow-hidden">
                  <img
                    src={cat.heroImage}
                    alt={`${cat.title} — ${cat.hindiTitle}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <VedaBadge tone="parchment">{count} Pujas</VedaBadge>
                  </div>
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="font-devanagari text-sm font-semibold text-[#B8893A]">
                      {cat.hindiTitle}
                    </p>
                    <h3 className="font-veda-serif text-lg md:text-xl font-bold text-[#2A1A12] group-hover:text-[#7E0F15] transition-colors mt-0.5">
                      {cat.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#6B5A4A] leading-relaxed line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7E0F15] group-hover:underline underline-offset-4">
                    View Pujas
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
