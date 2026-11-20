"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, ShieldCheck, Heart, CheckCircle2, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function DevoteeReviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: false,
    dragFree: false,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  const reviews = [
    {
      name: "Smt. Anuradha Joshi",
      location: "Pune, Maharashtra",
      rating: 5,
      tirth: "Kashi Vishwanath Jyotirlinga Mahaprasad",
      date: "2 days ago",
      comment:
        "My elderly parents could not travel to Kashi due to health. When this consecrated prasad box arrived with authentic Banarasi Lal Peda and fresh sealed Ganga Jal, tears welled in their eyes. The packaging is absolutely royal, pure, and blessed. Har Har Mahadev!",
      tag: "Verified Family Devotee",
      proof: "Ganga Jal & Bhasma Received",
    },
    {
      name: "Rajeshwar & Meenakshi Rao",
      location: "Bengaluru, Karnataka",
      rating: 5,
      tirth: "Shri Ram Lalla Sahasranama Archana & Prasad",
      date: "5 days ago",
      comment:
        "The personalized family Gotra Sankalp video sent on WhatsApp was so clear and divine! The pandit ji chanted our names clearly. The Ram Mandir laddoos and Charan Paduka replica arrived in Bengaluru in 3 days without any damage. Truly a blessed seva!",
      tag: "Verified Sankalp Seva",
      proof: "WhatsApp Video Call Proof",
    },
    {
      name: "Pooja & Amit Aggarwal",
      location: "New Delhi",
      rating: 5,
      tirth: "Banke Bihari Chhappan Bhog & Mathura Peda",
      date: "1 week ago",
      comment:
        "The Mathura Peda tastes exactly like what we receive at the temple gates of Vrindavan. The holy Brajraj dust vial and Radha Rani chandan smell heavenly. Thank you VedaTirth for bringing Thakur Ji's blessings directly to our home mandir!",
      tag: "Verified Devotee",
      proof: "Tamper Seal Intact",
    },
    {
      name: "Col. Sanjeev Bakshi (Retd.)",
      location: "Chandigarh",
      rating: 5,
      tirth: "Kashi Maha Rudrabhishek Puja",
      date: "1 week ago",
      comment:
        "We performed the remote Maha Rudrabhishek for my mother's 75th birthday. The 11 Vedic Brahmins chanted Sri Rudram with our Gotra. The video recording was emailed within 6 hours. Truly unmatched sanctity and transparency.",
      tag: "Verified Puja Devotee",
      proof: "Full HD Video Recording",
    },
    {
      name: "Dr. Deepali Bhattacharya",
      location: "Kolkata, West Bengal",
      rating: 5,
      tirth: "Royal Mahaprasad Golden Hamper",
      date: "2 weeks ago",
      comment:
        "The golden silk-embossed presentation box is beyond stunning. It felt like receiving prasad directly from a revered temple sanctum. Sacred Raksha Sutra is now tied on my children's wrists.",
      tag: "Verified Devotee",
      proof: "Delivered in 48 Hours",
    },
    {
      name: "Virendra & Sunita Patel",
      location: "Ahmedabad, Gujarat",
      rating: 5,
      tirth: "Ayodhya Ram Mandir Consecrated Prasad",
      date: "2 weeks ago",
      comment:
        "Pure A2 Desi Cow Ghee aroma hits you the moment you open the vacuum seal. The Sarayu Jal crystal vial is kept at our home altar. Highly recommend to every Hindu family across the globe.",
      tag: "Verified Family Devotee",
      proof: "100% Satvik Certified",
    },
  ];

  return (
    <section id="reviews" className="py-7 sm:py-8 bg-[#FFFDF9] border-t border-[#D4AF37]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Compact Spacing */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-7 space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-[#7A1B1B] text-[11px] font-bold uppercase tracking-wider border border-[#D4AF37]">
            <Heart className="w-3.5 h-3.5 text-[#E65100]" />
            Blessed Devotee Experiences • भक्तों के पावन अनुभव
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#261612]">
            Blessed by Over <span className="gold-foil-text font-black">50,000+ Families</span> Across India
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
            Read authentic words of devotion from families who received consecrated temple blessings directly at home.
          </p>

          {/* Social Proof Aggregate Banner - Compact */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-amber-50/80 border border-[#D4AF37]/50 shadow-2xs mt-1">
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[11px] font-black text-stone-900">
              4.98 / 5.0 Rating
            </span>
            <span className="text-stone-300 text-xs">•</span>
            <span className="text-[11px] font-medium text-stone-600">
              12,400+ Verified Devotees
            </span>
          </div>
        </div>

        {/* Mobile Swipe Indicator */}
        <div className="flex items-center justify-between md:hidden mb-3 px-1">
          <span className="text-xs font-semibold text-stone-500">
            Reviews ({selectedIndex + 1}/{reviews.length})
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous review"
              className="w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed bg-white shadow-2xs cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next review"
              className="w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed bg-white shadow-2xs cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Compact Review Cards Grid */}
        <div className="overflow-hidden md:overflow-visible" ref={emblaRef}>
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-3.5 md:gap-4">
            {reviews.map((rev, idx) => (
              <div
                key={idx}
                className="flex-[0_0_88%] sm:flex-[0_0_320px] md:flex-initial bg-white p-3.5 sm:p-4 rounded-xl border border-amber-200/70 hover:border-[#D4AF37] shadow-xs hover:shadow-sm transition-all duration-200 flex flex-col justify-between space-y-2.5 group"
              >
                <div className="space-y-2">
                  {/* Rating & Proof Pill */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1 shrink-0">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" /> {rev.proof}
                    </span>
                  </div>

                  <div className="relative">
                    <Quote className="w-4 h-4 text-amber-200 absolute -top-0.5 -left-0.5 opacity-40 pointer-events-none" />
                    <p className="text-xs text-stone-700 leading-relaxed italic pl-2.5 line-clamp-4">
                      "{rev.comment}"
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-amber-100 flex items-center justify-between gap-1">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-stone-900 truncate">{rev.name}</p>
                    <p className="text-[10px] text-stone-500 truncate">{rev.location} • {rev.date}</p>
                    <span className="text-[10px] font-bold text-[#E65100] block truncate">
                      {rev.tirth}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold text-amber-900 bg-amber-100/80 px-2 py-0.5 rounded-full border border-amber-300 shrink-0">
                    <ShieldCheck className="w-2.5 h-2.5 text-[#7A1B1B]" /> {rev.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Embla Pagination Dots (Mobile) */}
        <div className="flex md:hidden justify-center items-center gap-1 mt-3">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === selectedIndex ? "w-5 bg-[#D4AF37]" : "w-1 bg-stone-300"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
