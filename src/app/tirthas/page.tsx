"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Plane, Search, Train } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { HelpBand, HowItWorks } from "@/components/home/HomeSections";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { ALL_PUJAS } from "@/data/pujaData";
import { PageHero, SectionShell, OrnateHeading, cardBase, FilterPanel, chipClass, inputBaseClass } from "@/components/page";

interface TirthGuide {
  id: string;
  name: string;
  location: string;
  temple: string;
  image: string;
  darshanTimings: string;
  aartiSchedule: { name: string; time: string }[];
  howToReach: { air: string; rail: string };
}

const TIRTH_GUIDES: TirthGuide[] = [
  {
    id: "kashi",
    name: "Kashi Vishwanath Dham",
    location: "Varanasi, Uttar Pradesh",
    temple: "Shri Kashi Vishwanath Jyotirlinga",
    image: "/hero_kashi_temple.jpg",
    darshanTimings: "3:00 AM – 11:00 PM Daily",
    aartiSchedule: [
      { name: "Mangala Aarti", time: "3:00 AM – 4:00 AM" },
      { name: "Bhog Aarti", time: "11:15 AM – 12:20 PM" },
      { name: "Sandhya Aarti", time: "7:00 PM – 8:15 PM" },
      { name: "Shayan Aarti", time: "10:30 PM – 11:00 PM" },
    ],
    howToReach: {
      air: "Lal Bahadur Shastri Airport (VNS) — 26 km",
      rail: "Varanasi Junction (BSB) — 5 km",
    },
  },
  {
    id: "ayodhya",
    name: "Ayodhya Ram Mandir",
    location: "Ayodhya Dham, Uttar Pradesh",
    temple: "Shri Ram Janmabhoomi & Hanuman Garhi",
    image: "/hero_ayodhya_ram_mandir_altar.jpg",
    darshanTimings: "6:30 AM – 9:30 PM Daily",
    aartiSchedule: [
      { name: "Mangala Aarti", time: "4:30 AM – 5:00 AM" },
      { name: "Shringar Aarti", time: "6:30 AM – 7:00 AM" },
      { name: "Sandhya Aarti", time: "7:00 PM – 7:30 PM" },
      { name: "Shayan Aarti", time: "9:30 PM – 10:00 PM" },
    ],
    howToReach: {
      air: "Maharishi Valmiki International Airport (AYJ) — 10 km",
      rail: "Ayodhya Dham Junction (AY) — 2 km",
    },
  },
  {
    id: "vrindavan",
    name: "Vrindavan Banke Bihari",
    location: "Vrindavan, Mathura (UP)",
    temple: "Shri Banke Bihari Ji Mandir",
    image: "/hero_vrindavan_banke_bihari_altar.jpg",
    darshanTimings: "7:45 AM – 12:00 PM & 5:30 PM – 9:30 PM",
    aartiSchedule: [
      { name: "Shringar Darshan", time: "7:45 AM (Summer) / 8:45 AM (Winter)" },
      { name: "Rajbhog Aarti", time: "11:55 AM" },
      { name: "Utthapan Darshan", time: "5:30 PM" },
      { name: "Shayan Aarti", time: "9:25 PM" },
    ],
    howToReach: {
      air: "Agra Airport (AGR) — 75 km | Delhi IGI — 160 km",
      rail: "Mathura Junction (MTJ) — 12 km",
    },
  },
  {
    id: "haridwar",
    name: "Har Ki Pauri, Haridwar",
    location: "Haridwar, Uttarakhand",
    temple: "Brahma Kund & Maa Ganga Ghat",
    image: "/hero_haridwar_ganga_aarti_altar.jpg",
    darshanTimings: "Open 24 Hours (Ganga Snan & Ghat Darshan)",
    aartiSchedule: [
      { name: "Pratah Ganga Aarti", time: "5:30 AM – 6:15 AM" },
      { name: "Madhyahna Snan", time: "12:00 PM" },
      { name: "Sandhya Maha Aarti", time: "6:00 PM – 7:00 PM" },
    ],
    howToReach: {
      air: "Jolly Grant Airport, Dehradun (DED) — 35 km",
      rail: "Haridwar Junction (HW) — 2 km",
    },
  },
];

