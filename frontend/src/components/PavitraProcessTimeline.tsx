"use client";

import React from "react";
import { Flame, Video, Package } from "lucide-react";

export default function PavitraProcessTimeline() {
  const steps = [
    {
      step: "01",
      title: "Vedic Sankalp",
      desc: "Share your Name, Gotra, and Sankalp wish. Temple Acharyas invoke your family name during the morning or evening sanctum ritual.",
      icon: Flame,
    },
    {
      step: "02",
      title: "WhatsApp Video Darshan",
      desc: "Receive a personalized 1080p HD video clip of your Puja Sankalp and Aarti directly on your WhatsApp within 24–48 hours.",
      icon: Video,
    },
    {
      step: "03",
      title: "Prasad Delivery",
      desc: "Temple Prasad, Gangajal, and Raksha Sutra are vacuum-sealed and delivered safely to your doorstep across India.",
      icon: Package,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-10 sm:py-12 bg-[#FFFFFF] relative overflow-hidden border-t border-[#EAEAEA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <h2 className="font-sans text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] font-bold tracking-[-0.01em] text-[#111111]">
            3-Step Puja &amp; Prasad Process
          </h2>
          <p className="text-[#555555] text-[16px] leading-[26px]">
            Transparent temple rituals with verified video proof and home delivery.
          </p>
        </div>

        {/* 3 Step Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-[#FFFFFF] rounded-[12px] p-6 border border-[#EAEAEA] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] hover:shadow-[0_6px_18px_rgba(17,17,17,0.08)] transition-all flex flex-col justify-between"
              >
                <span className="absolute top-4 right-5 text-[28px] font-bold text-[#EAEAEA] font-sans">
                  {item.step}
                </span>

                <div className="space-y-4 relative z-10">
                  <div className="w-11 h-11 rounded-[10px] bg-[#FFD21F] text-[#111111] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#111111]" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-sans text-[20px] leading-[28px] font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[22px] text-[#555555]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
