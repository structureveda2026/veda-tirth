"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, MapPin, ShieldCheck, Video } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import {
  CHADHAVA_OFFERINGS,
  ChadhavaOffering,
  getChadhavaTempleHindiName,
} from "@/data/chadhavaData";
import { useCart } from "@/context/CartContext";
import { PrasadItem } from "@/data/tirthData";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  FormField,
  FAQAccordion,
  FAQItem,
  StickyCTA,
  VedaBadge,
  formatINR,
  inputBaseClass,
  cardBase,
} from "@/components/page";

interface ChadhavaDetailPageProps {
  offering: ChadhavaOffering;
}

const SANKALP_PURPOSE_OPTIONS = [
  "None / General Offering",
  "Family Health & Peace",
  "Prosperity & Career",
  "Spiritual Growth",
];

export default function ChadhavaDetailPage({ offering }: ChadhavaDetailPageProps) {
  const { sankalp, addToCart, updateSankalp } = useCart();

  const [fullName, setFullName] = useState<string | null>(null);
  const [phone, setPhone] = useState<string | null>(null);
  const [gotra, setGotra] = useState<string | null>(null);
  const [gotraUnknown, setGotraUnknown] = useState<boolean | null>(null);
  const [familyMembers, setFamilyMembers] = useState<string | null>(null);
  const [sankalpPurpose, setSankalpPurpose] = useState(SANKALP_PURPOSE_OPTIONS[0]);
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formSectionRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const effectiveFullName = fullName ?? sankalp.devoteeName ?? "";
  const effectivePhone = phone ?? sankalp.phone ?? "";
  const effectiveGotraUnknown = gotraUnknown ?? (sankalp.gotra === "Gotra nahi pata");
  const effectiveGotra = gotra ?? (sankalp.gotra === "Gotra nahi pata" ? "" : sankalp.gotra ?? "");
  const effectiveFamilyMembers = familyMembers ?? sankalp.familyMembers ?? "";

  const scrollToBookingForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const includedItems =
    offering.id === "kashi-bilva-gangajal"
      ? [
          { name: "Bilva Patra", note: "Fresh three-leaf (tripartite) Bilva Patra" },
          { name: "Gangajal", note: "Sacred Gangajal for Bhagwan Shiva arpan" },
        ]
      : offering.name
          .split(/&|,|\+/)
          .map((part) => part.replace(/\bArpan\b/i, "").trim())
          .filter(Boolean)
          .map((item) => ({ name: item, note: offering.description }));

  const handleProceedToCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; phone?: string } = {};

    if (!effectiveFullName.trim() || effectiveFullName.trim().length < 2) {
      nextErrors.fullName = "Please enter the devotee's full name (at least 2 characters).";
    }

    const digits = effectivePhone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      nextErrors.phone = "Please enter a valid 10-digit Indian mobile number starting with 6–9.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const resolvedGotra = effectiveGotraUnknown ? "Gotra nahi pata" : effectiveGotra.trim();

    const cartProduct: PrasadItem = {
      id: `chadhava-${offering.id}`,
      slug: offering.id,
      name: offering.name,
      hindiName: offering.hindiName,
      destination: offering.destination,
      templeName: offering.templeName,
      hindiTempleName: getChadhavaTempleHindiName(offering),
      price: offering.price,
      originalPrice: offering.price,
      packageWeight: "Temple Offering",
      shelfLifeDays: 0,
      shortDesc: offering.description,
      longDesc: offering.description,
      images: [offering.image],
      inclusions: includedItems.map((i) => ({
        icon: "flame",
        title: i.name,
        desc: i.note,
      })),
      spiritualSignificance: offering.description,
      sourcingDetails: offering.templeName,
      rating: 0,
      reviewCount: 0,
      inStock: true,
      itemType: "chadhava",
    };

    updateSankalp("devoteeName", effectiveFullName.trim());
    updateSankalp("phone", digits);
    updateSankalp("gotra", resolvedGotra);
    updateSankalp("familyMembers", effectiveFamilyMembers.trim());
    updateSankalp("occasion", sankalpPurpose);

    addToCart(cartProduct, 1);
    setIsSubmitting(false);
  };

  const relatedOfferings = CHADHAVA_OFFERINGS.filter(
    (c) => c.id !== offering.id && c.destination === offering.destination
  ).slice(0, 3);

  const faqs: FAQItem[] = [
    {
      question: `How is ${offering.name} offered at ${offering.templeName}?`,
      answer: `Our temple pandit offers ${offering.name} at ${offering.templeName} while reciting your name and Gotra. A short darshan/offering video is shared on your WhatsApp number.`,
    },
    {
      question: "What if I do not know my family Gotra?",
      answer: "Select 'Gotra nahi pata' and the Archaka will perform the Sankalp in Kashyap Gotra.",
    },
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: offering.name,
    description: offering.description,
    image: `https://vedatirth.com${offering.image}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: offering.price,
      availability: "https://schema.org/InStock",
      url: `https://vedatirth.com/chadhava/${offering.id}`,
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
        title={offering.name}
        hindiEyebrow={offering.hindiName}
        description={offering.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Chadhava", href: "/chadhava" },
          { label: offering.name, href: `/chadhava/${offering.id}` },
        ]}
        meta={
          <>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {offering.templeName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{formatINR(offering.price)}</span>
          </>
        }
      />

      <SectionShell>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Image & Offering Details */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <div className="relative aspect-[2/1] lg:aspect-[16/10] rounded-2xl overflow-hidden border border-[#EBD7B0] bg-[#FBEFD6] shadow-[0_6px_20px_rgba(126,15,21,0.08)]">
              <Image
                src={offering.image}
                alt={`${offering.name} at ${offering.templeName}`}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <div className="absolute top-3 left-3">
                <VedaBadge tone="parchment">{offering.deityName || offering.category}</VedaBadge>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 space-y-3 shadow-[0_6px_20px_rgba(126,15,21,0.05)]">
              <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                What Is Offered
              </h2>
              <ul className="space-y-2.5">
                {includedItems.map((item) => (
                  <li key={item.name} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-[#7E0F15] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#2A1A12]">{item.name}</p>
                      <p className="text-sm text-[#6B5A4A]">{item.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#F1DDBB] text-sm font-medium text-[#2A1A12]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
                  <span>Offered in your family Gotra</span>
                </div>
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
                  <span>Video proof on WhatsApp</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sankalp Form */}
          <div ref={formSectionRef} className="lg:col-span-5 lg:sticky lg:top-24">
            <form
              onSubmit={handleProceedToCheckout}
              className="rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-5 sm:p-6 shadow-[0_6px_24px_rgba(61,10,10,0.06)] space-y-4"
            >
              <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#F1DDBB]">
                <div>
                  <h2 className="font-veda-serif text-xl font-bold text-[#7E0F15]">
                    Sankalp Details
                  </h2>
                  <p className="text-sm text-[#6B5A4A]">For temple offering in your name</p>
                </div>
                <span className="text-2xl font-bold text-[#7E0F15] tabular-nums">
                  {formatINR(offering.price)}
                </span>
              </div>

              <FormField
                id="chadhava-fullName"
                label="Devotee Full Name"
                required
                error={errors.fullName}
              >
                <input
                  ref={nameInputRef}
                  id="chadhava-fullName"
                  type="text"
                  autoComplete="name"
                  value={effectiveFullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter full name"
                  className={inputBaseClass}
                />
              </FormField>

              <FormField
                id="chadhava-phone"
                label="WhatsApp Number"
                required
                error={errors.phone}
              >
                <input
                  id="chadhava-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={effectivePhone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className={inputBaseClass}
                />
              </FormField>

              <FormField id="chadhava-gotra" label="Family Gotra (Optional)">
                <input
                  id="chadhava-gotra"
                  type="text"
                  disabled={effectiveGotraUnknown}
                  value={effectiveGotra}
                  onChange={(e) => setGotra(e.target.value)}
                  placeholder="e.g. Kashyap, Bharadwaj"
                  className={inputBaseClass}
                />
                <label className="mt-1.5 flex items-center gap-2.5 min-h-[44px] py-1.5 text-[13px] text-[#5A4634] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={effectiveGotraUnknown}
                    onChange={(e) => setGotraUnknown(e.target.checked)}
                    className="w-5 h-5 shrink-0 accent-[#7E0F15] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                  />
                  <span>Gotra nahi pata (Use Kashyap Gotra)</span>
                </label>
              </FormField>

              <FormField id="chadhava-family" label="Family Members (Optional)">
                <input
                  id="chadhava-family"
                  type="text"
                  value={effectiveFamilyMembers}
                  onChange={(e) => setFamilyMembers(e.target.value)}
                  placeholder="Names separated by commas"
                  className={inputBaseClass}
                />
              </FormField>

              <FormField id="chadhava-purpose" label="Sankalp Purpose">
                <select
                  id="chadhava-purpose"
                  value={sankalpPurpose}
                  onChange={(e) => setSankalpPurpose(e.target.value)}
                  className={inputBaseClass}
                >
                  {SANKALP_PURPOSE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </FormField>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] disabled:opacity-60 text-white text-base font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>{isSubmitting ? "Adding..." : `Offer Chadhava · ${formatINR(offering.price)}`}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </SectionShell>

      {/* FAQs */}
      <SectionShell tint>
        <OrnateHeading title="Frequently Asked Questions" />
        <div className="max-w-3xl">
          <FAQAccordion items={faqs} includeJsonLd />
        </div>
      </SectionShell>

      {/* Related Chadhava */}
      {relatedOfferings.length > 0 && (
        <SectionShell>
          <OrnateHeading
            title={`More Chadhava at ${offering.templeName}`}
            action={{ href: "/chadhava", label: "All Chadhava" }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            {relatedOfferings.map((item) => (
              <Link
                key={item.id}
                href={`/chadhava/${item.id}`}
                className={`${cardBase} overflow-hidden flex flex-col group`}
              >
                <div className="relative aspect-[16/10] bg-[#FBEFD6] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300 motion-reduce:transform-none"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <h3 className="font-veda-serif text-base font-bold text-[#2A1A12] group-hover:text-[#7E0F15] truncate">
                    {item.name}
                  </h3>
                  <span className="text-sm font-bold text-[#7E0F15] tabular-nums shrink-0">
                    {formatINR(item.price)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </SectionShell>
      )}

      <StickyCTA
        label="Enter Sankalp details"
        price={offering.price}
        priceLabel="Offering Dakshina"
        onAction={scrollToBookingForm}
      />

      <VedicFooter />

    </main>
  );
}
