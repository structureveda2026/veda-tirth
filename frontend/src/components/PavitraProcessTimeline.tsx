"use client";

import React from "react";
import { Flame, Video, Package, CheckCircle2 } from "lucide-react";

export default function PavitraProcessTimeline() {
  const steps = [
    {
      step: "01",
      title: "Vedic Sankalp",
      hindiTitle: "वैदिक गोत्र संकल्प",
      desc: "Share your Name, Gotra, and Sankalp wish. Temple Acharyas invoke your family name during the morning or evening sanctum ritual.",
      icon: Flame,
      color: "from-[#E65100] to-[#BF360C]",
    },
    {
      step: "02",
      title: "WhatsApp Video Darshan",
      hindiTitle: "व्हाट्सएप वीडियो दर्शन",
      desc: "Receive a personalized 1080p HD video clip of your Puja Sankalp and Aarti directly on your WhatsApp within 24–48 hours.",
      icon: Video,
      color: "from-[#7A1B1B] to-[#581010]",
    },
    {
      step: "03",
      title: "Consecrated Prasad Delivery",
      hindiTitle: "पवित्र महाप्रसाद डिलीवरी",
      desc: "Sanctified Prasad, Holy Gangajal, and energized Raksha Sutra are vacuum-sealed and delivered safely to your doorstep across India.",
      icon: Package,
      color: "from-[#166534] to-[#0F5132]",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-8 sm:py-10 bg-gradient-to-b from-[#FAF5EB] via-[#FDFBF7] to-[#FAF5EB] relative overflow-hidden border-t border-[#E8DFCE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#261612]">
            3-Step Sacred <span className="text-[#7A1B1B]">Puja &amp; Prasad</span> Process
          </h2>
          <p className="text-[#59443D] text-sm sm:text-base leading-relaxed">
            Transparent, authentic temple rituals with verified video proof and home delivery.
          </p>
        </div>

        {/* 3 Step Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-white rounded-2xl p-5 border border-[#E8DFCE] hover:border-[#D4AF37] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <span className="absolute top-3 right-4 text-4xl font-bold text-amber-200/50 font-serif">
                  {item.step}
                </span>

                <div className="space-y-3 relative z-10">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-sm`}
                  >
                    <Icon className="w-5 h-5 text-amber-100" />
                  </div>

                  <div className="space-y-1">
                    <p className="font-devanagari text-xs font-bold text-[#7A1B1B]">
                      {item.hindiTitle}
                    </p>
                    <h3 className="font-serif text-lg font-bold text-[#261612]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#59443D] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#FAF5EB] mt-4 flex items-center gap-1.5 text-xs font-bold text-[#166534]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                  <span>100% Verified Temple Seva</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
