"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  ShieldCheck,
} from "lucide-react";
import { DiyaIcon } from "@/components/icons/VedicIcons";

interface UpcomingPujaSlide {
  id: string;
  pujaId: string;
  tithi: string;
  pujaTitle: string;
  hindiSubtitle: string;
  templeName: string;
  location: string;
  devoteeCount: string;
  startingPrice: number;
  imageSrc: string;
  imageAlt: string;
}

const UPCOMING_PUJA_SLIDES: UpcomingPujaSlide[] = [
  {
    id: "kashi-pradosh",
    pujaId: "rudrabhishek-kashi",
    tithi: "Shukravar Visesh / Pradosh Vrat",
    pujaTitle: "Kashi Vishwanath Maha Rudrabhishek",
    hindiSubtitle: "काशी विश्वनाथ महा रुद्राभिषेक एवं गोत्र संकल्प",
    templeName: "Shri Kashi Vishwanath Dham",
    location: "Varanasi, Uttar Pradesh",
    devoteeCount: "4,200+ Devotees Registered",
    startingPrice: 501,
    imageSrc: "/hero_vedic_altar_banner.jpg",
    imageAlt: "Shri Kashi Vishwanath Dham Sacred Vedic Puja Altar",
  },
  {
    id: "ayodhya-archana",
    pujaId: "ram-lalla-archana",
    tithi: "Shukla Paksha / Abhijit Muhurat",
    pujaTitle: "Ram Lalla Vishesh Sahasranam Archana",
    hindiSubtitle: "श्री रामलला विशेष सहस्रनाम अर्चना",
    templeName: "Shri Ram Janmabhoomi Mandir",
    location: "Ayodhya Dham, Uttar Pradesh",
    devoteeCount: "3,850+ Devotees Registered",
    startingPrice: 501,
    imageSrc: "/hero_ayodhya_ram_mandir_altar.jpg",
    imageAlt: "Ayodhya Ram Mandir Sanctum Altar",
  },
  {
    id: "vrindavan-seva",
    pujaId: "banke-bihari-chhappan-bhog-seva",
    tithi: "Ekadashi Visesh / Sandhya Aarti",
    pujaTitle: "Banke Bihari Chhappan Bhog Seva",
    hindiSubtitle: "श्री बांके बिहारी छप्पन भोग एवं श्रृंगार सेवा",
    templeName: "Shri Banke Bihari Mandir",
    location: "Vrindavan Dham, Mathura",
    devoteeCount: "2,940+ Devotees Registered",
    startingPrice: 501,
    imageSrc: "/hero_vrindavan_banke_bihari_altar.jpg",
    imageAlt: "Vrindavan Banke Bihari Dham Sanctum Altar",
  },
  {
    id: "haridwar-aarti",
    pujaId: "haridwar-ganga-aarti-sankalp",
    tithi: "Purnima Visesh / Sandhya Aarti",
    pujaTitle: "Har Ki Pauri Ganga Aarti & Deepdaan",
    hindiSubtitle: "हर की पौड़ी माँ गंगा विशेष आरती संकल्प",
    templeName: "Har Ki Pauri Brahma Kund",
    location: "Haridwar, Uttarakhand",
    devoteeCount: "3,120+ Devotees Registered",
    startingPrice: 501,
    imageSrc: "/hero_haridwar_ganga_aarti_altar.jpg",
    imageAlt: "Haridwar Har Ki Pauri Ganga Aarti Altar",
  },
];

