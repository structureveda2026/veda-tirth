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
      className="relative overflow-hidden bg-[#111111] text-white border-b border-[#EAEAEA]"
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

      {/* High-Contrast Dark Scrim for Legibility */}
      <div className="absolute inset-0 bg-[#111111]/68 pointer-events-none z-10" />

      {/* Carousel Arrows (Desktop) */}
      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Previous puja"
        className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-[10px] bg-[#111111]/80 hover:bg-[#FFD21F] border border-[#D9A441] text-white hover:text-[#111111] items-center justify-center transition cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Next puja"
        className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-[10px] bg-[#111111]/80 hover:bg-[#FFD21F] border border-[#D9A441] text-white hover:text-[#111111] items-center justify-center transition cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 min-h-[420px] lg:min-h-[500px] flex items-center relative z-20">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Platform Identity & Headline */}
          <div className="lg:col-span-7 space-y-3.5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#C62828] text-white text-[12px] leading-[18px] font-semibold">
              <span className="w-2 h-2 rounded-[4px] bg-[#FFD21F]" />
              <span>Upcoming Auspicious Pujas &amp; Festivals</span>
            </div>

            <h1 className="font-sans text-[30px] leading-[38px] sm:text-[40px] sm:leading-[48px] font-bold tracking-[-0.01em] text-white">
              Perform{" "}
              <span className="text-[#D9A441]">Vedic Pujas</span> &amp;{" "}
              Chadhava at India&apos;s Revered Mandirs
            </h1>

            <p className="font-devanagari text-[16px] text-[#FFD21F] font-medium">
              {currentSlide.hindiSubtitle}
            </p>

            <p className="text-[#FFFFFF] text-[16px] leading-[26px] max-w-xl mx-auto lg:mx-0">
              Book personalized Gotra Sankalp pujas performed by temple Acharyas. Receive your WhatsApp video darshan and temple prasad at home.
            </p>

            {/* Trust Micro-Bar */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-1 text-[14px] leading-[22px] text-white font-medium">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D9A441]" />
                Verified Mandir Pandits
              </span>
              <span className="inline-flex items-center gap-2">
                <DiyaIcon className="w-4 h-4 text-[#D9A441]" />
                1080p Sankalp Video Proof
              </span>
            </div>
          </div>

          {/* Right: Upcoming Auspicious Puja Hero Card */}
          <div className="lg:col-span-5">
            <div
              key={currentSlide.id}
              className="bg-[#FFFFFF] text-[#111111] rounded-[12px] border border-[#EAEAEA] shadow-[0_6px_20px_rgba(17,17,17,0.12)] overflow-hidden"
            >
              {/* Card Top Banner */}
              <div className="bg-[#FFF8DB] px-4 py-2.5 flex items-center justify-between text-[#111111] border-b border-[#EAEAEA]">
                <div className="flex items-center gap-2 text-[14px] font-semibold">
                  <Calendar className="w-4 h-4 text-[#C62828]" />
                  <span>{currentSlide.tithi}</span>
                </div>
                <span className="text-[12px] leading-[18px] font-semibold bg-[#FFD21F] text-[#111111] px-2.5 py-0.5 rounded-[6px] whitespace-nowrap shrink-0">
                  Sankalp Open
                </span>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 space-y-3.5">
                <div>
                  <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#C62828] mb-1 min-w-0">
                    <MapPin className="w-4 h-4 text-[#C62828] shrink-0" />
                    <span className="truncate">{currentSlide.templeName}</span>
                    <span className="text-[#555555] shrink-0">•</span>
                    <span className="text-[#555555] font-normal truncate">{currentSlide.location}</span>
                  </div>
                  <h2 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111]">
                    {currentSlide.pujaTitle}
                  </h2>
                </div>

                {/* Live Devotee Counter */}
                <div className="flex items-center justify-between bg-[#FFF8DB] border border-[#EAEAEA] rounded-[10px] px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] border border-[#EAEAEA] text-[#111111] flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-[#111111]">
                        {currentSlide.devoteeCount}
                      </p>
                      <p className="text-[14px] text-[#555555]">
                        Includes Gotra Sankalp &amp; Prasad
                      </p>
                    </div>
                  </div>
                </div>

                {/* Primary & Secondary CTAs (1 filled + 1 outline) */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <Link
                    id="hero-cta-puja"
                    href={`/puja-booking?puja=${currentSlide.pujaId}`}
                    className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white font-semibold text-[16px] px-5 py-3 rounded-[10px] transition-colors"
                  >
                    <Flame className="w-4 h-4 text-white shrink-0" />
                    <span>Book Sankalp (₹{currentSlide.startingPrice}+)</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>

                  <Link
                    id="hero-cta-chadhava"
                    href="/chadhava"
                    className="min-h-[46px] inline-flex items-center justify-center gap-1.5 bg-[#FFFFFF] hover:bg-[#FFF8DB] border border-[#111111] text-[#111111] font-semibold text-[16px] px-4 py-3 rounded-[10px] transition-colors"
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
                    className={`h-2.5 rounded-[4px] transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-8 bg-[#FFD21F]"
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
