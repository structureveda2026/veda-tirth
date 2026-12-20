"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { useTirthDestinations } from "@/hooks/useTirthDestinations";
import { MapPin, Clock, Train, Plane, ArrowRight, Flame } from "lucide-react";

interface TirthGuide {
  id: string;
  name: string;
  location: string;
  temple: string;
  image: string;
  darshanTimings: string;
  aartiSchedule: { name: string; time: string }[];
  howToReach: {
    air: string;
    rail: string;
  };
  pujaHref: string;
  chadhavaHref: string;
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
      air: "Lal Bahadur Shastri Airport (VNS) — 26 km (45 mins)",
      rail: "Varanasi Junction (BSB) — 5 km | Banaras (BSBS) — 6 km",
    },
    pujaHref: "/puja-booking?puja=rudrabhishek-kashi",
    chadhavaHref: "/chadhava?offer=kashi-bilva-gangajal",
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
    pujaHref: "/puja-booking?puja=ram-lalla-archana",
    chadhavaHref: "/chadhava?offer=ayodhya-hanuman-sindoor",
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
    pujaHref: "/puja-booking?puja=banke-bihari-chhappan-bhog-seva",
    chadhavaHref: "/chadhava",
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
      { name: "Sandhya Maha Aarti", time: "6:00 PM – 7:00 PM (Seasonal)" },
    ],
    howToReach: {
      air: "Jolly Grant Airport, Dehradun (DED) — 38 km",
      rail: "Haridwar Junction (HW) — 2.5 km",
    },
    pujaHref: "/puja-booking?puja=haridwar-ganga-aarti-sankalp",
    chadhavaHref: "/chadhava?offer=haridwar-ganga-deepdaan",
  },
];

export default function TirthasPage() {
  const { tirthas } = useTirthDestinations();
  const guides: TirthGuide[] =
    tirthas.length > 0
      ? tirthas.map((item) => ({
          id: item.id,
          name: item.name,
          location: item.location || item.state || "",
          temple: item.temple || item.mainDeity || "",
          image: item.heroImage || "/hero_kashi_temple.jpg",
          darshanTimings: item.darshanTimings || "Daily Darshan",
          aartiSchedule: item.aartiSchedule || [],
          howToReach: {
            air: item.howToReach?.air || "Nearest Domestic Airport",
            rail: item.howToReach?.rail || "Nearest Railway Junction",
          },
          pujaHref: item.pujaHref || "/all-pujas",
          chadhavaHref: item.chadhavaHref || "/chadhava",
        }))
      : TIRTH_GUIDES;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />

      {/* Header with Banner Image */}
      <section className="relative overflow-hidden bg-[#111111] text-white py-10 sm:py-12 border-b border-[#EAEAEA]">
        <img
          src="/hero_haridwar_ganga_aarti_altar.jpg"
          alt="Sacred Tirth Darshan"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#111111]/65 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-3 sm:px-4 text-center space-y-2 relative z-10">
          <p className="text-[14px] font-semibold uppercase tracking-wider text-[#FFD21F]">
            Temple Travel &amp; Darshan Directory
          </p>
          <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold text-white tracking-[-0.02em]">
            Tirth Guide &amp; Aarti Timings
          </h1>
          <p className="text-[16px] leading-[26px] text-white/90 max-w-2xl mx-auto">
            Essential darshan timings, daily Aarti schedules, and how-to-reach details for Kashi, Ayodhya, Vrindavan, and Haridwar.
          </p>
        </div>
      </section>

      {/* Tirth Guide Cards */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-4 py-8 sm:py-10 space-y-6">
        {guides.map((tirth) => (
          <div
            key={tirth.id}
            className="bg-[#FFFFFF] rounded-[12px] border border-[#EAEAEA] hover:border-[#D9A441] overflow-hidden shadow-[0_2px_8px_rgba(17,17,17,0.04)] grid grid-cols-1 lg:grid-cols-12 transition-colors"
          >
            {/* Left Image */}
            <div className="lg:col-span-4 relative min-h-[220px] bg-[#111111]">
              <img
                src={tirth.image}
                alt={tirth.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#111111]/60" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-[14px] font-semibold text-[#FFD21F] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{tirth.location}</span>
                </p>
                <h2 className="font-sans text-[20px] leading-[28px] font-semibold text-white mt-0.5">
                  {tirth.name}
                </h2>
                <p className="text-[14px] text-white/90">{tirth.temple}</p>
              </div>
            </div>

            {/* Right Schedule & Travel Details */}
            <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Aarti Schedule Table */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#C62828] flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#C62828]" />
                      <span>Daily Aarti Schedule</span>
                    </h3>
                    <span className="text-[14px] font-semibold bg-[#FFF8DB] text-[#555555] px-2.5 py-0.5 rounded-[8px] border border-[#EAEAEA]">
                      {tirth.darshanTimings}
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#EAEAEA] overflow-hidden text-[14px]">
                    <table className="w-full text-left">
                      <tbody className="divide-y divide-[#FFF8DB]">
                        {tirth.aartiSchedule.map((row) => (
                          <tr key={row.name} className="bg-white">
                            <td className="px-3 py-2 font-semibold text-[#111111]">
                              {row.name}
                            </td>
                            <td className="px-3 py-2 text-[#555555] text-right">
                              {row.time}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* How to Reach */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#C62828]">How to Reach</h3>
                  <div className="space-y-2.5 text-[14px] text-[#555555] bg-[#FFF8DB] p-3.5 rounded-xl border border-[#EAEAEA]">
                    <div className="flex items-start gap-2">
                      <Plane className="w-4 h-4 text-[#C62828] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[#111111]">By Air</p>
                        <p>{tirth.howToReach.air}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 pt-2 border-t border-[#EAEAEA]">
                      <Train className="w-4 h-4 text-[#C62828] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[#111111]">By Rail</p>
                        <p>{tirth.howToReach.rail}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons (44px touch targets) */}
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#EAEAEA]">
                <Link
                  href={tirth.pujaHref}
                  className="min-h-[44px] px-5 py-2.5 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold text-[16px] inline-flex items-center gap-2 transition-colors"
                >
                  <Flame className="w-4 h-4 text-[#111111]" />
                  <span>Book Puja Sankalp</span>
                </Link>
                <Link
                  href={tirth.chadhavaHref}
                  className="min-h-[44px] px-4 py-2.5 rounded-[10px] bg-[#FFFFFF] hover:bg-[#FFF8DB] border border-[#111111] text-[#111111] font-semibold text-[16px] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Offer Chadhava</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/tirthas/${tirth.id}`}
                  className="min-h-[44px] px-2 py-2 text-[#111111] hover:text-[#C62828] font-semibold text-[14px] underline underline-offset-4 inline-flex items-center"
                >
                  <span>Temple Details</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </main>

      <VedicFooter />
      <CartDrawer />
    </div>
  );
}
