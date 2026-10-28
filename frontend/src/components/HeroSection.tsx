"use client";

import React, { useState, useEffect } from "react";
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
  Check,
  Clock,
  Video,
  Award,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
  BajrangFlagIcon,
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
  icon: React.ReactNode;
}

const DHAM_SHOWCASES: DhamShowcase[] = [
  {
    id: "kashi",
    name: "Shri Kashi Vishwanath Dham",
    hindiName: "श्री काशी विश्वनाथ ज्योतिर्लिंग • वाराणसी",
    mantra: "॥ ॐ नमः शिवाय • हर हर महादेव ॥",
    deity: "Mahadev Lord Shiva",
    tagline: "Sacred Moksha Dhara & Daily Bhasma Aarti Sanctum",
    image: "/hero_kashi_temple.jpg",
    alt: "Kashi Vishwanath Temple and Grand Ganga Aarti at Night",
    price: 551,
    originalPrice: 751,
    offeringName: "Kashi Vishwanath Jyotirlinga Mahaprasad",
    inclusions: [
      "Pure Desi Ghee Lal Peda",
      "Holy Gangajal Crystal Vial (50ml)",
      "Kashi Bhasma & Sanctified Belpatra",
      "Sacred Raksha Kalava & Rudraksha",
    ],
    ctaLink: "#prasad-store",
    icon: <TrishulIcon className="w-4 h-4 text-amber-300" />,
  },
  {
    id: "ayodhya",
    name: "Shri Ayodhya Ram Janmabhoomi",
    hindiName: "श्री अयोध्या धाम • प्रभु राम लला",
    mantra: "॥ सियावर रामचंद्र की जय • जय श्री राम ॥",
    deity: "Prabhu Shri Ram Lalla",
    tagline: "Divine Janmabhoomi Consecrated on the Holy Sarayu",
    image: "/hero_ayodhya_mandir.jpg",
    alt: "Ayodhya Ram Mandir Sanctum & Sacred Sarayu River",
    price: 501,
    originalPrice: 701,
    offeringName: "Ayodhya Ram Mandir Consecrated Prasad",
    inclusions: [
      "Pure Desi Ghee Besan Laddoo",
      "Pavitra Sarayu Jal Holy Vial",
      "Ram Lalla Charan Paduka Replica",
      "Sanctified Tulsi Mala & Angavastram",
    ],
    ctaLink: "#prasad-store",
    icon: <BowArrowIcon className="w-4 h-4 text-amber-300" />,
  },
  {
    id: "vrindavan",
    name: "Shri Banke Bihari Mandir",
    hindiName: "श्री वृन्दावन धाम • ठाकुर बांके बिहारी",
    mantra: "॥ राधे राधे • श्री कुंज बिहारी श्री हरिदास ॥",
    deity: "Thakur Banke Bihari Ji",
    tagline: "Sacred Leela Sthali of Sweet Radha-Krishna Bhakti",
    image: "/hero_vrindavan_dham.jpg",
    alt: "Vrindavan Banke Bihari Mandir & Yamuna Ghats",
    price: 451,
    originalPrice: 651,
    offeringName: "Banke Bihari Chhappan Bhog & Mathura Peda",
    inclusions: [
      "Authentic Mathura Kheer Peda",
      "Sacred Brajraj Holy Sand & Chandan",
      "Pavitra Yamuna Jal Sacred Vial",
      "Consecrated Peacock Feather Keepsake",
    ],
    ctaLink: "#prasad-store",
    icon: <PeacockFeatherIcon className="w-4 h-4 text-amber-300" />,
  },
  {
    id: "box",
    name: "Royal Mahaprasad Hamper",
    hindiName: "शाही महाप्रसाद थाली • सर्व तीर्थ",
    mantra: "॥ ॐ नमो भगवते वासुदेवाय ॥",
    deity: "All Holy Tirthas",
    tagline: "Golden Silk Presentation Box with Brass Diya & Gangajal",
    image: "/hero_prasad_box.jpg",
    alt: "Royal Temple Prasad Box with Diya, Gangajal & Sweets",
    price: 551,
    originalPrice: 751,
    offeringName: "Royal Consecrated Mahaprasad Box",
    inclusions: [
      "Pure Desi Ghee Banarasi Peda (250g)",
      "Holy Gangajal Crystal Vial (50ml)",
      "Sacred Raksha Sutra & Kalava",
      "Pure Brass Akhand Diya & Kumkum",
    ],
    ctaLink: "#prasad-store",
    icon: <DiyaIcon className="w-4 h-4 text-amber-300" />,
  },
];

