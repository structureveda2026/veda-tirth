"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  HeartHandshake,
  Landmark,
  MapPin,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

const REVIEWS = [
  {
    name: "Smt. Anuradha Joshi",
    location: "Kashi · Pune, Maharashtra",
    rating: 5,
    tirth: "Kashi Vishwanath Jyotirlinga Mahaprasad",
    date: "Dec 15, 2025",
    comment:
      "My elderly parents could not travel to Kashi due to health. When this prasad box arrived with authentic Banarasi Lal Peda and fresh sealed Ganga Jal, tears welled in their eyes. Har Har Mahadev!",
  },
  {
    name: "Rajeshwar & Meenakshi Rao",
    location: "Ayodhya · Bengaluru, Karnataka",
    rating: 5,
    tirth: "Shri Ram Lalla Sahasranama Archana & Prasad",
    date: "Dec 10, 2025",
    comment:
      "The personalized family Gotra Sankalp video sent on WhatsApp was clear and heartfelt. The pandit ji chanted our names clearly, and the Ram Mandir laddoos arrived in 3 days without any damage.",
  },
  {
    name: "Pooja & Amit Aggarwal",
    location: "Vrindavan · New Delhi",
    rating: 5,
    tirth: "Banke Bihari Chhappan Bhog & Mathura Peda",
    date: "Dec 5, 2025",
    comment:
      "The Mathura Peda tastes exactly like what we receive at the temple gates of Vrindavan. The Brajraj dust vial and Radha Rani chandan smell wonderful. Thank you Veda Structure!",
  },
  {
    name: "Col. Sanjeev Bakshi (Retd.)",
    location: "Kashi · Chandigarh",
    rating: 5,
    tirth: "Kashi Maha Rudrabhishek Puja",
    date: "Nov 28, 2025",
    comment:
      "We performed the remote Maha Rudrabhishek for my mother's 75th birthday. The 11 Vedic Brahmins chanted Sri Rudram with our Gotra. The video recording was shared within 6 hours.",
  },
  {
    name: "Dr. Deepali Bhattacharya",
    location: "Haridwar · Kolkata, West Bengal",
    rating: 5,
    tirth: "Royal Mahaprasad Golden Hamper",
    date: "Nov 20, 2025",
    comment:
      "The presentation box is thoughtful and clean. It felt like receiving prasad directly from a temple sanctum. Raksha Sutra is now tied on my children's wrists.",
  },
  {
    name: "Virendra & Sunita Patel",
    location: "Ayodhya · Ahmedabad, Gujarat",
    rating: 5,
    tirth: "Ayodhya Ram Mandir Prasad",
    date: "Nov 15, 2025",
    comment:
      "Pure A2 Desi Cow Ghee aroma hits you the moment you open the vacuum seal. The Sarayu Jal crystal vial is kept at our home altar. Highly recommend to every family.",
  },
];

const STATS = [
  { icon: Star, value: "4.8/5", label: "Average Rating" },
  { icon: Users, value: "10K+", label: "Happy Devotees" },
  { icon: Landmark, value: "4 Dham", label: "Trusted Service" },
  { icon: HeartHandshake, value: "99%", label: "Recommend Us" },
];

export default function DevoteeReviews() {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll ? REVIEWS : REVIEWS.slice(0, 4);

  return (
    <section id="reviews" className="py-8 sm:py-12 bg-[#FFF6E8] text-[#2A1A12]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
        {/* 4 Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-xl border border-[#EBD1A7] bg-gradient-to-b from-[#FCECD2] to-[#F8E0BA] p-4 flex items-center gap-3.5 shadow-[0_4px_12px_rgba(126,15,21,0.05)]"
            >
              <span className="w-10 h-10 rounded-full bg-[#FFF9EF] border border-[#EBD1A7] flex items-center justify-center text-[#7E0F15] shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-veda-serif text-xl sm:text-2xl font-bold text-[#7E0F15] leading-none tabular-nums">
                  {value}
                </p>
                <p className="text-xs font-semibold text-[#5A4634] mt-1">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 2-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {visibleReviews.map((rev) => (
            <article
              key={rev.name}
              className="rounded-2xl border border-[#EBD7B0] bg-gradient-to-b from-[#FFFDF8] to-[#FDF2DF] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_6px_20px_rgba(126,15,21,0.06)]"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-11 h-11 rounded-full bg-[#FCECD2] border border-[#D9A441] text-[#7E0F15] font-veda-serif text-base font-bold flex items-center justify-center shrink-0">
                      {rev.name
                        .replace(/^(Smt\.|Col\.|Dr\.)\s*/i, "")
                        .charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-veda-serif text-base font-bold text-[#2A1A12] break-words">
                        {rev.name}
                      </h3>
                      <div className="flex items-center gap-0.5 mt-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-[#D9A441] text-[#D9A441]" aria-hidden="true" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#6B5A4A] shrink-0">{rev.date}</span>
                </div>

                <p className="text-sm text-[#3A2A1E] leading-relaxed">{rev.comment}</p>
              </div>

              <div className="pt-3 border-t border-[#EFE0C4] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-[#7E0F15]">
                  <MapPin className="w-3.5 h-3.5 text-[#B8893A]" aria-hidden="true" />
                  {rev.location}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FCECD2] border border-[#EBD1A7] text-[#5A0A0F] font-semibold">
                  <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                  {rev.tirth}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Toggle Show All */}
        {REVIEWS.length > 4 && (
          <div className="text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="min-h-[44px] px-7 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold shadow-[0_6px_16px_rgba(126,15,21,0.22)] inline-flex items-center gap-2 transition-colors"
            >
              <span>{showAll ? "Show Fewer Reviews" : "View More Reviews"}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Trusted Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-[#EBD7B0] bg-gradient-to-r from-[#FBE3C4] via-[#FCEBD3] to-[#F9E1BE] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <img
            src="/prasad_banner_temple_art.jpg"
            alt=""
            aria-hidden="true"
            className="hidden sm:block pointer-events-none select-none absolute right-0 bottom-0 h-full w-auto opacity-35 mix-blend-multiply [mask-image:linear-gradient(to_left,black_65%,transparent)]"
          />
          <div className="relative z-10 space-y-1">
            <h2 className="font-veda-serif text-xl sm:text-2xl font-bold text-[#7E0F15] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#B8893A]" aria-hidden="true" />
              <span>Trusted by Devotees Across India</span>
            </h2>
            <p className="text-sm text-[#3A2A1E]">
              A platform of faith, authentic Vedic seva, and transparent temple trust.
            </p>
          </div>
          <Link
            href="/all-pujas"
            className="relative z-10 min-h-[44px] px-6 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
          >
            <span>Explore Pujas</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
