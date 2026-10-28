"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  Sparkles,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Truck,
  ArrowRight,
  Flame,
  Star,
  Award,
  PackageCheck,
  Heart,
  Droplets,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
  LotusIcon,
} from "@/components/icons/VedicIcons";

interface DhamShowcase {
  id: string;
  name: string;
  hindiName: string;
  mantra: string;
  deity: string;
  tagline: string;
  image: string;
  alt: string;
  price: number;
  originalPrice: number;
  offeringName: string;
  inclusions: string[];
  ctaLink: string;
  themeColor: string;
  icon: React.ReactNode;
}

const DHAM_SHOWCASES: DhamShowcase[] = [
  {
    id: "box",
    name: "Royal Mahaprasad Hamper",
    hindiName: "शाही महाप्रसाद थाली",
    mantra: "ॐ नमो भगवते वासुदेवाय",
    deity: "All Holy Tirthas",
    tagline: "Golden Silk Embossed Presentation Box",
    image: "/hero_prasad_box.jpg",
    alt: "Royal Temple Prasad Box with Diya, Gangajal & Sweets",
    price: 551,
    originalPrice: 751,
    offeringName: "Consecrated Temple Mahaprasad Box",
    inclusions: [
      "Pure Desi Ghee Banarasi Peda",
      "Holy Gangajal Crystal Vial (50ml)",
      "Sacred Raksha Sutra & Kalava",
      "Energized Bhasma & Belpatra",
    ],
    ctaLink: "#prasad-kashi-vishwanath-mahaprasad",
    themeColor: "from-amber-700 to-amber-900",
    icon: <DiyaIcon className="w-4 h-4 text-amber-300" />,
  },
  {
    id: "kashi",
    name: "Shri Kashi Vishwanath Dham",
    hindiName: "श्री काशी विश्वनाथ ज्योतिर्लिंग",
    mantra: "हर हर महादेव • ॐ नमः शिवाय",
    deity: "Lord Shiva (Mahadev)",
    tagline: "Sacred Moksha Dhara of Holy Maa Ganga",
    image: "/hero_kashi_temple.jpg",
    alt: "Kashi Vishwanath Temple and Grand Ganga Aarti at Night",
    price: 551,
    originalPrice: 751,
    offeringName: "Kashi Vishwanath Jyotirlinga Mahaprasad",
    inclusions: [
      "Sanctified Banarasi Lal Peda",
      "Bhasma Aarti Sacred Vibhuti",
      "Ganga Jal from Brahmavart Ghat",
      "Blessed Bilva Patra & Rudraksha",
    ],
    ctaLink: "#tirth-kashi",
    themeColor: "from-amber-800 to-orange-950",
    icon: <TrishulIcon className="w-4 h-4 text-amber-300" />,
  },
  {
    id: "ayodhya",
    name: "Shri Ayodhya Dham (Ram Lalla)",
    hindiName: "श्री अयोध्या धाम (राम लला)",
    mantra: "सियावर रामचंद्र की जय • जय श्री राम",
    deity: "Prabhu Shri Ram Lalla",
    tagline: "Divine Janmabhoomi on the Sacred Sarayu",
    image: "/prasad_ayodhya_ram_lalla.jpg",
    alt: "Ayodhya Ram Mandir Consecrated Besan Laddoo & Sacred Sarayu Jal",
    price: 501,
    originalPrice: 701,
    offeringName: "Ayodhya Ram Mandir Consecrated Prasad",
    inclusions: [
      "Pure Desi Ghee Besan Laddoo",
      "Sacred Sarayu Jal Holy Vial",
      "Ram Lalla Charan Paduka Replica",
      "Pavitra Tulsi Mala & Angavastram",
    ],
    ctaLink: "#tirth-ayodhya",
    themeColor: "from-orange-700 to-amber-900",
    icon: <BowArrowIcon className="w-4 h-4 text-amber-300" />,
  },
  {
    id: "vrindavan",
    name: "Shri Vrindavan (Banke Bihari)",
    hindiName: "श्री वृन्दावन धाम (बांके बिहारी)",
    mantra: "राधे राधे • श्री कुंज बिहारी",
    deity: "Thakur Shri Banke Bihari Ji",
    tagline: "Divine Leela Sthali of Sweet Devotion",
    image: "/prasad_banke_bihari_chhappan_bhog.jpg",
    alt: "Banke Bihari Chhappan Bhog Mathura Peda & Sacred Brajraj Chandan",
    price: 451,
    originalPrice: 651,
    offeringName: "Banke Bihari Chhappan Bhog & Mathura Peda",
    inclusions: [
      "Authentic Mathura Kheer Peda",
      "Sacred Brajraj Holy Dust & Chandan",
      "Yamuna Jal Sacred Vial",
      "Consecrated Peacock Feather Keepsake",
    ],
    ctaLink: "#tirth-vrindavan",
    themeColor: "from-emerald-800 to-teal-950",
    icon: <PeacockFeatherIcon className="w-4 h-4 text-amber-300" />,
  },
];

