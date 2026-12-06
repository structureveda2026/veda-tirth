import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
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
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7]">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-[#5E1212] via-[#7A1B1B] to-[#5E1212] text-white py-10 border-b border-[#D4AF37]/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
            Temple Travel &amp; Darshan Directory
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Sacred Tirth Guide &amp; Aarti Timings
          </h1>
          <p className="text-sm text-amber-100/90 max-w-2xl mx-auto">
            Essential darshan timings, daily Aarti schedules, and how-to-reach details for Kashi, Ayodhya, Vrindavan, and Haridwar.
          </p>
        </div>
      </section>

      {/* Tirth Guide Cards */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {TIRTH_GUIDES.map((tirth) => (
          <div
            key={tirth.id}
            className="bg-white rounded-2xl border border-[#E8DFCE] overflow-hidden shadow-2xs grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Image */}
            <div className="lg:col-span-4 relative min-h-[220px] bg-stone-900">
              <img
                src={tirth.image}
                alt={tirth.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{tirth.location}</span>
                </p>
                <h2 className="font-serif text-xl font-bold mt-0.5">{tirth.name}</h2>
                <p className="text-xs text-stone-200">{tirth.temple}</p>
              </div>
            </div>

            {/* Right Schedule & Travel Details */}
            <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Aarti Schedule Table */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#7A1B1B] flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#E65100]" />
                      <span>Daily Aarti Schedule</span>
                    </h3>
                    <span className="text-[11px] font-semibold bg-[#FAF5EB] text-[#59443D] px-2.5 py-0.5 rounded-full border border-[#E8DFCE]">
                      {tirth.darshanTimings}
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#E8DFCE] overflow-hidden text-xs">
                    <table className="w-full text-left">
                      <tbody className="divide-y divide-[#FAF5EB]">
                        {tirth.aartiSchedule.map((row) => (
                          <tr key={row.name} className="bg-white">
                            <td className="px-3 py-2 font-semibold text-[#261612]">
                              {row.name}
                            </td>
                            <td className="px-3 py-2 text-[#59443D] text-right">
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
                  <h3 className="text-sm font-bold text-[#7A1B1B]">How to Reach</h3>
                  <div className="space-y-2.5 text-xs text-[#59443D] bg-[#FAF5EB] p-3.5 rounded-xl border border-[#E8DFCE]">
                    <div className="flex items-start gap-2">
                      <Plane className="w-4 h-4 text-[#E65100] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[#261612]">By Air</p>
                        <p>{tirth.howToReach.air}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 pt-2 border-t border-[#E8DFCE]">
                      <Train className="w-4 h-4 text-[#7A1B1B] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[#261612]">By Rail</p>
                        <p>{tirth.howToReach.rail}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons (44px touch targets) */}
              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[#FAF5EB]">
                <Link
                  href={tirth.pujaHref}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-[#E65100] to-[#BF360C] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  <Flame className="w-4 h-4 text-amber-200" />
                  <span>Book Puja Sankalp</span>
                </Link>
                <Link
                  href={tirth.chadhavaHref}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FFF9EE] border border-[#D4AF37] text-[#7A1B1B] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  <span>Offer Chadhava</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/tirthas/${tirth.id}`}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#E8DFCE] text-[#59443D] hover:text-[#7A1B1B] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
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
