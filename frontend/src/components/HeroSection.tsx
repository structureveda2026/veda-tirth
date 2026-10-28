"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  Sparkles,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Flame,
  Star,
  PackageCheck,
  Droplets,
  Award,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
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
    ctaLink: "#prasad-store",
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
    ctaLink: "#prasad-store",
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
    ctaLink: "#prasad-store",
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
    ctaLink: "#prasad-store",
    themeColor: "from-emerald-800 to-teal-950",
    icon: <PeacockFeatherIcon className="w-4 h-4 text-amber-300" />,
  },
];

export default function HeroSection() {
  const { pincode, pincodeCity, deliveryDays, isServiceable, checkPincode } =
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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#F5ECE0] pt-4 sm:pt-6 pb-10 sm:pb-14 border-b-2 border-[#D4AF37]/40">
      {/* Background Sacred Yantra / Mandala Watermark */}
      <div className="absolute inset-0 opacity-[0.045] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:28px_28px]" />

      {/* Royal Subtle Aura Glows */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#E65100]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-[#D4AF37]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Royal Typography, Headlines, Pincode Engine & Social Proof */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            
            {/* Top Auspicious Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#581010] via-[#7A1B1B] to-[#581010] border border-[#D4AF37] shadow-md max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping flex-shrink-0" />
              <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
              <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold text-amber-100 uppercase tracking-wider truncate">
                100% Mandir Sourced • पवित्र तीर्थ सेवा • FSSAI Grade-A Certified
              </span>
            </div>

            {/* Main Headline with Royal Marcellus Serif Typography */}
            <h1 className="font-serif text-3xl xs:text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#261612] leading-[1.14]">
              Divine Temple Blessings &{" "}
              <span className="relative inline-block">
                <span className="gold-foil-text font-black">Sacred Prasad</span>
                <span className="absolute left-0 -bottom-1.5 w-full h-[4px] bg-gradient-to-r from-[#D4AF37] via-[#FF6F00] to-transparent rounded-full" />
              </span>{" "}
              Directly to Your Home Altar
            </h1>

            {/* Hindi Shlok / Blessings Banner with Velvet Gold Trim */}
            <div className="p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-amber-50/90 via-orange-50/80 to-amber-50/90 border border-[#D4AF37]/60 shadow-xs">
              <p className="font-devanagari text-sm xs:text-base sm:text-lg font-bold text-[#7A1B1B] leading-relaxed">
                "घर बैठे प्राप्त करें काशी, अयोध्या एवं वृन्दावन धाम का सिद्ध महाप्रसाद एवं लाइव पूजा संकल्प"
              </p>
              <p className="text-[11px] sm:text-xs text-stone-600 font-serif italic mt-0.5">
                Authentic sanctified prasad consecrated daily at sanctum sanctorum during morning Mangala Aarti.
              </p>
            </div>

            {/* Live Devotee Counter Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-300 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>
                <strong>1,480+ Devotees</strong> booked Sankalp this week across India
              </span>
            </div>

            {/* Devotee Pincode & Express Freshness Check Engine */}
            <div className="bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-xl shadow-amber-950/10 border-2 border-[#D4AF37]/60 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold text-[#261612] flex items-center gap-1.5 uppercase tracking-wider">
                  <MapPin className="w-4 h-4 text-[#E65100]" /> Check Delivery & Freshness Guarantee
                </span>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" /> Tamper-Proof Pack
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
                    className="w-full pl-3.5 pr-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#E65100] text-sm font-semibold text-stone-800 bg-[#FCFBF7] shadow-inner"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-gold-luxury text-white px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 whitespace-nowrap active:scale-95 cursor-pointer"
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
                  className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-stone-700 border border-amber-200 transition cursor-pointer font-medium"
                >
                  Kashi 221001
                </button>
                <button
                  type="button"
                  onClick={() => setPresetPincode("224123")}
                  className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-stone-700 border border-amber-200 transition cursor-pointer font-medium"
                >
                  Ayodhya 224123
                </button>
                <button
                  type="button"
                  onClick={() => setPresetPincode("110001")}
                  className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-stone-700 border border-amber-200 transition cursor-pointer font-medium"
                >
                  Delhi 110001
                </button>
                <button
                  type="button"
                  onClick={() => setPresetPincode("400001")}
                  className="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-stone-700 border border-amber-200 transition cursor-pointer font-medium"
                >
                  Mumbai 400001
                </button>
              </div>

              {/* Pincode Result Feedback */}
              {isServiceable && (
                <div className="mt-3 flex items-start sm:items-center gap-2 text-xs font-semibold text-emerald-950 bg-emerald-50 p-2.5 rounded-xl border border-emerald-300 animate-in fade-in duration-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Serviceable for <strong>{pincodeCity}</strong>: Express dispatch in{" "}
                    <span className="text-[#BF360C] font-black underline">
                      {deliveryDays} Days
                    </span>{" "}
                    with vacuum-sealed freshness guarantee!
                  </span>
                </div>
              )}
            </div>

            {/* Quick Action CTA Buttons */}
            <div className="flex flex-col xs:flex-row items-stretch xs:items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#prasad-store"
                className="btn-gold-luxury text-white font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl shadow-xl hover:scale-[1.02] transition-all text-xs xs:text-sm sm:text-base flex items-center justify-center gap-2 ring-2 ring-[#D4AF37]/50 cursor-pointer text-center"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Order Consecrated Prasad</span>
              </a>

              <Link
                href="/puja-booking"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-50 via-white to-amber-50 hover:bg-amber-100 text-[#7A1B1B] font-bold px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl border-2 border-[#D4AF37] transition text-xs xs:text-sm sm:text-base shadow-md cursor-pointer text-center"
              >
                <Flame className="w-4 h-4 text-[#E65100]" />
                <span>Book Live Vedic Puja</span>
              </Link>
            </div>

            {/* Trust Metrics Bar */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 pt-4 border-t border-[#D4AF37]/40 max-w-xl mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <p className="text-base xs:text-lg sm:text-xl font-black text-[#7A1B1B]">50,000+</p>
                <p className="text-[10px] sm:text-[11px] font-semibold text-stone-600">Devotees Blessed</p>
              </div>
              <div className="text-center lg:text-left border-l border-[#D4AF37]/40 pl-2">
                <p className="text-base xs:text-lg sm:text-xl font-black text-[#7A1B1B]">100% Satvik</p>
                <p className="text-[10px] sm:text-[11px] font-semibold text-stone-600">Desi Cow Ghee</p>
              </div>
              <div className="text-center lg:text-left border-l border-[#D4AF37]/40 pl-2">
                <p className="text-base xs:text-lg sm:text-xl font-black text-[#7A1B1B]">4.98 ★</p>
                <p className="text-[10px] sm:text-[11px] font-semibold text-stone-600">Reverence Score</p>
              </div>
              <div className="text-center lg:text-left border-l border-[#D4AF37]/40 pl-2">
                <p className="text-base xs:text-lg sm:text-xl font-black text-[#7A1B1B]">30 Days</p>
                <p className="text-[10px] sm:text-[11px] font-semibold text-stone-600">Vacuum Sealed</p>
              </div>
            </div>
          </div>

          {/* Right Column: Royal Temple Sanctum Showcase (Interactive) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Dham Selector Tabs with Royal Gold Trim */}
              <div className="flex items-center gap-1.5 p-1.5 bg-gradient-to-r from-amber-100/90 via-orange-100/90 to-amber-100/90 rounded-2xl border-2 border-[#D4AF37]/60 mb-3 shadow-md">
                {DHAM_SHOWCASES.map((dham, idx) => (
                  <button
                    key={dham.id}
                    onClick={() => setActiveDhamIndex(idx)}
                    className={`flex-1 py-2 px-1 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                      activeDhamIndex === idx
                        ? "bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#581010] text-amber-100 shadow-md ring-1 ring-[#D4AF37]"
                        : "text-stone-700 hover:text-[#7A1B1B] hover:bg-white/80"
                    }`}
                  >
                    <span>{dham.id === "box" ? "Hamper" : dham.id === "kashi" ? "Kashi" : dham.id === "ayodhya" ? "Ayodhya" : "Vrindavan"}</span>
                  </button>
                ))}
              </div>

              {/* Featured Royal Offering Showcase Card */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#7A1B1B] via-[#8B0000] to-[#480D0D] p-1.5 shadow-2xl ring-2 ring-[#D4AF37]">
                <div className="bg-[#FFFDF9] rounded-[22px] overflow-hidden p-4 sm:p-5 space-y-3.5">
                  
                  {/* Card Header Badge */}
                  <div className="flex items-center justify-between border-b border-amber-200/80 pb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 border border-[#D4AF37] text-[#7A1B1B] font-bold flex items-center justify-center flex-shrink-0 shadow-xs">
                        {activeDham.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-extrabold text-[#7A1B1B] tracking-wider uppercase truncate">
                          {activeDham.hindiName}
                        </p>
                        <p className="text-sm sm:text-base font-serif font-bold text-stone-900 truncate">
                          {activeDham.name}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-[#D4AF37] text-[#480D0D] px-2.5 py-1 rounded-full shadow-xs flex-shrink-0">
                      ✨ Daily Consecrated
                    </span>
                  </div>

                  {/* High Quality Hero Visual */}
                  <div className="relative h-60 sm:h-72 rounded-2xl overflow-hidden group shadow-inner">
                    <img
                      src={activeDham.image}
                      alt={activeDham.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end p-4">
                      <div className="text-white space-y-1">
                        <p className="text-xs font-devanagari text-amber-300 font-bold">
                          "{activeDham.mantra}"
                        </p>
                        <p className="text-[11px] text-amber-100/90 font-medium line-clamp-1">
                          {activeDham.tagline}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Inclusions 4-Item Grid */}
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[11px] font-bold text-stone-700 uppercase tracking-wider flex items-center justify-between">
                      <span>Included in Consecrated Hamper:</span>
                      <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-200">
                        4 Sacred Items
                      </span>
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {activeDham.inclusions.map((inc, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-1.5 text-xs text-stone-800 bg-amber-50/80 px-2.5 py-1.5 rounded-lg border border-amber-200/60 font-medium"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E65100] flex-shrink-0" />
                          <span className="truncate">{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & Direct Order CTA */}
                  <div className="pt-3 border-t border-amber-200/80 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] text-stone-500 font-semibold block uppercase">Dakshina</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black text-[#E65100]">₹{activeDham.price}</span>
                        <span className="text-xs text-stone-400 line-through">₹{activeDham.originalPrice}</span>
                      </div>
                    </div>

                    <a
                      href="#prasad-store"
                      className="btn-gold-luxury text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-md hover:shadow-lg transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Order This Hamper</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