export default function HeroSection() {
  const { pincode, pincodeCity, deliveryDays, isServiceable, checkPincode, openPujaBooking } =
    useCart();
  const [pinInput, setPinInput] = useState(pincode);
  const [activeDhamIndex, setActiveDhamIndex] = useState(0);

  const activeDham = DHAM_SHOWCASES[activeDhamIndex];

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    checkPincode(pinInput);
  };

  const setPresetPincode = (pin: string) => {
    setPinInput(pin);
    checkPincode(pin);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#F4ECE0] pt-2 pb-8 sm:pt-3 sm:pb-10 lg:pt-4 lg:pb-10 border-b border-[#D4AF37]/35">
      {/* Background Vedic Mandala Watermark */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

      {/* Decorative Aura Glows */}
      <div className="absolute -top-36 -left-36 w-96 h-96 bg-[#FF6F00]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-36 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* Left Column: Headlines, Delivery Verification, and Trust Metrics */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
            {/* Top Auspicious Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-100/90 to-orange-100/90 border border-[#D4AF37] shadow-xs max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#E65100] animate-ping flex-shrink-0" />
              <DiyaIcon className="w-3.5 h-3.5 text-[#E65100] flex-shrink-0" />
              <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold text-[#7A1B1B] uppercase tracking-wide leading-tight">
                100% Mandir Sourced • पवित्र तीर्थ सेवा • FSSAI Certified
              </span>
            </div>

            {/* Main Headline with Royal Temple Typography */}
            <h1 className="font-serif text-2xl xs:text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-[#261612] leading-[1.18]">
              Receive Sacred{" "}
              <span className="relative inline-block text-[#E65100]">
                Temple Prasad
                <span className="absolute left-0 -bottom-1.5 w-full h-[4px] bg-gradient-to-r from-[#E65100] via-[#D4AF37] to-transparent rounded-full" />
              </span>{" "}
              Directly to Your Home Altar
            </h1>

            {/* Hindi Shlok / Blessings Banner */}
            <div className="py-0.5">
              <p className="font-devanagari text-base sm:text-xl font-bold text-[#7A1B1B] leading-relaxed">
                "घर बैठे प्राप्त करें काशी, अयोध्या एवं वृन्दावन धाम का सिद्ध महाप्रसाद एवं लाइव पूजा संकल्प"
              </p>
            </div>

            {/* Description */}
            <p className="text-stone-600 text-sm sm:text-base max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Consecrated fresh in the sanctum sanctorum of <strong>Shri Kashi Vishwanath</strong>,{" "}
              <strong>Ayodhya Ram Mandir</strong>, and <strong>Banke Bihari</strong>.
              Prepared in 100% pure desi ghee, vacuum-sealed in gold-embossed presentation boxes
              with <strong>Holy Gangajal & Sacred Raksha Sutra</strong> delivered via express food-grade courier across India.
            </p>

            {/* Devotee Pincode & Express Freshness Check Engine */}
            <div className="bg-white/95 backdrop-blur-sm p-4 sm:p-5 rounded-2xl shadow-xl shadow-amber-900/10 border-2 border-[#D4AF37]/50 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold text-[#261612] flex items-center gap-1.5 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-[#E65100]" /> Check Pincode Delivery & Freshness
                </span>
                <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  ⚡ Express Food-Safe Courier
                </span>
              </div>

              <form onSubmit={handlePincodeSubmit} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    maxLength={6}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter 6-digit delivery PIN Code (e.g. 221001, 110001)"
                    className="w-full pl-3.5 pr-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E65100] text-sm font-medium text-stone-800 bg-[#FCFBF7]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#E65100] hover:bg-[#BF360C] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 whitespace-nowrap active:scale-95 cursor-pointer"
                >
                  Verify <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* Quick Preset City Chips */}
              <div className="mt-2.5 flex items-center gap-1.5 flex-wrap text-[11px] text-stone-500">
                <span className="font-semibold text-stone-700">Quick Test:</span>
                <button
                  type="button"
                  onClick={() => setPresetPincode("221001")}
                  className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-stone-700 border border-amber-200 transition cursor-pointer"
                >
                  Kashi 221001
                </button>
                <button
                  type="button"
                  onClick={() => setPresetPincode("224123")}
                  className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-stone-700 border border-amber-200 transition cursor-pointer"
                >
                  Ayodhya 224123
                </button>
                <button
                  type="button"
                  onClick={() => setPresetPincode("110001")}
                  className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-stone-700 border border-amber-200 transition cursor-pointer"
                >
                  Delhi 110001
                </button>
                <button
                  type="button"
                  onClick={() => setPresetPincode("400001")}
                  className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-stone-700 border border-amber-200 transition cursor-pointer"
                >
                  Mumbai 400001
                </button>
              </div>

              {/* Pincode Result Feedback */}
              {isServiceable && (
                <div className="mt-3 flex items-start sm:items-center gap-2 text-xs font-semibold text-emerald-900 bg-emerald-50/90 p-2.5 rounded-xl border border-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Serviceable for <strong>{pincodeCity}</strong>: Express delivery in{" "}
                    <span className="text-[#BF360C] underline font-bold">
                      {deliveryDays} Days
                    </span>{" "}
                    with zero-spoilage vacuum freshness seal!
                  </span>
                </div>
              )}
            </div>

            {/* Quick Action CTA Buttons */}
            <div className="flex flex-col xs:flex-row items-stretch xs:items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 pt-1">
              <a
                href="#prasad-store"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E65100] via-[#FF6F00] to-[#E65100] hover:from-[#BF360C] hover:to-[#E65100] text-white font-bold px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl shadow-lg shadow-orange-900/20 hover:scale-[1.02] transition-all text-xs xs:text-sm sm:text-base ring-1 ring-[#D4AF37]/60 cursor-pointer text-center"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Order Sacred Prasad</span>
              </a>

              <Link
                href="/puja-booking"
                className="inline-flex items-center justify-center gap-2 bg-amber-50 hover:bg-amber-100 text-[#7A1B1B] font-bold px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl border border-[#D4AF37] transition text-xs xs:text-sm shadow-xs cursor-pointer text-center"
              >
                <Flame className="w-4 h-4 text-[#E65100]" />
                <span>Book Live Puja</span>
              </Link>
            </div>

            {/* Trust Mini Metrics */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 border-t border-amber-200/70 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <p className="text-lg xs:text-xl sm:text-2xl font-black text-[#7A1B1B]">50,000+</p>
                <p className="text-[10px] xs:text-[11px] sm:text-xs font-medium text-stone-600">Devotees Blessed</p>
              </div>
              <div className="text-center lg:text-left border-x border-amber-200/90 px-1 sm:px-2">
                <p className="text-lg xs:text-xl sm:text-2xl font-black text-[#7A1B1B]">100% Satvik</p>
                <p className="text-[10px] xs:text-[11px] sm:text-xs font-medium text-stone-600">Pure Ghee & FSSAI</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-lg xs:text-xl sm:text-2xl font-black text-[#7A1B1B]">4.98 ★</p>
                <p className="text-[10px] xs:text-[11px] sm:text-xs font-medium text-stone-600">Devotee Reverence</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3-Dham Visual Showcase */}
          <div className="lg:col-span-5 space-y-3 lg:pt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Dham Selector Tabs */}
              <div className="flex items-center gap-1.5 p-1 bg-amber-100/80 rounded-2xl border border-[#D4AF37]/50 mb-2.5 overflow-x-auto no-scrollbar">
                {DHAM_SHOWCASES.map((dham, idx) => (
                  <button
                    key={dham.id}
                    onClick={() => setActiveDhamIndex(idx)}
                    className={`flex-1 min-w-[75px] py-1.5 px-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                      activeDhamIndex === idx
                        ? "bg-gradient-to-r from-[#7A1B1B] to-[#961F1F] text-amber-100 shadow-sm"
                        : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/60"
                    }`}
                  >
                    <span>{dham.id === "box" ? "Hamper" : dham.id === "kashi" ? "Kashi" : dham.id === "ayodhya" ? "Ayodhya" : "Vrindavan"}</span>
                  </button>
                ))}
              </div>

              {/* Featured Royal Offering Card */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#7A1B1B] via-[#8B0000] to-[#581010] p-1 shadow-2xl ring-2 ring-[#D4AF37]">
                <div className="bg-[#FFFDF9] rounded-[22px] overflow-hidden p-3.5 sm:p-4.5 space-y-3">
                  {/* Card Header Badge */}
                  <div className="flex items-center justify-between border-b border-amber-100 pb-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-amber-100 text-[#7A1B1B] font-bold flex items-center justify-center flex-shrink-0">
                        {activeDham.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-[#7A1B1B] tracking-wider uppercase truncate">
                          {activeDham.hindiName}
                        </p>
                        <p className="text-sm font-serif font-bold text-stone-900 truncate">
                          {activeDham.name}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-[#D4AF37] text-[#480D0D] px-2.5 py-0.5 rounded-full flex-shrink-0">
                      Daily Sourced
                    </span>
                  </div>

                  {/* High Quality Generated Hero Image */}
                  <div className="relative h-56 sm:h-64 rounded-xl overflow-hidden group">
                    <img
                      src={activeDham.image}
                      alt={activeDham.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                      <div className="text-white space-y-0.5">
                        <p className="text-xs font-devanagari text-amber-300 font-medium">
                          "{activeDham.mantra}"
                        </p>
                        <p className="text-base sm:text-lg font-bold font-serif">
                          {activeDham.offeringName}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Bullet List with Vedic Icons */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-stone-700">
                    {activeDham.inclusions.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1.5 bg-amber-50/80 p-2 rounded-lg border border-amber-200/60"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E65100] flex-shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price & Action CTA */}
                  <div className="pt-2 flex items-center justify-between border-t border-amber-100">
                    <div>
                      <span className="text-[10px] text-stone-500 block uppercase tracking-wider">
                        Offering Seva Price
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-[#E65100]">
                          ₹{activeDham.price}
                        </span>
                        <span className="text-xs text-stone-400 line-through">
                          ₹{activeDham.originalPrice}
                        </span>
                      </div>
                    </div>
                    <a
                      href={activeDham.ctaLink}
                      className="inline-flex items-center gap-1.5 bg-[#7A1B1B] hover:bg-[#581010] text-amber-100 text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition cursor-pointer"
                    >
                      <span>Order Offering</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Sacred Inclusions & Sanctity Guarantee Bar (Clean & Non-overlapping) */}
              <div className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-2 p-2.5 rounded-2xl bg-amber-50/90 border border-amber-200/80 text-xs shadow-xs">
                <div className="flex items-center gap-1.5 font-semibold text-[#7A1B1B]">
                  <Droplets className="w-4 h-4 text-[#E65100] flex-shrink-0" />
                  <span>Sacred Gangajal & Raksha Sutra Included</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium text-stone-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Food-Grade Vacuum Sealed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
