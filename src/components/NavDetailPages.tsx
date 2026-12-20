"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import PujaOfferingDetailPage from "@/components/PujaOfferingDetailPage";
import DevoteeReviews from "@/components/DevoteeReviews";
import { DESTINATIONS } from "@/data/tirthData";
import { usePrasadProducts } from "@/hooks/usePrasadProducts";
import { useTirthDestinations } from "@/hooks/useTirthDestinations";
import { ALL_PUJAS, TirthDestination } from "@/data/pujaData";
import { getChadhavaByDestination } from "@/data/chadhavaData";
import {
  PageHero,
  SectionShell,
  OrnateHeading,
  EmptyState,
  FAQAccordion,
  FAQItem,
  formatINR,
  cardBase,
} from "@/components/page";
import { PujaCard } from "@/components/puja/PujaCard";

const DHAM_TIMINGS: Record<string, { state: string; timings: { name: string; time: string }[] }> = {
  kashi: {
    state: "Varanasi, Uttar Pradesh",
    timings: [
      { name: "Mangala Aarti", time: "3:00 AM – 4:00 AM" },
      { name: "Bhog Aarti", time: "11:15 AM – 12:20 PM" },
      { name: "Sandhya Aarti", time: "7:00 PM – 8:15 PM" },
      { name: "Shayan Aarti", time: "10:30 PM – 11:00 PM" },
    ],
  },
  ayodhya: {
    state: "Ayodhya, Uttar Pradesh",
    timings: [
      { name: "Mangala Aarti", time: "4:30 AM – 5:00 AM" },
      { name: "Shringar Darshan", time: "6:30 AM – 11:30 AM" },
      { name: "Bhog Darshan", time: "12:00 PM – 12:30 PM" },
      { name: "Sandhya Aarti", time: "7:00 PM – 7:30 PM" },
    ],
  },
  vrindavan: {
    state: "Mathura District, Uttar Pradesh",
    timings: [
      { name: "Shringar Darshan", time: "7:45 AM – 12:00 PM" },
      { name: "Rajbhog Aarti", time: "11:55 AM – 12:00 PM" },
      { name: "Sandhya Darshan", time: "5:30 PM – 9:30 PM" },
      { name: "Shayan Darshan", time: "9:25 PM – 9:30 PM" },
    ],
  },
  haridwar: {
    state: "Haridwar, Uttarakhand",
    timings: [
      { name: "Pratah Ganga Aarti", time: "5:30 AM – 6:15 AM" },
      { name: "Madhyahna Snan", time: "12:00 PM" },
      { name: "Sandhya Maha Aarti", time: "6:00 PM – 7:00 PM" },
    ],
  },
};