export default function TirthasPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const q = query.trim().toLowerCase();
  const list = TIRTH_GUIDES.filter(
    (d) =>
      (active === "all" || d.id === active) &&
      (!q || `${d.name} ${d.temple} ${d.location}`.toLowerCase().includes(q))
  );

  return (
    <main className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12]">
      <Navbar />

      <PageHero
        eyebrow="Tirth Darshan"
        title="Explore the Sacred Tirthas"
        description="Darshan timings, aarti schedules and travel details for Kashi, Ayodhya, Vrindavan and Haridwar, with puja, chadhava and prasad from each Dham."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tirthas", href: "/tirthas" },
        ]}
        imageSrc="/hero_kashi_ghat_sunset.jpg"
        imageAlt="Sunset over the Kashi ghats"
      />

      <FilterPanel>
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="relative lg:w-[360px] shrink-0">
            <Search className="w-4 h-4 text-[#6B5A4A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a Dham or temple…"
              aria-label="Search tirthas"
              className={`${inputBaseClass} pl-10`}
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto veda-noscroll -mx-3 px-3 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0" role="group" aria-label="Filter by Dham">
            {[{ id: "all", label: "All Dhams" }, ...TIRTH_GUIDES.map((d) => ({ id: d.id, label: d.id.charAt(0).toUpperCase() + d.id.slice(1) }))].map((c) => (
              <button key={c.id} type="button" onClick={() => setActive(c.id)} aria-pressed={active === c.id} className={chipClass(active === c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </FilterPanel>

      <SectionShell className="flex-1">
        <OrnateHeading title="The Four Sacred Dhams" />
        {list.length === 0 ? (
          <p className="text-center text-sm text-[#5A4634] py-10">
            No Dham matches “{query}”.{" "}
            <button type="button" className="font-semibold text-[#7E0F15] underline underline-offset-4" onClick={() => { setQuery(""); setActive("all"); }}>
              Show all Dhams
            </button>
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {list.map((dham) => {
              const pujaCount = ALL_PUJAS.filter((p) => p.destination === dham.id).length;
              const short = dham.id.charAt(0).toUpperCase() + dham.id.slice(1);
              return (
                <article key={dham.id} className={`${cardBase} overflow-hidden flex flex-col`}>
                  <Link href={`/tirthas/${dham.id}`} className="relative h-48 sm:h-56 bg-[#FBEFD6] block overflow-hidden group" aria-label={`Explore ${dham.name}`}>
                    <img src={dham.image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#3A0609]/80 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#7E0F15] px-2.5 py-0.5 text-xs font-semibold text-white">{pujaCount} pujas</span>
                    <span className="absolute bottom-3 left-4 right-4">
                      <span className="block font-veda-serif text-xl sm:text-2xl font-bold text-white leading-tight">{dham.name}</span>
                      <span className="mt-0.5 flex items-center gap-1 text-sm text-white/90">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {dham.location}
                      </span>
                    </span>
                  </Link>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3.5">
                    <p className="text-sm font-semibold text-[#2A1A12] flex items-start gap-2">
                      <Clock className="w-4 h-4 text-[#7E0F15] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <span className="text-[#6B5A4A] font-normal">Darshan: </span>
                        {dham.darshanTimings}
                      </span>
                    </p>
                    <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-lg border border-[#F1DDBB] bg-[#FFF6E6] p-3 text-xs">
                      {dham.aartiSchedule.map((a) => (
                        <li key={a.name}>
                          <span className="block font-semibold text-[#2A1A12]">{a.name}</span>
                          <span className="text-[#5A4634]">{a.time}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="space-y-1 text-xs text-[#5A4634]">
                      <p className="flex items-start gap-1.5">
                        <Plane className="w-3.5 h-3.5 text-[#B8893A] shrink-0 mt-px" aria-hidden="true" />
                        {dham.howToReach.air}
                      </p>
                      <p className="flex items-start gap-1.5">
                        <Train className="w-3.5 h-3.5 text-[#B8893A] shrink-0 mt-px" aria-hidden="true" />
                        {dham.howToReach.rail}
                      </p>
                    </div>

                    <div className="mt-auto pt-1 grid grid-cols-3 gap-2">
                      <Link href={`/tirthas/${dham.id}`} className="col-span-3 sm:col-span-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 rounded-lg bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold transition-colors">
                        Explore {short}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <Link href={`/all-pujas`} className="inline-flex items-center justify-center min-h-[42px] px-2 rounded-lg border border-[#7E0F15]/35 text-[#7E0F15] text-sm font-semibold hover:bg-[#FBEFD6]">
                        Pujas
                      </Link>
                      <Link href={`/prasad?destination=${dham.id}`} className="col-span-2 sm:col-span-1 inline-flex items-center justify-center min-h-[42px] px-2 rounded-lg border border-[#7E0F15]/35 text-[#7E0F15] text-sm font-semibold hover:bg-[#FBEFD6]">
                        Prasad
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </SectionShell>

      {/* Pilgrimage planning banner */}
      <section className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 py-3 sm:py-5">
        <div className="relative overflow-hidden rounded-xl border border-[#EBD7B0] bg-[#FBEBD3] grid lg:grid-cols-2 items-center">
          <img src="/hero_haridwar_dham.jpg" alt="" aria-hidden="true" loading="lazy" className="h-44 sm:h-60 lg:h-full w-full object-cover lg:[mask-image:linear-gradient(to_right,black_70%,transparent)]" />
          <div className="p-5 sm:p-8">
            <h2 className="font-veda-serif text-[22px] sm:text-[28px] font-bold text-[#7E0F15] leading-tight">Planning a Tirth Yatra?</h2>
            <p className="mt-2 text-sm sm:text-base text-[#4A3A2C] leading-relaxed max-w-md">
              Tell us your dates. Our seva desk can arrange in-person puja slots, darshan guidance and a local acharya at the Dham.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={SITE_CONFIG.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold">
                Plan on WhatsApp
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link href="/all-pujas" className="inline-flex items-center min-h-[44px] px-5 rounded-full border border-[#7E0F15]/35 bg-[#FFFBF3] text-[#7E0F15] text-sm font-semibold">
                Browse in-person pujas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <HelpBand title="Need help with darshan or travel?" subtitle="Ask our seva desk about timings, crowds and the best day to visit." />

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
