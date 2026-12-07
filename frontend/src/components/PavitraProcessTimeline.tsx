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
    },
    {
      step: "02",
      title: "WhatsApp Video Darshan",
      hindiTitle: "व्हाट्सएप वीडियो दर्शन",
      desc: "Receive a personalized 1080p HD video clip of your Puja Sankalp and Aarti directly on your WhatsApp within 24–48 hours.",
      icon: Video,
    },
    {
      step: "03",
      title: "Consecrated Prasad Delivery",
      hindiTitle: "पवित्र महाप्रसाद डिलीवरी",
      desc: "Sanctified Prasad, Holy Gangajal, and energized Raksha Sutra are vacuum-sealed and delivered safely to your doorstep across India.",
      icon: Package,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-10 sm:py-12 bg-[#FAF5EB] relative overflow-hidden border-t border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <h2 className="font-sans text-[26px] sm:text-[36px] font-bold tracking-[-0.01em] text-[#111111]">
            3-Step Sacred <span className="text-[#D9A441]">Puja &amp; Prasad</span> Process
          </h2>
          <p className="text-[#555555] text-[15px] sm:text-[17px] leading-relaxed">
            Transparent, authentic temple rituals with verified video proof and home delivery.
          </p>
        </div>

        {/* 3 Step Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-[#FFFFFF] rounded-[14px] p-6 border border-[#E5E5E5] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_20px_rgba(17,17,17,0.08)] transition-all flex flex-col justify-between group"
              >
                <span className="absolute top-4 right-5 text-[32px] font-bold text-[#E5E5E5] font-sans">
                  {item.step}
                </span>

                <div className="space-y-4 relative z-10">
                  <div className="w-11 h-11 rounded-[10px] bg-[#FFD21F] text-[#111111] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#111111]" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-sans text-[20px] sm:text-[22px] font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="font-devanagari text-[14px] font-medium text-[#555555]">
                      {item.hindiTitle}
                    </p>
                    <p className="text-[14px] sm:text-[15px] text-[#555555] leading-relaxed pt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E5E5] mt-5 flex items-center gap-2 text-[13px] font-semibold text-[#166534]">
                  <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0" />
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
