"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, ShieldCheck, CheckCircle2, Quote, ChevronLeft, ChevronRight } from "lucide-react";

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
        "My elderly parents could not travel to Kashi due to health. When this consecrated prasad box arrived with authentic Banarasi Lal Peda and fresh sealed Ganga Jal, tears welled in their eyes. The packaging is pure and blessed. Har Har Mahadev!",
      tag: "Verified Devotee",
      proof: "Ganga Jal & Bhasma Received",
    },
    {
      name: "Rajeshwar & Meenakshi Rao",
      location: "Bengaluru, Karnataka",
      rating: 5,
      tirth: "Shri Ram Lalla Sahasranama Archana & Prasad",
      date: "5 days ago",
      comment:
        "The personalized family Gotra Sankalp video sent on WhatsApp was so clear and divine! The pandit ji chanted our names clearly. The Ram Mandir laddoos and Charan Paduka replica arrived in Bengaluru in 3 days without any damage.",
      tag: "Verified Sankalp",
      proof: "WhatsApp Video Proof",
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
      tag: "Verified Puja",
      proof: "Full HD Video Recording",
    },
    {
      name: "Dr. Deepali Bhattacharya",
      location: "Kolkata, West Bengal",
      rating: 5,
      tirth: "Royal Mahaprasad Golden Hamper",
      date: "2 weeks ago",
      comment:
        "The silk-embossed presentation box is beyond stunning. It felt like receiving prasad directly from a revered temple sanctum. Sacred Raksha Sutra is now tied on my children's wrists.",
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
        "Pure A2 Desi Cow Ghee aroma hits you the moment you open the vacuum seal. The Sarayu Jal crystal vial is kept at our home altar. Highly recommend to every family.",
      tag: "Verified Devotee",
      proof: "100% Satvik Certified",
    },
  ];

  return (
    <section id="reviews" className="py-10 sm:py-12 bg-[#FFFFFF] border-t border-[#E5E5E5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <h2 className="font-sans text-[26px] sm:text-[36px] font-bold tracking-[-0.01em] text-[#111111]">
            Blessed by Over <span className="text-[#D9A441]">50,000+ Families</span> Across India
          </h2>
          <p className="text-[#555555] text-[15px] sm:text-[17px] leading-relaxed">
            Read authentic words of devotion from families who received consecrated temple blessings directly at home.
          </p>

          {/* Social Proof Aggregate Banner */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-[10px] bg-[#FAF5EB] border border-[#E5E5E5] mt-2">
            <div className="flex items-center gap-0.5 text-[#D9A441]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#D9A441] text-[#D9A441]" />
              ))}
            </div>
            <span className="text-[14px] font-bold text-[#111111]">
              4.98 / 5.0 Rating
            </span>
            <span className="text-[#E5E5E5]">•</span>
            <span className="text-[13px] font-medium text-[#555555]">
              12,400+ Verified Devotees
            </span>
          </div>
        </div>

        {/* Mobile Swipe Indicator */}
        <div className="flex items-center justify-between md:hidden mb-3 px-1">
          <span className="text-[13px] font-semibold text-[#555555]">
            Reviews ({selectedIndex + 1}/{reviews.length})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous review"
              className="w-9 h-9 rounded-[8px] border border-[#E5E5E5] flex items-center justify-center text-[#111111] disabled:opacity-30 disabled:cursor-not-allowed bg-[#FFFFFF] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next review"
              className="w-9 h-9 rounded-[8px] border border-[#E5E5E5] flex items-center justify-center text-[#111111] disabled:opacity-30 disabled:cursor-not-allowed bg-[#FFFFFF] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="overflow-hidden md:overflow-visible" ref={emblaRef}>
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.map((rev, idx) => (
              <div
                key={idx}
                className="flex-[0_0_88%] sm:flex-[0_0_320px] md:flex-initial bg-[#FFFFFF] p-5 rounded-[14px] border border-[#E5E5E5] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_20px_rgba(17,17,17,0.08)] transition-all duration-200 flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#D9A441]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D9A441] text-[#D9A441]" />
                      ))}
                    </div>
                    <span className="text-[13px] font-semibold text-[#166534] bg-[#ECFDF5] px-2.5 py-0.5 rounded-[6px] border border-[#166534]/20 flex items-center gap-1 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#166534] shrink-0" /> {rev.proof}
                    </span>
                  </div>

                  <div className="relative">
                    <Quote className="w-4 h-4 text-[#D9A441]/50 absolute -top-0.5 -left-0.5 pointer-events-none" />
                    <p className="text-[14px] text-[#555555] leading-relaxed pl-3 line-clamp-4">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#111111] truncate">{rev.name}</p>
                    <p className="text-[13px] text-[#555555] truncate">{rev.location} • {rev.date}</p>
                    <span className="text-[13px] font-semibold text-[#C62828] block truncate">
                      {rev.tirth}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111111] bg-[#FFD21F] px-2.5 py-0.5 rounded-[6px] shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#111111]" /> {rev.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Embla Pagination Dots (Mobile) */}
        <div className="flex md:hidden justify-center items-center gap-1.5 mt-4">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-[4px] transition-all duration-200 ${
                index === selectedIndex ? "w-6 bg-[#FFD21F]" : "w-2 bg-[#E5E5E5]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
