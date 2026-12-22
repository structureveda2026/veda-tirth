"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Clock,
  MapPin,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { useCart } from "@/context/CartContext";
import { PrasadItem, DESTINATIONS } from "@/data/tirthData";
import { usePrasadProducts } from "@/hooks/usePrasadProducts";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  FAQAccordion,
  FAQItem,
  StickyCTA,
  VedaBadge,
  formatINR,
  inputBaseClass,
  cardBase,
} from "@/components/page";

interface PrasadDetailPageProps {
  product: PrasadItem;
}

export default function PrasadDetailPage({ product }: PrasadDetailPageProps) {
  const {
    addToCart,
    pincode,
    pincodeCity,
    deliveryDays,
    isServiceable,
    checkPincode,
  } = useCart();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincodeInput, setPincodeInput] = useState(pincode || "");
  const [pincodeError, setPincodeError] = useState("");
  const [isAdded, setIsAdded] = useState(false);

  const destinationInfo = DESTINATIONS.find((d) => d.id === product.destination);
  const { products: allPrasadProducts } = usePrasadProducts();
  const relatedProducts = allPrasadProducts.filter((p) => p.slug !== product.slug).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  const handleExpressOrder = () => {
    addToCart(product, quantity);
  };

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[1-9]\d{5}$/.test(pincodeInput.trim())) {
      setPincodeError("Enter a valid 6-digit delivery PIN.");
      return;
    }
    setPincodeError("");
    checkPincode(pincodeInput.trim());
  };

  const faqs: FAQItem[] = [
    {
      question: `Is this prasad sourced from ${product.templeName}?`,
      answer: `Yes. Every box is sourced directly from ${product.templeName} through initiated temple archakas and packed under Satvik protocols.`,
    },
    {
      question: "How long does the prasad stay fresh?",
      answer: `Perishable items are vacuum-sealed with oxygen absorbers and remain fresh for up to ${product.shelfLifeDays} days without artificial preservatives.`,
    },
    {
      question: "How is delivery tracked?",
      answer: `Boxes ship via express courier. Tracking details are shared via WhatsApp and SMS once dispatched (${destinationInfo?.name || "Tirth Dham"}).`,
    },
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: `https://vedatirth.com${product.images[0]}`,
    description: product.longDesc,
    sku: product.id,
    brand: { "@type": "Brand", name: product.templeName },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12] pb-24 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Navbar />

      <PageHero
        title={product.name}
        hindiEyebrow={product.hindiName}
        description={product.shortDesc}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Prasad", href: "/prasad" },
          { label: product.name, href: `/prasad/${product.slug}` },
        ]}
        meta={
          <>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {product.templeName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{product.packageWeight}</span>
          </>
        }
      />

      <SectionShell>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-[2/1] lg:aspect-[4/3] rounded-2xl overflow-hidden border border-[#E3D3B3] bg-[#FBEFD6]">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={`${product.name} from ${product.templeName}`}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto veda-noscroll">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`w-20 h-16 rounded-2xl overflow-hidden border-2 shrink-0 ${
                      selectedImageIndex === idx ? "border-[#7E0F15]" : "border-[#E3D3B3]"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Buy Box */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 space-y-5 shadow-[0_8px_24px_rgba(126,15,21,0.06)]">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold text-[#7E0F15] tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-base text-[#6B5A4A] line-through tabular-nums">
                      {formatINR(product.originalPrice)}
                    </span>
                  )}
                </div>
                <VedaBadge tone={product.inStock ? "success" : "danger"}>
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </VedaBadge>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm py-3 border-y border-[#F1DDBB]">
                <div className="flex items-center gap-2 text-[#2A1A12]">
                  <Package className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
                  <span>Weight: {product.packageWeight}</span>
                </div>
                <div className="flex items-center gap-2 text-[#2A1A12]">
                  <Clock className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
                  <span>Shelf life: {product.shelfLifeDays} days</span>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-[#2A1A12]">Quantity</span>
                <div className="inline-flex items-center rounded-full border border-[#E3D3B3] bg-[#FFF9EF]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-11 inline-flex items-center justify-center text-[#7E0F15]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-bold text-[#2A1A12] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-11 inline-flex items-center justify-center text-[#7E0F15]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Pincode Check */}
              <form onSubmit={handlePincodeSubmit} className="pt-3 border-t border-[#F1DDBB] space-y-2">
                <label htmlFor="detail-pincode" className="block text-sm font-semibold text-[#2A1A12]">
                  Check Delivery Pincode
                </label>
                <div className="flex gap-2">
                  <input
                    id="detail-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincodeInput}
                    onChange={(e) => {
                      setPincodeInput(e.target.value.replace(/\D/g, ""));
                      setPincodeError("");
                    }}
                    aria-invalid={Boolean(pincodeError)}
                    aria-describedby="detail-pincode-status"
                    placeholder="Enter 6-digit PIN"
                    className={inputBaseClass}
                  />
                  <button
                    type="submit"
                    className="shrink-0 min-h-[44px] px-5 rounded-full bg-[#FBEFD6] border border-[#E3D3B3] hover:border-[#B8893A] text-sm font-semibold text-[#7E0F15]"
                  >
                    Check
                  </button>
                </div>
                <div id="detail-pincode-status" role="status" className="text-sm">
                  {pincodeError ? (
                    <p className="font-medium text-[#991B1B]">{pincodeError}</p>
                  ) : pincode === pincodeInput && isServiceable === true ? (
                    <p className="font-medium text-[#166534] flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Estimated delivery {pincodeCity ? `to ${pincodeCity} ` : ""}in {deliveryDays || "3–5 days"}</span>
                    </p>
                  ) : pincode === pincodeInput && isServiceable === false ? (
                    <p className="font-medium text-[#991B1B]">Delivery is unavailable for this PIN.</p>
                  ) : null}
                </div>
              </form>

              {/* CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="min-h-[48px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  {isAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                  <span>{isAdded ? "Added to Cart" : "Add to Cart"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleExpressOrder}
                  disabled={!product.inStock}
                  className="min-h-[48px] px-5 rounded-full border border-[#7E0F15] bg-[#FFF9EF] hover:bg-[#FBEFD6] disabled:opacity-50 text-[#7E0F15] text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Description & Inclusions */}
      <SectionShell tint>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-6 space-y-3">
            <h2 className="font-veda-serif text-2xl font-bold text-[#7E0F15]">
              About This Prasad
            </h2>
            <p className="text-sm md:text-base text-[#2A1A12] leading-relaxed max-w-prose">
              {product.longDesc}
            </p>
            <p className="text-sm text-[#6B5A4A] flex items-center gap-2 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
              <span>Sourced from: {product.sourcingDetails}</span>
            </p>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <h2 className="font-veda-serif text-2xl font-bold text-[#7E0F15]">
              What&apos;s Inside the Box
            </h2>
            <ul className="space-y-2.5">
              {product.inclusions.map((inc) => (
                <li
                  key={inc.title}
                  className="rounded-2xl border border-[#E3D3B3] bg-[#FFF9EF] p-3.5 flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 text-[#7E0F15] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#2A1A12]">{inc.title}</p>
                    <p className="text-xs sm:text-sm text-[#6B5A4A]">{inc.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionShell>

      {/* FAQs */}
      <SectionShell>
        <OrnateHeading title="Frequently Asked Questions" />
        <div className="max-w-3xl">
          <FAQAccordion items={faqs} includeJsonLd />
        </div>
      </SectionShell>

      {/* Related Prasad */}
      {relatedProducts.length > 0 && (
        <SectionShell tint>
          <OrnateHeading
            title="More Sacred Prasad"
            action={{ href: "/prasad", label: "All Prasad" }}
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/prasad/${item.slug}`}
                className={`${cardBase} overflow-hidden flex flex-col group`}
              >
                <div className="relative aspect-[4/3] bg-[#FBEFD6] overflow-hidden">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3 sm:p-4 flex items-center justify-between gap-2">
                  <h3 className="font-veda-serif text-sm sm:text-base font-bold text-[#2A1A12] group-hover:text-[#7E0F15] truncate">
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
        label="Add to Cart"
        price={product.price * quantity}
        priceLabel={`Qty ${quantity}`}
        onAction={handleAddToCart}
        disabled={!product.inStock}
      />

      <VedicFooter />

    </main>
  );
}
