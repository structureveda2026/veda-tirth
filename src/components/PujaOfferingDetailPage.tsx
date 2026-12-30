"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PujaEnquiryLink, useOpenPujaEnquiry, usePujaEnquiryReady } from "@/components/PujaEnquiryProvider";
import {
  ArrowRight,
  Check,
  Clock,
  Flame,
  MapPin,
  Package,
  Phone,
  Share2,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import {
  PujaOffering,
  getCategoryBySlug,
  getPujaById,
  getPackagePrice,
} from "@/data/pujaData";
import { usePujas } from "@/hooks/usePujas";
import { getChadhavaByDestination } from "@/data/chadhavaData";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  EmptyState,
  FAQAccordion,
  FAQItem,
  StickyCTA,
  VedaBadge,
  formatINR,
} from "@/components/page";
import { PujaCard } from "@/components/puja/PujaCard";

interface PujaOfferingDetailPageProps {
  offering?: PujaOffering;
  id?: string;
  slug?: string;
}

const DESTINATION_NAMES: Record<string, string> = {
  kashi: "Kashi (Varanasi), Uttar Pradesh",
  ayodhya: "Ayodhya Dham, Uttar Pradesh",
  vrindavan: "Vrindavan Dham, Uttar Pradesh",
  haridwar: "Haridwar, Uttarakhand",
};

const PROCESS_STEPS = [
  { step: "1", title: "Gotra Sankalp", desc: "Share your family names and Gotra during booking." },
  { step: "2", title: "Sanctum Ritual", desc: "Initiated temple Acharyas perform the puja in your name." },
  { step: "3", title: "HD Video Proof", desc: "Receive your personalized Sankalp & Aarti video on WhatsApp." },
  { step: "4", title: "Prasad Delivery", desc: "Consecrated temple prasad is vacuum-sealed and shipped home." },
];

