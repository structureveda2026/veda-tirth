"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, MapPin, Package, ShieldCheck, Video } from "lucide-react";
import { btnPrimary } from "./shared";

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
  { icon: Video, label: "Video on WhatsApp" },
  { icon: Package, label: "Prasad at home" },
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
    <div className="bg-[#FFF9EF] rounded-[16px] border border-[#D9A441]/70 shadow-[0_16px_40px_rgba(0,0,0,0.35)] overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-2 bg-[#7E0F15] text-[#FBE9D0]">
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
    <section id="hero-section" className="relative isolate overflow-hidden bg-[#3D0A0A] text-[#FBE9D0]">
      {/* Background: Kashi ghat aarti, with a deep maroon wash (no white haze) */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <img
          src="/hero_kashi_temple.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-[62%_center] hero-kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A0507]/55 via-[#3D0A0A]/80 to-[#3D0A0A] lg:hidden" />
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-[#2A0507]/95 via-[#3D0A0A]/75 via-[45%] to-[#3D0A0A]/20" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#2A0507]/70 to-transparent" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 pb-8 sm:pt-5 sm:pb-10 lg:pt-6 lg:pb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 min-w-0 text-center lg:text-left">
          <p className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D9A441]/50 bg-white/5 backdrop-blur-sm text-[13px] font-semibold text-[#F3D58A]">
            Kashi · Ayodhya · Vrindavan · Haridwar
          </p>

          <p className="font-devanagari sm:mt-4 text-[17px] sm:text-[19px] font-semibold text-[#F3D58A]">
            ॥ श्रद्धा से संकल्प, मंदिर से प्रसाद ॥
          </p>
          <h1 className="font-veda-serif mt-2 text-[34px] sm:text-[46px] lg:text-[56px] font-bold text-white leading-[1.08] tracking-normal">
            Vedic Puja &amp; Chadhava at{" "}
<span className="text-[#F3D58A]">India&apos;s revered Mandirs</span>
          </h1>
          <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.65] text-[#FBE9D0]/90 max-w-[560px] mx-auto lg:mx-0">
            Book a Gotra Sankalp puja performed by temple Acharyas in your family&apos;s name. Receive the video on
            WhatsApp and temple prasad at your home.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <Link
              href="/all-pujas"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full bg-[#F3D58A] hover:bg-[#E9C46A] text-[#3D0A0A] text-[16px] font-bold transition-colors"
            >
              Book a Puja
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              id="hero-cta-chadhava"
              href="/chadhava"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full border border-[#F3D58A]/60 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white text-[16px] font-semibold transition-colors"
            >
              Offer Chadhava · ₹101+
            </Link>
          </div>

          <ul className="mt-5 flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#FBE9D0]/90">
                <Icon className="w-4 h-4 text-[#F3D58A]" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 min-w-0 w-full max-w-[440px] mx-auto lg:max-w-none text-left">
          <UpcomingPujaCard />
        </div>
      </div>

      {/* gold ornamental edge */}
      <div className="h-1.5 bg-gradient-to-r from-[#7E0F15] via-[#D9A441] to-[#7E0F15]" aria-hidden="true" />
    </section>
  );
}
