"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { Sparkles, ArrowRight, Flame, ChevronLeft, ChevronRight } from "lucide-react";
import { DiyaIcon } from "@/components/icons/VedicIcons";

interface HeroSlide {
  id: string;
  dhamName: string;
  pillBadge: string;
  imageSrc: string;
  imageAlt: string;
  isPrasad?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "kashi",
    dhamName: "Shri Kashi Vishwanath Dham",
    pillBadge: "काशी विश्वनाथ ज्योतिर्लिंग • 100% Mandir Authenticated • Daily Dispatch",
    imageSrc: "/hero_vedic_altar_banner.jpg",
    imageAlt: "Sacred Vedic Puja Altar with Diya Flames and Marigold Garlands",
  },
  {
    id: "prasad-thali",
    dhamName: "Vedic Mandir Mahaprasad",
    pillBadge: "दिव्य महाप्रसाद • शुद्ध देशी गाय का घी • 100% सात्विक भोग",
    imageSrc: "/hero_consecrated_prasad_thali.jpg",
    imageAlt: "Consecrated Temple Mahaprasad Pooja Thali with Besan Laddoos, Mathura Peda and Gangajal",
    isPrasad: true,
  },
  {
    id: "ayodhya",
    dhamName: "Shri Ram Janmabhoomi Ayodhya",
    pillBadge: "श्री राम लला जन्मभूमि • नित्य मंगला आरती सिद्ध प्रसाद • अयोध्या धाम",
    imageSrc: "/hero_ayodhya_ram_mandir_altar.jpg",
    imageAlt: "Ayodhya Ram Mandir Sanctum Altar with Consecrated Besan Laddoo and Brass Lamps",
  },
  {
    id: "prasad-box",
    dhamName: "Pavitra Prasad Gift Box",
    pillBadge: "शाही प्रसाद सेवा • गंगाजल एवं रक्षासूत्र सहित • वैक्यूम पैक्ड",
    imageSrc: "/hero_prasad_box_banner.jpg",
    imageAlt: "Consecrated Sacred Temple Prasad Wooden Box with Pure Desi Ghee Sweets",
    isPrasad: true,
  },
  {
    id: "vrindavan",
    dhamName: "Shri Banke Bihari Vrindavan",
    pillBadge: "ठाकुर श्री बांके बिहारी • छप्पन भोग एवं मथुरा पेड़ा • वृन्दावन धाम",
    imageSrc: "/hero_vrindavan_banke_bihari_altar.jpg",
    imageAlt: "Vrindavan Banke Bihari Dham Sanctum Altar with Peacock Feathers and Holy Offerings",
  },
];