export default function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      duration: 28,
      skipSnaps: false,
    },
    [
      Autoplay({
        delay: 4500,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  const currentSlide = UPCOMING_PUJA_SLIDES[selectedIndex] || UPCOMING_PUJA_SLIDES[0];

  return (
    <section
      id="hero-section"
      className="relative overflow-hidden bg-[#180404] text-white border-b border-[#D4AF37]/60"
    >
      {/* Background Embla Carousel */}
      <div className="absolute inset-0 overflow-hidden z-0" ref={emblaRef}>
        <div className="flex h-full touch-pan-y">
          {UPCOMING_PUJA_SLIDES.map((slide, index) => {
            const isActive = index === selectedIndex;
            return (
              <div
                key={slide.id}
                className="relative flex-[0_0_100%] h-full min-w-0 select-none overflow-hidden"
              >
                <img
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                    isActive ? "scale-105 opacity-100" : "scale-100 opacity-0"
                  }`}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Rich Devotional Gradient Overlay for High Legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#180404]/90 via-[#180404]/70 to-[#180404]/45 pointer-events-none z-10" />

      {/* Carousel Arrows (Desktop) */}
      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Previous puja"
        className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 border border-[#D4AF37]/70 text-amber-200 items-center justify-center transition cursor-pointer backdrop-blur-sm"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Next puja"
        className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 border border-[#D4AF37]/70 text-amber-200 items-center justify-center transition cursor-pointer backdrop-blur-sm"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Platform Identity & Headline */}
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7A1B1B]/90 border border-[#D4AF37]/70 text-amber-100 text-xs font-semibold shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Upcoming Auspicious Pujas &amp; Festivals</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.18]">
              Perform Sacred{" "}
              <span className="gold-foil-text font-black">Vedic Pujas</span> &amp;{" "}
              Chadhava at India&apos;s Revered Mandirs
            </h1>

            <p className="font-devanagari text-sm sm:text-base text-amber-200/95 font-medium">
              {currentSlide.hindiSubtitle}
            </p>

            <p className="text-stone-200 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Book personalized Gotra Sankalp pujas performed by temple Acharyas. Receive your consecrated WhatsApp video darshan and sanctified temple prasad at home.
            </p>

            {/* Trust Micro-Bar */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs text-amber-100/90 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                Verified Mandir Pandits
              </span>
              <span className="inline-flex items-center gap-1.5">
                <DiyaIcon className="w-4 h-4 text-[#D4AF37]" />
                1080p Sankalp Video Proof
              </span>
            </div>
          </div>

          {/* Right: Upcoming Auspicious Puja Hero Card */}
          <div className="lg:col-span-5">
            <div
              key={currentSlide.id}
              className="bg-[#FFFDF9] text-[#261612] rounded-2xl border-2 border-[#D4AF37] shadow-2xl overflow-hidden animate-in fade-in duration-300"
            >
              {/* Card Top Banner */}
              <div className="bg-gradient-to-r from-[#5E1212] via-[#7A1B1B] to-[#5E1212] px-4 py-2.5 flex items-center justify-between text-amber-100 border-b border-[#D4AF37]/50">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{currentSlide.tithi}</span>
                </div>
                <span className="text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 px-2 py-0.5 rounded-full">
                  Sankalp Open
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#7A1B1B] mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#E65100] shrink-0" />
                    <span>{currentSlide.templeName}</span>
                    <span className="text-stone-400">•</span>
                    <span className="text-stone-500 font-medium">{currentSlide.location}</span>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#261612] leading-snug">
                    {currentSlide.pujaTitle}
                  </h2>
                </div>

                {/* Live Devotee Counter */}
                <div className="flex items-center justify-between bg-[#FAF5EB] border border-[#E8DFCE] rounded-xl px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#E65100]/15 text-[#E65100] flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#261612]">
                        {currentSlide.devoteeCount}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        Includes Gotra Sankalp &amp; Prasad
                      </p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                </div>

                {/* Primary & Secondary CTAs (44px+ touch targets) */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <Link
                    id="hero-cta-puja"
                    href={`/puja-booking?puja=${currentSlide.pujaId}`}
                    className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E65100] to-[#BF360C] hover:from-[#BF360C] hover:to-[#9F2B07] text-white font-bold text-sm px-5 py-3 rounded-xl shadow-md transition active:scale-[0.98]"
                  >
                    <Flame className="w-4 h-4 text-amber-200 shrink-0" />
                    <span>Book Sankalp (₹{currentSlide.startingPrice}+)</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>

                  <Link
                    id="hero-cta-chadhava"
                    href="/chadhava"
                    className="min-h-[46px] inline-flex items-center justify-center gap-1.5 bg-[#FFF9EE] hover:bg-amber-100/80 text-[#7A1B1B] font-bold text-sm px-4 py-3 rounded-xl border border-[#D4AF37] transition"
                  >
                    <span>Chadhava ₹101+</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Carousel Dots */}
            <div className="flex justify-center items-center gap-2 pt-3">
              {UPCOMING_PUJA_SLIDES.map((slide, index) => {
                const isActive = index === selectedIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => scrollTo(index)}
                    aria-label={`Select ${slide.templeName}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-8 bg-[#D4AF37] shadow-sm"
                        : "w-2.5 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
