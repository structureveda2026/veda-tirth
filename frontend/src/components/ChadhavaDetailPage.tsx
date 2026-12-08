"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import {
  CHADHAVA_OFFERINGS,
  ChadhavaOffering,
  getChadhavaTempleHindiName,
} from "@/data/chadhavaData";
import { useCart } from "@/context/CartContext";
import { PrasadItem } from "@/data/tirthData";
import {
  Home,
  MapPin,
  Flame,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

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
  const { sankalp, addToCart, updateSankalp, setIsCartOpen } = useCart();

  const [fullName, setFullName] = useState<string | null>(null);
  const [phone, setPhone] = useState<string | null>(null);
  const [gotra, setGotra] = useState<string | null>(null);
  const [gotraUnknown, setGotraUnknown] = useState<boolean | null>(null);
  const [familyMembers, setFamilyMembers] = useState<string | null>(null);
  const [sankalpPurpose, setSankalpPurpose] = useState(SANKALP_PURPOSE_OPTIONS[0]);
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

  // Derive included items strictly from offering data without inventing quantities
  const includedItems =
    offering.id === "kashi-bilva-gangajal"
      ? [
          {
            name: "Bilva Patra",
            note: "Fresh three-leaf (tripartite) Bilva Patra",
          },
          {
            name: "Gangajal",
            note: "Sacred Gangajal for Bhagwan Shiva arpan",
          },
        ]
      : offering.name
          .split(/&|,|\+/)
          .map((part) => part.replace(/\bArpan\b/i, "").trim())
          .filter(Boolean)
          .map((item) => ({
            name: item,
            note: offering.description,
          }));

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
    updateSankalp(
      "occasion",
      sankalpPurpose === SANKALP_PURPOSE_OPTIONS[0]
        ? `${offering.name} (${offering.templeName})`
        : `${offering.name} • ${sankalpPurpose}`
    );
    updateSankalp("specialPrayer", sankalpPurpose);

    addToCart(cartProduct, 1);
    setIsCartOpen(true);
    setIsSubmitting(false);
  };

  const relatedOfferings = [
    ...CHADHAVA_OFFERINGS.filter(
      (o) => o.id !== offering.id && o.destination === offering.destination
    ),
    ...CHADHAVA_OFFERINGS.filter(
      (o) => o.id !== offering.id && o.destination !== offering.destination
    ),
  ].slice(0, 3);

  const faqs = [
    {
      q: "Can I book this offering from home?",
      a: "Yes. Enter your devotee details on this page and complete your booking through the checkout drawer. No physical delivery address is required for temple offerings.",
    },
    {
      q: "What if I do not know my Gotra?",
      a: "Gotra is optional. You can check 'Gotra nahi pata (Don't know Gotra)' or leave the field blank and continue with your booking.",
    },
    {
      q: "Is there any shipping fee or courier delivery for Chadhava?",
      a: "No. This is a temple offering service, so no ₹49 shipping fee or courier address is applied. You can check your Order ID on the Track Order (/track) page or contact +91 96213 40116.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <Navbar />

      {/* 1. Breadcrumbs */}
      <div className="bg-[#FFFFFF] border-b border-[#EAEAEA] py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[14px] text-[#555555] overflow-x-auto no-scrollbar"
          >
            <Link
              href="/"
              className="hover:text-[#111111] transition flex items-center gap-1 font-medium whitespace-nowrap"
            >
              <Home className="w-3.5 h-3.5 text-[#555555]" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#555555] shrink-0" />
            <Link
              href="/chadhava"
              className="hover:text-[#111111] transition font-medium whitespace-nowrap"
            >
              Mandir Chadhava
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#555555] shrink-0" />
            <span className="text-[#111111] font-semibold truncate">{offering.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN (lg:col-span-7): Header, Inclusions, Process, FAQ */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            {/* 2. Offering Title, Hindi Title, Temple/Location, Image, Description & Price */}
            <div className="space-y-4">
              <div className="relative h-60 sm:h-72 w-full rounded-2xl overflow-hidden border border-[#EAEAEA] bg-[#FFF8DB]">
                <img
                  src={offering.image}
                  alt={offering.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-1.5 text-[14px] text-[#555555] font-normal">
                  <MapPin className="w-4 h-4 text-[#555555] shrink-0 mt-0.5" />
                  <span>
                    {offering.templeName}
                    {offering.templeLocation ? `, ${offering.templeLocation}` : ""}
                  </span>
                </div>

                <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111111] break-words">
                  {offering.name}
                </h1>

                <p className="font-devanagari text-[16px] leading-[1.6] font-medium text-[#555555] break-words">
                  {offering.hindiName}
                </p>

                <p className="text-[16px] leading-[1.6] text-[#555555] pt-1">
                  {offering.description}
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAEAEA] lg:hidden">
                  <div>
                    <span className="text-[14px] font-medium text-[#555555] block">Dakshina</span>
                    <span className="text-[20px] font-bold text-[#111111]">₹{offering.price}</span>
                  </div>
                  <button
                    type="button"
                    onClick={scrollToBookingForm}
                    className="min-h-[46px] px-5 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] text-[16px] font-semibold transition inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Flame className="w-4 h-4 text-[#111111]" />
                    <span>Book Offering – ₹{offering.price}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 3. What's included & 4. How it works */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FFFFFF] rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
                <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
                  What&apos;s included
                </h2>
                <ul className="space-y-2.5">
                  {includedItems.map((item) => (
                    <li key={item.name} className="flex items-start gap-2.5 text-[16px] leading-[1.6]">
                      <CheckCircle2 className="w-5 h-5 text-[#166534] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-[#111111]">{item.name}</span>
                        <p className="text-[14px] leading-[1.5] text-[#555555]">{item.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFF8DB]/60 rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
                <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
                  How it works
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#555555]">
                  Your devotee name, family members (if added), and optional Gotra are recorded for{" "}
                  <span className="text-[#111111] font-medium">{offering.templeName}</span>.
                </p>
                <p className="text-[14px] leading-[1.5] text-[#555555]">
                  Fixed ritual dates, priest names, and photo/video delivery timelines are not
                  configured in the current booking data. After checkout, you receive an Order ID
                  to view status on Track Order (/track).
                </p>
              </div>
            </div>

            {/* 7. FAQ */}
            <section className="bg-[#FFFFFF] rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
              <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
                Frequently asked questions
              </h2>

              <div className="divide-y divide-[#EAEAEA]">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className="py-3">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full text-left flex items-center justify-between gap-4 font-sans text-[16px] font-semibold text-[#111111] cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#555555] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#555555] shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-[14px] leading-[1.5] text-[#555555]">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN (lg:col-span-5): 5. Devotee Form & 6. Order Summary */}
          <div
            ref={formSectionRef}
            id="chadhava-booking-form"
            className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-24 min-w-0"
          >
            <form
              onSubmit={handleProceedToCheckout}
              noValidate
              className="bg-[#FFFFFF] rounded-2xl border border-[#EAEAEA] shadow-[0_2px_8px_rgba(17,17,17,0.04)] overflow-hidden"
            >
              {/* Card Header */}
              <div className="bg-[#FFF8DB] px-5 py-4 border-b border-[#EAEAEA] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[14px] font-medium text-[#555555] block">
                    Devotee sankalp details
                  </span>
                  <h2 className="font-sans text-[22px] sm:text-[24px] leading-[1.25] font-semibold text-[#111111] truncate">
                    {offering.name}
                  </h2>
                </div>
                <span className="text-[20px] font-bold text-[#111111] shrink-0">
                  ₹{offering.price}
                </span>
              </div>

              {/* Form Fields */}
              <div className="p-5 space-y-4">
                <div>
                  <label
                    htmlFor="chadhava-full-name"
                    className="block text-[14px] font-medium text-[#555555] mb-1"
                  >
                    Devotee full name <span className="text-[#C62828]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="chadhava-full-name"
                    type="text"
                    required
                    value={effectiveFullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Enter devotee full name"
                    aria-required="true"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "chadhava-name-error" : undefined}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] border border-[#EAEAEA] bg-[#FFFFFF] text-[15px] text-[#111111] placeholder:text-[#555555] focus:outline-none focus:ring-2 focus:ring-[#FFD21F] focus:border-[#111111]"
                  />
                  {errors.fullName && (
                    <p
                      id="chadhava-name-error"
                      role="alert"
                      className="mt-1 text-[14px] text-[#C62828] flex items-center gap-1"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="chadhava-phone"
                    className="block text-[14px] font-medium text-[#555555] mb-1"
                  >
                    WhatsApp / mobile number <span className="text-[#C62828]" aria-hidden="true">*</span>
                  </label>
                  <div className="flex items-stretch">
                    <span className="inline-flex items-center px-3 rounded-l-[10px] border border-r-0 border-[#EAEAEA] bg-[#FFF8DB] text-[14px] font-semibold text-[#111111] select-none">
                      +91
                    </span>
                    <input
                      id="chadhava-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      required
                      value={effectivePhone}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="10-digit Indian mobile number"
                      aria-required="true"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "chadhava-phone-error" : undefined}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-r-[10px] border border-[#EAEAEA] bg-[#FFFFFF] text-[15px] text-[#111111] placeholder:text-[#555555] focus:outline-none focus:ring-2 focus:ring-[#FFD21F] focus:border-[#111111]"
                    />
                  </div>
                  {errors.phone && (
                    <p
                      id="chadhava-phone-error"
                      role="alert"
                      className="mt-1 text-[14px] text-[#C62828] flex items-center gap-1"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <label
                      htmlFor="chadhava-gotra"
                      className="block text-[14px] font-medium text-[#555555]"
                    >
                      Gotra (Optional)
                    </label>
                  </div>
                  <input
                    id="chadhava-gotra"
                    type="text"
                    disabled={effectiveGotraUnknown}
                    value={effectiveGotraUnknown ? "" : effectiveGotra}
                    onChange={(e) => setGotra(e.target.value)}
                    placeholder={effectiveGotraUnknown ? "Gotra nahi pata selected" : "Enter Gotra (optional)"}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] border border-[#EAEAEA] bg-[#FFFFFF] disabled:bg-[#F5F5F5] disabled:text-[#555555] text-[15px] text-[#111111] placeholder:text-[#555555] focus:outline-none focus:ring-2 focus:ring-[#FFD21F] focus:border-[#111111]"
                  />
                  <label className="mt-2 inline-flex items-center gap-2 text-[14px] text-[#555555] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={effectiveGotraUnknown}
                      onChange={(e) => {
                        setGotraUnknown(e.target.checked);
                        if (e.target.checked) setGotra("");
                      }}
                      className="w-4 h-4 accent-[#111111] rounded cursor-pointer"
                    />
                    <span>Gotra nahi pata (Don&apos;t know Gotra)</span>
                  </label>
                </div>

                <div>
                  <label
                    htmlFor="chadhava-family"
                    className="block text-[14px] font-medium text-[#555555] mb-1"
                  >
                    Family members&apos; names (Optional)
                  </label>
                  <input
                    id="chadhava-family"
                    type="text"
                    value={effectiveFamilyMembers}
                    onChange={(e) => setFamilyMembers(e.target.value)}
                    placeholder="e.g. Rajesh, Sunita (optional)"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] border border-[#EAEAEA] bg-[#FFFFFF] text-[15px] text-[#111111] placeholder:text-[#555555] focus:outline-none focus:ring-2 focus:ring-[#FFD21F] focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="chadhava-purpose"
                    className="block text-[14px] font-medium text-[#555555] mb-1"
                  >
                    Sankalp purpose (Optional)
                  </label>
                  <select
                    id="chadhava-purpose"
                    value={sankalpPurpose}
                    onChange={(e) => setSankalpPurpose(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] border border-[#EAEAEA] bg-[#FFFFFF] text-[15px] text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#FFD21F] focus:border-[#111111] cursor-pointer"
                  >
                    {SANKALP_PURPOSE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 6. Order Summary Box */}
                <div className="pt-3 border-t border-[#EAEAEA] space-y-2">
                  <div className="flex items-start justify-between gap-3 text-[14px]">
                    <span className="text-[#555555]">{offering.name}</span>
                    <span className="font-semibold text-[#111111] shrink-0">₹{offering.price}</span>
                  </div>
                  <div className="flex items-center justify-between text-[14px] text-[#555555]">
                    <span>Courier / shipping (Temple offering)</span>
                    <span className="font-medium text-[#166534] shrink-0">₹0 (Not applicable)</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#EAEAEA]">
                    <span className="text-[16px] font-semibold text-[#111111]">Total</span>
                    <span className="text-[20px] font-bold text-[#111111]">₹{offering.price}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] px-5 py-3 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] text-[16px] font-semibold transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                >
                  <span>{isSubmitting ? "Opening checkout..." : "Continue to checkout"}</span>
                  <ArrowRight className="w-4 h-4 text-[#111111]" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* 8. Related Offerings */}
        {relatedOfferings.length > 0 && (
          <section className="mt-8 pt-6 border-t border-[#EAEAEA] space-y-4">
            <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
              Related offerings
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedOfferings.map((item) => (
                <Link
                  key={item.id}
                  href={`/chadhava/${item.id}`}
                  className="group bg-[#FFFFFF] rounded-xl border border-[#EAEAEA] hover:border-[#D9A441] p-4 flex items-center gap-3.5 transition"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover border border-[#EAEAEA] shrink-0"
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <h3 className="font-sans text-[16px] leading-[1.35] font-semibold text-[#111111] group-hover:text-[#C62828] transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-[14px] text-[#555555] truncate">{item.templeName}</p>
                    <span className="text-[16px] font-bold text-[#111111] block">₹{item.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}
