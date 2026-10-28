"use client";

import React from "react";
import { Star, ShieldCheck, Heart, Sparkles } from "lucide-react";

export default function DevoteeReviews() {
  const reviews = [
    {
      name: "Smt. Anuradha Joshi",
      location: "Pune, Maharashtra",
      rating: 5,
      tirth: "Kashi Vishwanath Mahaprasad",
      date: "3 days ago",
      comment:
        "My elderly parents could not travel to Kashi due to health. When this consecrated prasad box arrived with authentic Lal Peda and fresh sealed Ganga Jal, tears welled in their eyes. The packaging is absolutely royal and pure. Har Har Mahadev!",
      tag: "Verified Devotee",
    },
    {
      name: "Rajeshwar Rao",
      location: "Bengaluru, Karnataka",
      rating: 5,
      tirth: "Ayodhya Ram Lalla Mahaprasad",
      date: "1 week ago",
      comment:
        "The Ram Lalla Charan Paduka Yantra and pure desi ghee laddoos are divine! It arrived in Bengaluru within 3 days without any damage. The personalized family Gotra certificate made our morning pooja truly special. Jai Shri Ram!",
      tag: "Verified Devotee",
    },
    {
      name: "Pooja & Amit Aggarwal",
      location: "New Delhi",
      rating: 5,
      tirth: "Banke Bihari Chhappan Bhog",
      date: "2 weeks ago",
      comment:
        "The Mathura Peda tastes exactly like what we get at the temple gates of Vrindavan. The holy Brajraj dust vial and Radha Rani chandan smell heavenly. Thank you VedaTirth for this blessed service!",
      tag: "Verified Devotee",
    },
  ];

  return (
    <section id="reviews" className="pt-6 sm:pt-8 pb-8 sm:pb-10 bg-[#FDFBF7] border-t border-amber-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/50">
            <Heart className="w-3.5 h-3.5 text-[#E65100]" /> Devotee Experiences • भक्तों के अनुभव
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#261612]">
            Blessed by Over 50,000 Families Across India
          </h2>
          <p className="text-stone-600 text-sm">
            Read how holy prasad deliveries brought peace, sanctity, and joy to home altars nationwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white p-4 sm:p-6 rounded-3xl border border-stone-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Rating & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-stone-400">{rev.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-stone-900">{rev.name}</p>
                  <p className="text-[11px] text-stone-500">{rev.location}</p>
                  <span className="text-[10px] font-semibold text-[#E65100]">
                    {rev.tirth}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" /> {rev.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
