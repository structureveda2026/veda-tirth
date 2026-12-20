"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, MapPin, Package, ShieldCheck, Video } from "lucide-react";
import { btnPrimary, btnSecondary } from "./shared";

interface UpcomingPujaSlide {
  id: string;
  pujaId: string;
  tithi: string;
  pujaTitle: string;
  hindiTitle: string;
  templeName: string;
  location: string;
  startingPrice: number;
  imageSrc: string;
  imageAlt: string;
}

/* Same upcoming pujas as before; pujaId values match ids in data/pujaData.ts */
const UPCOMING_PUJA_SLIDES: UpcomingPujaSlide[] = [
  {
    id: "kashi-pradosh",
    pujaId: "rudrabhishek-kashi",
    tithi: "Shukravar Vishesh · Pradosh Vrat",
    pujaTitle: "Kashi Vishwanath Maha Rudrabhishek",
    hindiTitle: "काशी विश्वनाथ महा रुद्राभिषेक एवं गोत्र संकल्प",
    templeName: "Shri Kashi Vishwanath Dham",
    location: "Varanasi, Uttar Pradesh",
    startingPrice: 501,
    imageSrc: "/hero_vedic_altar_banner.jpg",
    imageAlt: "Shri Kashi Vishwanath Dham puja altar",
  },
  {
    id: "ayodhya-archana",
    pujaId: "ram-lalla-archana",
    tithi: "Shukla Paksha · Abhijit Muhurat",
    pujaTitle: "Ram Lalla Vishesh Sahasranam Archana",
    hindiTitle: "श्री रामलला विशेष सहस्रनाम अर्चना",
    templeName: "Shri Ram Janmabhoomi Mandir",
    location: "Ayodhya Dham, Uttar Pradesh",
    startingPrice: 501,
    imageSrc: "/hero_ayodhya_ram_mandir_altar.jpg",
    imageAlt: "Ayodhya Ram Mandir sanctum altar",
  },
  {
    id: "vrindavan-seva",
    pujaId: "banke-bihari-chhappan-bhog-seva",
    tithi: "Ekadashi Vishesh · Sandhya Aarti",
    pujaTitle: "Banke Bihari Chhappan Bhog Seva",
    hindiTitle: "श्री बांके बिहारी छप्पन भोग एवं श्रृंगार सेवा",
    templeName: "Shri Banke Bihari Mandir",
    location: "Vrindavan Dham, Mathura",
    startingPrice: 501,
    imageSrc: "/hero_vrindavan_banke_bihari_altar.jpg",
    imageAlt: "Vrindavan Banke Bihari sanctum altar",
  },
  {
    id: "haridwar-aarti",
    // was "haridwar-ganga-aarti-sankalp", which matches no puja — fixed to the real id
    pujaId: "ganga-aarti-sankalp-haridwar",
    tithi: "Purnima Vishesh · Sandhya Aarti",
    pujaTitle: "Har Ki Pauri Ganga Aarti & Deepdaan",
    hindiTitle: "हर की पौड़ी माँ गंगा विशेष आरती संकल्प",
    templeName: "Har Ki Pauri Brahma Kund",
    location: "Haridwar, Uttarakhand",
    startingPrice: 501,
    imageSrc: "/hero_haridwar_ganga_aarti_altar.jpg",
    imageAlt: "Haridwar Har Ki Pauri Ganga Aarti",
  },
];

const TRUST = [
  { icon: ShieldCheck, label: "Temple Acharyas" },
  { icon: Video, label: "Sankalp video on WhatsApp" },
  { icon: Package, label: "Prasad at your home" },
];