export function TirthDetailPage({ id }: { id: string }) {
  const { destinations } = useTirthDestinations();
  const destination =
    destinations.find((item) => item.id === id) || DESTINATIONS.find((item) => item.id === id);

  if (!destination) {
    return (
      <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <EmptyState
            icon={MapPin}
            title="Tirtha Not Found"
            description="The requested sacred Tirtha destination could not be found."
            actionLabel="View All Tirthas"
            actionHref="/tirthas"
          />
        </div>
        <VedicFooter />
        <CartDrawer />
      </main>
    );
  }

  const { products: allPrasadProducts } = usePrasadProducts();
  const pujas = ALL_PUJAS.filter((item) => item.destination === id);
  const chadhavaList = getChadhavaByDestination(id as TirthDestination);
  const prasadList = allPrasadProducts.filter((item) => item.destination === id);
  const otherDhams = DESTINATIONS.filter((d) => d.id !== id);
  const info = DHAM_TIMINGS[id];

  const faqs: FAQItem[] = [
    {
      question: `How can I book an online puja at ${destination.name}?`,
      answer: `Select any puja listed for ${destination.name} below, choose your package and date, and share your family Gotra. Initiated temple priests perform the ritual and share the video on WhatsApp.`,
    },
    {
      question: `Can I order prasad from ${destination.name} to my home?`,
      answer: `Yes. Consecrated prasad from ${destination.name} is vacuum-sealed and delivered across India in 2–5 business days.`,
    },
  ];

  const placeJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: destination.name,
    description: destination.description,
    image: `https://vedatirth.com${destination.heroImage}`,
    url: `https://vedatirth.com/tirthas/${destination.id}`,
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeJsonLd) }}
      />
      <Navbar />

      <PageHero
        title={destination.name}
        hindiEyebrow={destination.hindiName}
        description={destination.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tirthas", href: "/tirthas" },
          { label: destination.name, href: `/tirthas/${destination.id}` },
        ]}
        imageSrc={destination.heroImage}
        imageAlt={destination.name}
        meta={
          info && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {info.state}
            </span>
          )
        }
        primaryCta={{ label: "Book a Puja Here", href: "#tirth-pujas" }}
      />

      {/* About & Aarti Timings */}
      {info && (
        <SectionShell>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="font-veda-serif text-2xl font-bold text-[#7E0F15]">
                About {destination.name}
              </h2>
              <p className="text-[15px] md:text-base text-[#2A1A12] leading-relaxed max-w-prose">
                {destination.description}
              </p>
            </div>
            <div className="lg:col-span-5 rounded-[12px] border border-[#E3D3B3] bg-white p-5 space-y-3">
              <h3 className="font-veda-serif text-lg font-bold text-[#7E0F15] flex items-center gap-2">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Daily Aarti &amp; Darshan Timings</span>
              </h3>
              <ul className="space-y-2 text-sm">
                {info.timings.map((t) => (
                  <li key={t.name} className="flex justify-between gap-2 pb-1.5 border-b border-[#F1DDBB] last:border-0">
                    <span className="font-medium text-[#2A1A12]">{t.name}</span>
                    <span className="text-[#6B5A4A] tabular-nums">{t.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionShell>
      )}

      {/* Pujas at this Tirtha */}
      {pujas.length > 0 && (
        <SectionShell id="tirth-pujas" tint>
          <OrnateHeading
            title={`Pujas at ${destination.name}`}
            subtitle="Performed by temple Acharyas with Gotra Sankalp."
            action={{ href: "/all-pujas", label: "All Pujas" }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {pujas.map((puja) => (
              <PujaCard key={puja.id} puja={puja} />
            ))}
          </div>
        </SectionShell>
      )}

      {/* Chadhava & Prasad */}
      {(chadhavaList.length > 0 || prasadList.length > 0) && (
        <SectionShell>
          <OrnateHeading
            title="Chadhava & Prasad from This Dham"
            action={{ href: "/chadhava", label: "All Chadhava" }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {chadhavaList.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                href={`/chadhava/${item.id}`}
                className={`${cardBase} bg-white overflow-hidden flex flex-col group`}
              >
                <div className="relative aspect-[16/10] bg-[#FBEFD6] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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
            {prasadList.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                href={`/prasad/${item.slug}`}
                className={`${cardBase} bg-white overflow-hidden flex flex-col group`}
              >
                <div className="relative aspect-[16/10] bg-[#FBEFD6] overflow-hidden">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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

      {/* FAQs */}
      <SectionShell tint>
        <OrnateHeading title="Frequently Asked Questions" />
        <div className="max-w-3xl">
          <FAQAccordion items={faqs} includeJsonLd />
        </div>
      </SectionShell>

      {/* Other Tirthas */}
      <SectionShell>
        <OrnateHeading
          title="Explore Other Sacred Dhams"
          action={{ href: "/tirthas", label: "All Tirthas" }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {otherDhams.map((d) => (
            <Link
              key={d.id}
              href={`/tirthas/${d.id}`}
              className={`${cardBase} bg-white p-4 flex items-center justify-between gap-3 group`}
            >
              <div className="min-w-0">
                <p className="font-devanagari text-xs font-semibold text-[#B8893A]">{d.hindiName}</p>
                <h3 className="font-veda-serif text-lg font-bold text-[#2A1A12] group-hover:text-[#7E0F15] truncate">
                  {d.name}
                </h3>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}

export function PujaDetailPage({ id }: { id: string }) {
  return <PujaOfferingDetailPage id={id} />;
}

export function ReviewsPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />
      <PageHero
        title="Devotee Experiences & Reviews"
        hindiEyebrow="॥ भक्तों के अनुभव ॥"
        description="Read verified feedback from devotees who booked Pujas, Chadhava, and Prasad across India."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Reviews", href: "/reviews" },
        ]}
      />
      <div className="flex-1">
        <DevoteeReviews />
      </div>
      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
