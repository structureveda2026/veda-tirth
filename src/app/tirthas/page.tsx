"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Plane, Train } from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { ALL_PUJAS } from "@/data/pujaData";
import { PageHero, SectionShell, OrnateHeading, VedaBadge, cardBase } from "@/components/page";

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
  return (
    <main className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />

      <PageHero
        title="Sacred Tirtha Dhams of India"
        hindiEyebrow="॥ पावन तीर्थ धाम ॥"
        description="Darshan timings, Aarti schedules, travel info, and online Pujas across Kashi, Ayodhya, Vrindavan, and Haridwar."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tirthas", href: "/tirthas" },
        ]}
        imageSrc="/hero_kashi_temple.jpg"
        imageAlt="Sacred Tirthas of India"
      />

      <SectionShell className="flex-1">
        <OrnateHeading
          title="Four Sacred Dhams"
          subtitle="Select a Tirtha to explore temple timings, pujas, chadhava, and prasad."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TIRTH_GUIDES.map((dham) => {
            const pujaCount = ALL_PUJAS.filter((p) => p.destination === dham.id).length;
            return (
              <article key={dham.id} className={`${cardBase} bg-white overflow-hidden flex flex-col`}>
                <Link href={`/tirthas/${dham.id}`} className="relative aspect-[16/9] bg-[#FBEFD6] block overflow-hidden group">
                  <img
                    src={dham.image}
                    alt={`${dham.name} — ${dham.temple}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <VedaBadge tone="parchment">{pujaCount} Pujas</VedaBadge>
                  </div>
                </Link>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div>
                      <Link href={`/tirthas/${dham.id}`} className="hover:underline underline-offset-4">
                        <h3 className="font-veda-serif text-xl md:text-2xl font-bold text-[#7E0F15]">
                          {dham.name}
                        </h3>
                      </Link>
                      <p className="text-sm font-medium text-[#6B5A4A] flex items-center gap-1.5 mt-1">
                        <MapPin className="w-4 h-4 text-[#7E0F15] shrink-0" aria-hidden="true" />
                        <span>{dham.temple} · {dham.location}</span>
                      </p>
                    </div>

                    <div className="rounded-[10px] border border-[#F1DDBB] bg-[#FFF9EF] p-3.5 space-y-1.5 text-sm">
                      <p className="font-semibold text-[#2A1A12] flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
                        <span>Darshan: {dham.darshanTimings}</span>
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-[#6B5A4A] pt-1">
                        {dham.aartiSchedule.map((a) => (
                          <div key={a.name}>
                            <strong className="text-[#2A1A12]">{a.name}:</strong> {a.time}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-[#6B5A4A]">
                      <p className="flex items-center gap-1.5">
                        <Plane className="w-3.5 h-3.5 text-[#B8893A] shrink-0" aria-hidden="true" />
                        <span>{dham.howToReach.air}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Train className="w-3.5 h-3.5 text-[#B8893A] shrink-0" aria-hidden="true" />
                        <span>{dham.howToReach.rail}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F1DDBB] flex flex-wrap gap-2.5">
                    <Link
                      href={`/tirthas/${dham.id}`}
                      className="min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Explore {dham.id.charAt(0).toUpperCase() + dham.id.slice(1)}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/all-pujas"
                      className="min-h-[44px] px-4 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] text-sm font-semibold inline-flex items-center"
                    >
                      View Pujas
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </SectionShell>

      <VedicFooter />
      <CartDrawer />
    </main>
  );
}
