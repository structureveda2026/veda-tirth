"use client";

import React from "react";
import { ScrollText, Flame, Video, Package } from "lucide-react";

export default function PavitraProcessTimeline() {
  const steps = [
    {
      title: "Sankalp",
      desc: "Share your Name, Gotra, and Sankalp wish while booking.",
      icon: ScrollText,
    },
    {
      title: "Puja",
      desc: "Temple Acharyas perform the ritual in your family name at the Mandir.",
      icon: Flame,
    },
    {
      title: "Video",
      desc: "Receive your HD video of the Puja Sankalp on WhatsApp within 24–48 hours.",
      icon: Video,
    },
    {
      title: "Prasad",
      desc: "Vacuum-sealed Prasad, Gangajal, and Raksha Sutra delivered to your home.",
      icon: Package,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-12 sm:py-16 bg-[#FFFFFF] relative overflow-hidden border-t border-[#EAEAEA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <h2 className="font-sans text-[22px] sm:text-[28px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111111]">
            How It Works
          </h2>
          <p className="text-[#555555] text-[16px] leading-[26px]">
            Sankalp → Puja → Video → Prasad
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#FFFFFF] rounded-[12px] p-5 border border-[#EAEAEA] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.04)] transition-colors space-y-3"
              >
                <div className="w-10 h-10 rounded-[10px] bg-[#FFD21F] text-[#111111] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#111111]" />
                </div>
                <h3 className="font-sans text-[17px] sm:text-[18px] leading-[1.35] font-semibold text-[#111111] line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[22px] text-[#555555]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