function UpcomingPujaCard() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 28 }, [
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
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

  return (
    <div className="bg-[#FFF9EF] rounded-[14px] border border-[#E3D3B3] shadow-[0_12px_32px_rgba(90,10,15,0.18)] overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#7E0F15] text-[#FBE9D0]">
        <span className="text-[13px] font-semibold tracking-wide uppercase">Upcoming puja</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous puja"
            className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[13px] tabular-nums min-w-[36px] text-center" aria-live="polite">
            {selected + 1} / {UPCOMING_PUJA_SLIDES.length}
          </span>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next puja"
            className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {UPCOMING_PUJA_SLIDES.map((slide, i) => (
            <div key={slide.id} className="flex-[0_0_100%] min-w-0">
              <div className="relative h-[150px] sm:h-[170px] overflow-hidden">
                <img
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  className="w-full h-full object-cover"
                  loading={i === 0 ? "eager" : "lazy"}
                />
                <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF9EF]/95 text-[#5A0A0F] text-[13px] font-semibold">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {slide.tithi}
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <p className="flex items-center gap-1.5 text-[14px] text-[#6B5A4A] min-w-0">
                  <MapPin className="w-4 h-4 text-[#B8893A] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {slide.templeName} · {slide.location}
                  </span>
                </p>
                <h2 className="font-veda-serif text-[19px] sm:text-[21px] font-bold text-[#7E0F15] leading-snug mt-1.5">
                  {slide.pujaTitle}
                </h2>
                <p className="font-devanagari text-[14px] text-[#5C1412] mt-0.5 line-clamp-1">{slide.hindiTitle}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[13px] text-[#6B5A4A]">Dakshina from</span>
                    <span className="text-[20px] font-bold text-[#2A1A12]">₹{slide.startingPrice}</span>
                  </div>
                  <Link
                    id={i === 0 ? "hero-cta-puja" : undefined}
                    href={`/puja-booking?puja=${slide.pujaId}`}
                    className={btnPrimary}
                    tabIndex={i === selected ? 0 : -1}
                  >
                    Book Sankalp
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-1.5 pb-3">
        {UPCOMING_PUJA_SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => emblaApi?.scrollTo(i)}
            aria-label={`Show ${s.pujaTitle}`}
            aria-current={i === selected}
            className="p-1.5"
          >
            <span
              className={`block h-2 rounded-full transition-all ${
                i === selected ? "w-6 bg-[#7E0F15]" : "w-2 bg-[#D9A441]/50"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HomeHero() {
  return (
    <section id="hero-section" className="relative bg-[#FEF7E7] border-b border-[#F1DDBB] overflow-hidden">
      {/* Background photograph: right side on desktop, faded top band on mobile */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/hero_pandit_puja_source.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-y-0 right-0 h-full w-full lg:w-[68%] object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 lg:hidden bg-gradient-to-b from-[#FEF7E7]/80 via-[#FEF7E7]/93 to-[#FEF7E7]" />
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-[#FEF7E7] from-[34%] via-[#FEF7E7]/80 via-[48%] to-[#FEF7E7]/0 to-[70%]" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-6 min-w-0 text-center lg:text-left">
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D9A441]/60 bg-[#FFF9EF]/90 text-[13px] font-semibold text-[#7E0F15]">
            Kashi · Ayodhya · Vrindavan · Haridwar
          </p>
          <h1 className="font-veda-serif mt-4 text-[32px] sm:text-[44px] lg:text-[50px] font-bold text-[#7E0F15] leading-[1.1] tracking-normal">
            Vedic Puja &amp; Chadhava at India&apos;s revered Mandirs
          </h1>
          <div className="flex items-center justify-center lg:justify-start gap-2.5 my-3" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D9A441]" />
            <span className="font-devanagari text-[15px] font-semibold text-[#9A6B16]">॥ संकल्प · पूजा · प्रसाद ॥</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D9A441]" />
          </div>
          <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#3A2A1E] max-w-[520px] mx-auto lg:mx-0">
            Book a Gotra Sankalp puja performed by temple Acharyas in your family&apos;s name. Receive the video on
            WhatsApp and temple prasad at your home.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <Link href="/all-pujas" className={btnPrimary}>
              Book a Puja
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link id="hero-cta-chadhava" href="/chadhava" className={btnSecondary}>
              Offer Chadhava · ₹101+
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 text-[14px] font-medium text-[#3A2A1E]">
                <Icon className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 min-w-0 w-full max-w-[440px] mx-auto lg:max-w-none">
          <UpcomingPujaCard />
        </div>
      </div>
    </section>
  );
}