export default function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    duration: 18,
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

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

  // Advance once per second, while still respecting pause and reduced motion.
  useEffect(() => {
    if (!emblaApi || isCarouselPaused || prefersReducedMotion) return;

    autoplayTimerRef.current = setInterval(() => {
      emblaApi.scrollNext();
    }, 1000);

    return () => {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    };
  }, [emblaApi, isCarouselPaused, prefersReducedMotion]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const currentSlide = HERO_SLIDES[selectedIndex] || HERO_SLIDES[0];
  const compactBadge = currentSlide.pillBadge.split(" • ")[0].trim();

  return (
    <section
      id="hero-section"
      onMouseEnter={() => setIsCarouselPaused(true)}
      onMouseLeave={() => setIsCarouselPaused(false)}
      onFocusCapture={() => setIsCarouselPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsCarouselPaused(false);
        }
      }}
      className="relative overflow-hidden bg-[#180404] text-white flex flex-col justify-between md:justify-center md:min-h-[min(calc(100svh-96px),760px)] py-5 sm:py-6 md:py-8 border-b border-[#D4AF37]/70"
    >
      {/* Real Horizontal Slide Banner Carousel via Embla Carousel (Smooth Gliding Animation) */}
      <div className="absolute inset-0 overflow-hidden z-0" ref={emblaRef}>
        <div className="flex h-full touch-pan-y">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === selectedIndex;
            return (
              <div
                key={slide.id}
                className="relative flex-[0_0_100%] h-full min-w-0 select-none overflow-hidden"
              >
                {index === 0 ? (
                  <img
                    src="/hero_vedic_altar_banner.jpg"
                    alt={slide.imageAlt}
                    className={`w-full h-full object-cover object-top brightness-100 transition-[transform,opacity] duration-700 ease-out ${
                      isActive ? "scale-104 opacity-100" : "scale-100 opacity-0"
                    }`}
                    loading="eager"
                  />
                ) : (
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    className={`w-full h-full object-cover object-top brightness-100 transition-[transform,opacity] duration-700 ease-out ${
                      isActive ? "scale-104 opacity-100" : "scale-100 opacity-0"
                    }`}
                    loading="lazy"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Ultra-subtle bottom vignette only (Zero dark blanket over the image, preserving 100% natural photo brilliance) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-transparent to-black/35 pointer-events-none z-2" />

      {/* Subtle floating ember lights */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-3">
        <div className="animate-diya-ember w-2.5 h-2.5 left-[15%] bottom-[12%] [animation-delay:0s]" />
        <div className="animate-diya-ember w-2 h-2 left-[80%] bottom-[18%] [animation-delay:2s]" />
      </div>

      {/* Carousel Navigation Arrow - Previous (Desktop/Tablet) */}
      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Previous slide"
        className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 border border-[#D4AF37]/80 text-amber-200 items-center justify-center transition-all duration-300 hover:scale-110 shadow-2xl cursor-pointer backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Carousel Navigation Arrow - Next (Desktop/Tablet) */}
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Next slide"
        className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 border border-[#D4AF37]/80 text-amber-200 items-center justify-center transition-all duration-300 hover:scale-110 shadow-2xl cursor-pointer backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Content: Open, Radiant, Clean (Fits cleanly in 100vh viewport minus navbar) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center space-y-3 sm:space-y-4 md:space-y-4.5 my-auto">
        
        {/* Dynamic Sacred Altar Pill: Glides Smoothly with Current Dham / Prasad */}
        <div className="flex flex-col items-center">
          <div
            key={currentSlide.id}
            className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-black/65 border border-[#D4AF37]/80 shadow-xl backdrop-blur-sm transition-all duration-300 animate-in fade-in zoom-in-95"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
            <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
            <span className="sm:hidden max-w-[calc(100vw-92px)] text-[11px] font-bold text-amber-200 text-center leading-4">
              {compactBadge}
            </span>
            <span className="hidden sm:inline text-xs font-bold text-amber-200 uppercase tracking-wider sm:tracking-widest">
              {currentSlide.pillBadge}
            </span>
          </div>
        </div>

        {/* Crisp Main Headline - Clean, High Legibility with Drop Shadow */}
        <h1 className="font-serif text-xl xs:text-2xl sm:text-4xl md:text-[2.65rem] lg:text-[2.85rem] font-extrabold tracking-tight text-white leading-[1.2] max-w-3xl mx-auto drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
          <span className="hidden sm:inline">Receive </span>
          Sacred Mandir Blessings &{" "}
          <span className="relative inline-block">
            <span className="gold-foil-text font-black drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
              Consecrated Prasad
            </span>
            <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#FF6F00] to-transparent rounded-full" />
          </span>
          <span className="hidden sm:inline"> at Your Home Altar</span>
        </h1>

        {/* Clean Spiritual Subtitle with Devotional Aura */}
        <div className="inline-block px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-xl bg-black/50 backdrop-blur-xs border border-[#D4AF37]/40 max-w-2xl mx-auto">
          <p className="font-devanagari text-xs xs:text-sm sm:text-base md:text-base font-semibold text-amber-200 tracking-wide drop-shadow-md">
            <span className="sm:hidden">॥ सिद्ध धामों का पावन महाप्रसाद आपके घर तक ॥</span>
            <span className="hidden sm:inline">॥ घर बैठे प्राप्त करें काशी, अयोध्या, वृन्दावन एवं हरिद्वार धाम का सिद्ध महाप्रसाद ॥</span>
          </p>
        </div>

        {/* Primary Action Buttons - 1 Compact Horizontal Row on Mobile (flex-col sm:flex-row items-stretch sm:items-center) */}
        <div
          id="hero-cta-container"
          className="flex flex-row items-center justify-center gap-2.5 sm:gap-4 max-w-lg mx-auto pt-1 w-full"
        >
          <a
            id="hero-cta-prasad"
            href="#prasad-store"
            className="flex-1 btn-gold-luxury text-white font-extrabold px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-xl shadow-2xl hover:scale-[1.02] transition-all text-xs sm:text-sm md:text-sm flex items-center justify-center gap-2 ring-1 sm:ring-2 ring-[#D4AF37]/80 cursor-pointer text-center min-h-[46px]"
          >
            <Sparkles className="w-4 h-4 text-amber-200 flex-shrink-0" />
            <span className="leading-tight whitespace-nowrap">
              <span className="hidden sm:inline">Order Consecrated Prasad</span>
              <span className="sm:hidden">Order Prasad</span>
            </span>
            <ArrowRight className="w-4 h-4 text-amber-200 flex-shrink-0 hidden sm:inline" />
          </a>

          <Link
            id="hero-cta-puja"
            href="/puja-booking"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-black/65 hover:bg-black/85 text-amber-200 font-bold px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-xl border-2 border-[#D4AF37]/90 backdrop-blur-sm transition-all text-xs sm:text-sm md:text-sm shadow-2xl cursor-pointer text-center min-h-[46px]"
          >
            <Flame className="w-4 h-4 text-[#FF6F00] flex-shrink-0" />
            <span className="leading-tight whitespace-nowrap">
              <span className="hidden sm:inline">Book Live Vedic Puja</span>
              <span className="sm:hidden">Book Puja</span>
            </span>
          </Link>
        </div>

      </div>

      {/* Luxury Golden Carousel Pagination Indicators */}
      <div className="flex justify-center items-center gap-2 pt-3 sm:pt-4 md:pt-5 relative z-20">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === selectedIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollTo(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.dhamName}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-9 bg-gradient-to-r from-[#D4AF37] via-[#FF6F00] to-[#D4AF37] shadow-md shadow-amber-500/50 ring-1 ring-amber-300"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