export default function PujaOfferingDetailPage(props: PujaOfferingDetailPageProps) {
  const openPujaEnquiry = useOpenPujaEnquiry();
  const isPujaEnquiryReady = usePujaEnquiryReady();
  const { pujas: allPujas, isLoading } = usePujas();

  const targetSlug = props.slug || props.id;
  const offering =
    props.offering ||
    (props.slug ? getPujaById(props.slug) : undefined) ||
    (props.id ? getPujaById(props.id) : undefined) ||
    (targetSlug ? allPujas.find((item) => item.slug === targetSlug || item.id === targetSlug) : undefined);

  const cheapestPackage =
    offering?.packages && offering.packages.length > 0
      ? offering.packages.reduce((min, pkg) =>
          getPackagePrice(pkg, "online") < getPackagePrice(min, "online") ? pkg : min
        )
      : undefined;

  const defaultPackage = offering
    ? cheapestPackage || {
        id: "individual",
        name: "Single Devotee Seva",
        price: offering.startingPrice || offering.onlinePrice,
        description: "A puja booking for one devotee.",
        features: [],
      }
    : { id: "individual", name: "Single Devotee Seva", price: 501, description: "", features: [] };

  const [selectedPackageId, setSelectedPackageId] = useState<string>(defaultPackage.id);
  const [selectedMode, setSelectedMode] = useState<"online" | "in-person">("online");
  const [selectedChadhavaIds, setSelectedChadhavaIds] = useState<string[]>([]);

  if (!offering && isLoading) {
    return (
      <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12]">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <p className="text-sm font-medium text-[#5A4634]">Loading puja details…</p>
        </div>
        <VedicFooter />
      </main>
    );
  }

  if (!offering) {
    return (
      <main className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12]">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <EmptyState
            icon={Flame}
            title="Puja Offering Not Found"
            description="The requested Vedic puja could not be found or is currently unavailable."
            actionLabel="Browse All Pujas"
            actionHref="/all-pujas"
          />
        </div>
        <VedicFooter />

      </main>
    );
  }

  const category = getCategoryBySlug(offering.categorySlug);
  const selectedPackage =
    offering.packages?.find((p) => p.id === selectedPackageId) || defaultPackage;
  const templeChadhava = getChadhavaByDestination(offering.destination);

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

  const currentPrice = getPackagePrice(selectedPackage, selectedMode) + chadhavaTotal;

  const chadhavaQuery =
    selectedChadhavaIds.length > 0
      ? `&chadhava=${encodeURIComponent(selectedChadhavaIds.join(","))}`
      : "";
  const bookingHref = `/puja-booking?puja=${offering.id}&mode=${selectedMode}&package=${selectedPackage.id}${chadhavaQuery}`;

  const relatedOfferings = allPujas.filter(
    (p) =>
      p.id !== offering.id &&
      (p.categorySlug === offering.categorySlug || p.destination === offering.destination)
  ).slice(0, 3);

  const faqs: FAQItem[] = (offering.faqs && offering.faqs.length > 0
    ? offering.faqs
    : [
        {
          question: `How is ${offering.title} performed online?`,
          answer: `Temple Acharyas at ${offering.temple} perform the ritual in your family Gotra and names. You receive a personalized HD video on WhatsApp within 2–4 hours, followed by consecrated prasad delivery.`,
        },
        {
          question: "What details do I need to share for Sankalp?",
          answer:
            "You only need the devotee names, family Gotra (if known — Kashyap Gotra is used otherwise), and your delivery address for prasad.",
        },
      ]
  ).map((f) => ({
    question: "q" in f ? f.q : f.question,
    answer: "a" in f ? f.a : f.answer,
  }));

  const handleShare = async () => {
    if (typeof window !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: offering.title,
          text: `Book ${offering.title} at ${offering.temple} on Veda Structure.`,
          url: window.location.href,
        });
      } catch {
        // User dismissed share
      }
    } else if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      toast.success("Puja link copied to clipboard");
    }
  };

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Pujas", href: "/all-pujas" },
    ...(category ? [{ label: category.title, href: `/pujas/category/${category.slug}` }] : []),
    { label: offering.title, href: `/pujas/${offering.slug || offering.id}` },
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: offering.title,
    description: offering.description,
    image: `https://vedatirth.com${offering.image}`,
    brand: { "@type": "Brand", name: "Veda Structure" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: currentPrice,
      availability: "https://schema.org/InStock",
      url: `https://vedatirth.com/pujas/${offering.slug || offering.id}`,
    },
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12] pb-24 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Navbar />

      <PageHero
        title={offering.title}
        hindiEyebrow={offering.hindiTitle}
        description={offering.description}
        breadcrumbs={breadcrumbs}
        meta={
          <>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {offering.temple}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" aria-hidden="true" />
              {offering.duration}
            </span>
            {offering.includesPrasad && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Package className="w-4 h-4" aria-hidden="true" />
                  Prasad Included
                </span>
              </>
            )}
          </>
        }
      />

      {/* Main Detail & Booking Configurator */}
      <SectionShell>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Image, Mode, Packages, Chadhava Add-ons */}
          <div className="lg:col-span-7 space-y-8 min-w-0 scroll-mt-24">
            <div className="relative h-36 sm:h-56 rounded-2xl overflow-hidden border border-[#EBD7B0] bg-[#FBEFD6] shadow-[0_6px_20px_rgba(126,15,21,0.08)]">
              <Image
                src={offering.image}
                alt={`${offering.title} at ${offering.temple}`}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share this puja"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#FFF9EF]/95 border border-[#E3D3B3] flex items-center justify-center text-[#7E0F15] hover:bg-[#FBEFD6] transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Participation Mode */}
            <div className="space-y-3">
              <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                How will you participate?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    {
                      id: "online" as const,
                      title: "Online Sankalp",
                      desc: "Performed in your name with WhatsApp HD video & prasad.",
                    },
                    {
                      id: "in-person" as const,
                      title: "In-Person at Temple",
                      desc: "Attend personally at the mandir with pandit coordination.",
                    },
                  ] as const
                ).map((mode) => {
                  const active = selectedMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedMode(mode.id)}
                      className={`p-4 rounded-2xl border text-left transition-colors ${
                        active
                          ? "border-[#7E0F15] bg-[#FBEFD6]"
                          : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-veda-serif text-base font-bold text-[#2A1A12]">
                          {mode.title}
                        </span>
                        {active && <VedaBadge tone="maroon">Selected</VedaBadge>}
                      </div>
                      <p className="mt-1 text-sm text-[#6B5A4A]">{mode.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selectable Packages */}
            {offering.packages && offering.packages.length > 0 && (
              <div id="packages" className="space-y-3 scroll-mt-24">
                <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                  Choose a package
                </h2>
                <div className="space-y-3">
                  {offering.packages.map((pkg) => {
                    const active = pkg.id === selectedPackage.id;
                    const price = getPackagePrice(pkg, selectedMode);
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedPackageId(pkg.id)}
                        className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition-colors ${
                          active
                            ? "border-[#7E0F15] bg-[#FBEFD6]"
                            : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12]">
                                {pkg.name}
                              </h3>
                              {pkg.recommended && <VedaBadge tone="gold">Most Chosen</VedaBadge>}
                            </div>
                            <p className="mt-1 text-sm text-[#6B5A4A]">{pkg.description}</p>
                          </div>
                          <span className="text-lg font-bold text-[#7E0F15] tabular-nums shrink-0">
                            {formatINR(price)}
                          </span>
                        </div>
                        {pkg.features && pkg.features.length > 0 && (
                          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-3 border-t border-[#F1DDBB]">
                            {pkg.features.map((feat) => (
                              <li key={feat} className="flex items-center gap-1.5 text-sm text-[#2A1A12]">
                                <Check className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Chadhava Add-ons */}
            {templeChadhava.length > 0 && (
              <div id="chadhava" className="space-y-3 scroll-mt-24">
                <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                  Add temple Chadhava (optional)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {templeChadhava.slice(0, 4).map((item) => {
                    const checked = selectedChadhavaIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleChadhava(item.id)}
                        className={`p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors ${
                          checked
                            ? "border-[#7E0F15] bg-[#FBEFD6]"
                            : "border-[#E3D3B3] bg-white hover:border-[#B8893A]"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#2A1A12] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#6B5A4A] tabular-nums">
                            +{formatINR(item.price)}
                          </p>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                            checked
                              ? "bg-[#7E0F15] border-[#7E0F15] text-white"
                              : "border-[#E3D3B3] bg-white"
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Benefits */}
            {offering.benefits && offering.benefits.length > 0 && (
              <div className="rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-5 space-y-3">
                <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                  Spiritual Benefits
                </h2>
                <ul className="space-y-2">
                  {offering.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-[#2A1A12]">
                      <Sparkles className="w-4 h-4 text-[#B8893A] shrink-0 mt-1" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {/* Key Facts Summary (GEO-friendly plain HTML) */}
            <div id="overview" className="scroll-mt-24 rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 space-y-3 shadow-[0_6px_20px_rgba(126,15,21,0.05)]">
              <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                About {offering.title}
              </h2>
              <p className="text-sm text-[#2A1A12] leading-relaxed max-w-prose">
                {offering.title} ({offering.hindiTitle}) is performed at {offering.temple} in{" "}
                {DESTINATION_NAMES[offering.destination] || offering.destination} by initiated
                Vedic Acharyas. The ritual takes approximately {offering.duration} and is conducted
                in your family&apos;s Gotra and names.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center gap-2 text-sm font-medium text-[#2A1A12]">
                  <ShieldCheck className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
                  <span>Gotra Sankalp</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-[#2A1A12]">
                  <Video className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
                  <span>WhatsApp HD Video</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-[#2A1A12]">
                  <Package className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
                  <span>Consecrated Prasad</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Booking Summary (Desktop) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-6 shadow-[0_6px_24px_rgba(61,10,10,0.06)] space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#B8893A]">
                  Booking Summary
                </p>
                <h3 className="font-veda-serif text-xl font-bold text-[#2A1A12] mt-1">
                  {offering.title}
                </h3>
                <p className="text-sm text-[#6B5A4A] mt-0.5">{offering.temple}</p>
              </div>

              <div className="space-y-2.5 py-4 border-y border-[#F1DDBB] text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-[#6B5A4A]">Mode</span>
                  <span className="font-semibold text-[#2A1A12] capitalize">
                    {selectedMode === "in-person" ? "In-Person" : "Online Sankalp"}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6B5A4A]">Package</span>
                  <span className="font-semibold text-[#2A1A12] text-right">
                    {selectedPackage.name}
                  </span>
                </div>
                {chadhavaTotal > 0 && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6B5A4A]">
                      Chadhava ({selectedChadhavaIds.length})
                    </span>
                    <span className="font-semibold text-[#2A1A12] tabular-nums">
                      {formatINR(chadhavaTotal)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-baseline gap-2 pt-2 border-t border-[#F1DDBB]">
                  <span className="font-semibold text-[#2A1A12]">Total Dakshina</span>
                  <span className="text-2xl font-bold text-[#7E0F15] tabular-nums">
                    {formatINR(currentPrice)}
                  </span>
                </div>
              </div>

              <PujaEnquiryLink pujaSlug={offering.slug}
                href={bookingHref}
                className="w-full min-h-[48px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-base font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Continue to booking</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </PujaEnquiryLink>

              <a
                href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
                className="w-full min-h-[44px] px-4 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Need guidance? {SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>
          </aside>
        </div>
      </SectionShell>

      {/* Process Timeline */}
      <SectionShell tint>
        <OrnateHeading
          title="How Your Puja Happens"
          subtitle="From Sankalp to WhatsApp video and home prasad delivery."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="rounded-2xl border border-[#E3D3B3] bg-[#FFF9EF] p-5">
              <span className="inline-flex w-8 h-8 rounded-full bg-[#7E0F15] text-white text-sm font-bold items-center justify-center">
                {item.step}
              </span>
              <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12] mt-3">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-[#6B5A4A] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* FAQs */}
      <SectionShell>
        <OrnateHeading title="Frequently Asked Questions" />
        <div className="max-w-3xl">
          <FAQAccordion items={faqs} includeJsonLd />
        </div>
      </SectionShell>

      {/* Related Pujas */}
      {relatedOfferings.length > 0 && (
        <SectionShell tint>
          <OrnateHeading
            title="Related Temple Pujas"
            action={{ href: "/all-pujas", label: "All Pujas" }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {relatedOfferings.map((puja) => (
              <PujaCard key={puja.id} puja={puja} />
            ))}
          </div>
        </SectionShell>
      )}

      <StickyCTA
        label="Continue to booking"
        disabled={!isPujaEnquiryReady}
        price={currentPrice}
        priceLabel={selectedPackage.name}
        onAction={() => openPujaEnquiry(offering.slug)}
      />

      <VedicFooter />

    </main>
  );
}