export default function HeroSection() {
  const { pincode, pincodeCity, deliveryDays, isServiceable, checkPincode } =
    useCart();
  const [pinInput, setPinInput] = useState(pincode);
  const [activeDhamIndex, setActiveDhamIndex] = useState(0);

  // Auto rotate Dham every 6 seconds if user is idle
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveDhamIndex((prev) => (prev + 1) % DHAM_SHOWCASES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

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
    <section className="relative overflow-hidden bg-radial-[at_50%_0%] from-[#4A0E0E] via-[#350A0A] to-[#1F0505] text-white pt-3 sm:pt-6 pb-10 sm:pb-14 border-b-2 border-[#D4AF37] shadow-2xl">
      {/* Background Sacred Yantra / Mandala Watermark */}
      <div className="absolute inset-0 opacity-[0.045] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:28px_28px]" />

      {/* Royal Subtle Golden & Saffron Aura Glows */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#D4AF37]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -left-32 w-[450px] h-[450px] bg-[#E65100]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-[450px] h-[450px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Auspicious Inscription Pill */}
        <div className="text-center mb-3 sm:mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/50 border border-[#D4AF37]/70 shadow-lg backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
            <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
            <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold text-amber-200 uppercase tracking-widest">
              पवित्र तीर्थ सेवा • 100% Mandir Authenticated • Dispatched Daily
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          
          {/* Left Column: Royal Headline, Devanagari Invocation, CTAs & Delivery Verification */}
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            
            {/* Main Headline - Refined Font Size */}
            <h1 className="font-serif text-2xl xs:text-3xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-tight text-white leading-[1.2]">
              Receive Sacred Mandir Blessings &{" "}
              <span className="relative inline-block">
                <span className="gold-foil-text font-black">
                  Consecrated Prasad
                </span>
                <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#FF6F00] to-transparent rounded-full" />
              </span>{" "}
              at Your Home Altar
            </h1>

            {/* Devanagari Sacred Shloka Ribbon */}
            <div className="p-3 sm:p-3.5 rounded-2xl bg-black/40 border border-[#D4AF37]/50 backdrop-blur-sm shadow-inner space-y-1">
              <p className="font-devanagari text-xs xs:text-sm sm:text-base font-bold text-amber-300 tracking-wide leading-relaxed">
                ॥ घर बैठे प्राप्त करें काशी, अयोध्या एवं वृन्दावन धाम का सिद्ध महाप्रसाद ॥
              </p>
              <p className="text-[11px] sm:text-xs text-amber-100/80 font-serif italic leading-relaxed">
                Consecrated directly at the sanctum sanctorum during morning Mangala Aarti. Delivered with sacred Ganga Jal, holy Bhasma, and Matha Trust certificate.
              </p>
            </div>

            {/* Action Buttons - In A Single Row */}
            <div className="flex flex-row items-center justify-center lg:justify-start gap-2 sm:gap-3.5 pt-0.5 w-full max-w-xl mx-auto lg:mx-0">
              <a
                href="#prasad-store"
                className="flex-1 btn-gold-luxury text-white font-extrabold px-2.5 sm:px-6 py-3 rounded-xl shadow-xl hover:scale-[1.02] transition-all text-[11px] sm:text-sm flex items-center justify-center gap-1.5 ring-1 sm:ring-2 ring-[#D4AF37]/60 cursor-pointer text-center whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-200 flex-shrink-0" />
                <span>Order Consecrated Prasad</span>
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-amber-200 flex-shrink-0 hidden xs:inline" />
              </a>

              <Link
                href="/puja-booking"
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-amber-200 font-bold px-2.5 sm:px-5 py-3 rounded-xl border border-[#D4AF37]/70 backdrop-blur-md transition-all text-[11px] sm:text-sm shadow-lg cursor-pointer text-center whitespace-nowrap"
              >
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF6F00] flex-shrink-0" />
                <span>Book Live Vedic Puja</span>
              </Link>
            </div>

            {/* Sleek Pincode Freshness Check Strip */}
            <div className="bg-black/45 backdrop-blur-md p-3 sm:p-3.5 rounded-2xl border border-[#D4AF37]/40 shadow-xl max-w-xl mx-auto lg:mx-0 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-amber-200 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> Check Delivery to Your City
                </span>
                <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-700">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> Tamper-Proof Sealed
                </span>
              </div>

              <form onSubmit={handlePincodeSubmit} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter 6-digit delivery PIN (e.g. 221001, 110001)"
                  className="flex-1 px-3 py-1.5 sm:py-2 rounded-xl border border-[#D4AF37]/40 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-xs sm:text-sm font-semibold text-white bg-black/60 placeholder-amber-200/40"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] hover:from-[#E5C158] hover:to-[#D4AF37] text-[#3D0C0C] font-black px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center gap-1 whitespace-nowrap active:scale-95 cursor-pointer"
                >
                  <span>Verify</span>
                </button>
              </form>

              {/* Quick Preset Buttons */}
              <div className="flex items-center gap-1.5 flex-wrap text-[10px] text-amber-200/60">
                <span className="font-semibold text-amber-200">Quick Test:</span>
                <button
                  type="button"
                  onClick={() => setPresetPincode("221001")}
                  className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-amber-200 border border-white/20 transition cursor-pointer"
                >
                  Kashi 221001
                </button>
                <button
                  type="button"
                  onClick={() => setPresetPincode("224123")}
                  className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-amber-200 border border-white/20 transition cursor-pointer"
                >
                  Ayodhya 224123
                </button>
                <button
                  type="button"
                  onClick={() => setPresetPincode("110001")}
                  className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-amber-200 border border-white/20 transition cursor-pointer"
                >
                  Delhi 110001
                </button>
                <button
                  type="button"
                  onClick={() => setPresetPincode("400001")}
                  className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-amber-200 border border-white/20 transition cursor-pointer"
                >
                  Mumbai 400001
                </button>
              </div>

              {/* Result Pill */}
              {isServiceable && (
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 bg-emerald-950/70 p-2 rounded-xl border border-emerald-600/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>
                    Serviceable for <strong>{pincodeCity}</strong> • Guaranteed dispatch in{" "}
                    <span className="text-[#FFB300] underline">{deliveryDays} Days</span>!
                  </span>
                </div>
              )}
            </div>

            {/* 4 Pillars Trust Metrics */}
            <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[#D4AF37]/30 max-w-xl mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <p className="text-sm xs:text-base sm:text-lg font-black text-[#D4AF37]">50,000+</p>
                <p className="text-[10px] font-medium text-amber-200/70">Devotees</p>
              </div>
              <div className="text-center lg:text-left border-l border-[#D4AF37]/30 pl-2">
                <p className="text-sm xs:text-base sm:text-lg font-black text-[#D4AF37]">100% Satvik</p>
                <p className="text-[10px] font-medium text-amber-200/70">Cow Ghee</p>
              </div>
              <div className="text-center lg:text-left border-l border-[#D4AF37]/30 pl-2">
                <p className="text-sm xs:text-base sm:text-lg font-black text-[#D4AF37]">4.98 ★</p>
                <p className="text-[10px] font-medium text-amber-200/70">Rating</p>
              </div>
              <div className="text-center lg:text-left border-l border-[#D4AF37]/30 pl-2">
                <p className="text-sm xs:text-base sm:text-lg font-black text-[#D4AF37]">30 Days</p>
                <p className="text-[10px] font-medium text-amber-200/70">Freshness</p>
              </div>
            </div>

          </div>

          {/* Right Column: Royal Temple Sanctuary Interactive Showcase (Reduced Top Spacing) */}
          <div className="lg:col-span-5 space-y-2 mt-1 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Sacred Tirth Selector Tabs - Single Row */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-black/60 rounded-xl border border-[#D4AF37]/60 mb-2 shadow-xl backdrop-blur-md">
                {DHAM_SHOWCASES.map((dham, idx) => (
                  <button
                    key={dham.id}
                    onClick={() => setActiveDhamIndex(idx)}
                    className={`py-1.5 px-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center text-center cursor-pointer truncate ${
                      activeDhamIndex === idx
                        ? "bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#3D0C0C] font-extrabold shadow-md"
                        : "text-amber-200/75 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span>
                      {dham.id === "kashi"
                        ? "Kashi"
                        : dham.id === "ayodhya"
                        ? "Ayodhya"
                        : dham.id === "vrindavan"
                        ? "Vrindavan"
                        : "Hamper"}
                    </span>
                  </button>
                ))}
              </div>

              {/* Royal Temple Arch Framing Card */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-b from-[#2D0A0A] to-[#170404] border-2 border-[#D4AF37]/60 shadow-2xl p-2 sm:p-2.5">
                
                {/* Temple Card Header - Compact */}
                <div className="flex items-center justify-between pb-1.5 px-1 border-b border-[#D4AF37]/40">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-7 h-7 rounded-full bg-amber-500/20 border border-[#D4AF37] text-amber-300 font-bold flex items-center justify-center flex-shrink-0 shadow-inner">
                      {activeDham.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold text-[#D4AF37] tracking-wider uppercase truncate">
                        {activeDham.hindiName}
                      </p>
                      <p className="text-xs sm:text-sm font-serif font-bold text-white truncate">
                        {activeDham.name}
                      </p>
                    </div>
                  </div>
                  <span className="text-[9px] font-extrabold bg-[#D4AF37] text-[#3D0C0C] px-2 py-0.5 rounded-full shadow-md flex-shrink-0">
                    ✨ Consecrated Daily
                  </span>
                </div>

                {/* Majestic Image Visual with Dedicated Rotating Gradient Border Ring */}
                <div className="relative rounded-2xl overflow-hidden p-[2.5px] sm:p-[3px] mt-1.5 shadow-2xl">
                  {/* Moving / Rotating Gradient Border Ring Directly On Image Border */}
                  <div className="animated-border-glow pointer-events-none" />
                  <div className="animated-border-ring pointer-events-none" />

                  {/* Inner Image Container */}
                  <div className="relative z-10 h-56 sm:h-64 rounded-[13px] sm:rounded-[14px] overflow-hidden group shadow-inner">
                    <img
                      src={activeDham.image}
                      alt={activeDham.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    
                    {/* Inner Golden Rim */}
                    <div className="absolute inset-0 rounded-[13px] sm:rounded-[14px] ring-1 ring-inset ring-[#D4AF37]/40 pointer-events-none" />

                    {/* Top Floating Badges */}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-black/75 backdrop-blur-md px-2 py-0.5 rounded-full border border-emerald-500/60 text-[9px] sm:text-[10px] font-bold text-emerald-300 shadow-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>SANCTUM LIVE</span>
                    </div>

                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-black/75 backdrop-blur-md px-2 py-0.5 rounded-full border border-[#D4AF37]/60 text-[9px] sm:text-[10px] font-bold text-amber-300 shadow-md">
                      <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                      <span>Aarti Consecrated</span>
                    </div>

                    {/* Bottom Vignette with Mantra */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent flex items-end p-3">
                      <div className="text-white space-y-0.5 w-full">
                        <p className="text-xs sm:text-sm font-devanagari text-amber-300 font-bold drop-shadow">
                          {activeDham.mantra}
                        </p>
                        <p className="text-[10px] sm:text-[11px] text-amber-100/90 font-medium line-clamp-1">
                          {activeDham.tagline}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                  {/* 4 Inclusions Pill Grid */}
                  <div className="p-2 sm:p-2.5 bg-black/40 rounded-xl border border-[#D4AF37]/30 mt-2 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-amber-200">
                      <span className="uppercase tracking-wider">Sanctified Inclusions:</span>
                      <span className="text-[9px] text-emerald-300 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-700">
                        4 Offerings
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1">
                      {activeDham.inclusions.map((inc, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-amber-100/90 bg-white/5 px-2 py-1 rounded-md border border-white/10 font-medium"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] flex-shrink-0" />
                          <span className="truncate">{inc}</span>
                        </div>
                      ))}
                    </div>

                    {/* Dakshina & Direct Order Action */}
                    <div className="pt-2 border-t border-[#D4AF37]/30 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[9px] text-amber-200/60 font-semibold block uppercase">Dakshina</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl sm:text-2xl font-black text-[#D4AF37]">₹{activeDham.price}</span>
                          <span className="text-xs text-amber-200/40 line-through">₹{activeDham.originalPrice}</span>
                        </div>
                      </div>

                      <a
                        href="#prasad-store"
                        className="btn-gold-luxury text-white text-[11px] sm:text-xs font-bold py-2 px-3 sm:px-4 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-1 cursor-pointer ring-1 ring-[#D4AF37]/50"
                      >
                        <span>Order This Hamper</span>
                        <ArrowRight className="w-3 h-3" />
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
