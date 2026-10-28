"use client";

import React from "react";
import { Flame, ShieldCheck, Truck, HeartHandshake, Sparkles, CheckCircle2 } from "lucide-react";

export default function PavitraProcessTimeline() {
  const steps = [
    {
      step: "01",
      title: "Sanctum Consecration",
      hindiTitle: "मंदिर अर्पण एवं संकल्प",
      desc: "Sacred offerings are consecrated at the temple altar during morning Mangala/Shringar Aarti by authorized temple priests with your family Sankalp.",
      icon: Flame,
      color: "from-amber-600 to-orange-600",
    },
    {
      step: "02",
      title: "Hygienic Vacuum Sealing",
      hindiTitle: "खाद्य-सुरक्षित वैक्यूम पैकिंग",
      desc: "Fresh sweets are packed in airtight, food-grade vacuum trays with holy Gangajal vial, pure Bhasma, Belpatra, and energized Raksha Sutra.",
      icon: ShieldCheck,
      color: "from-orange-600 to-yellow-600",
    },
    {
      step: "03",
      title: "Express Sealed Transit",
      hindiTitle: "सुरक्षित एक्सप्रेस परिवहन",
      desc: "Dispatched within 24 hours in tamper-evident sealed outer cartons via express courier partners with live SMS & WhatsApp tracking.",
      icon: Truck,
      color: "from-teal-600 to-emerald-700",
    },
    {
      step: "04",
      title: "Auspicious Home Delivery",
      hindiTitle: "घर पर महाप्रसाद का पावन आगमन",
      desc: "Receive divine blessings directly at your door. Devotee opens the box and places offerings at the home pooja mandir altar.",
      icon: HeartHandshake,
      color: "from-red-700 to-amber-700",
    },
  ];

  return (
    <section id="how-it-works" className="pt-6 sm:pt-8 pb-8 sm:pb-10 bg-[#FDFBF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/50">
            <Sparkles className="w-3.5 h-3.5 text-[#E65100]" />
            Sanctity & Trust Protocol • पवित्रता प्रमाण
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#261612]">
            How Temple Prasad Reaches Your Doorstep
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Every step is monitored under strict Vedic purity and FSSAI hygiene guidelines to ensure 100% sacred authenticity.
          </p>
        </div>

        {/* 4 Step Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-white rounded-3xl p-4 sm:p-6 border-2 border-stone-200/80 hover:border-[#D4AF37] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Step Number Watermark */}
                <span className="absolute top-4 right-5 text-4xl font-black text-amber-100/70 font-serif group-hover:text-amber-200 transition-colors">
                  {item.step}
                </span>

                <div className="space-y-4 relative z-10">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-md shadow-orange-900/15 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-[#E65100] transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-devanagari text-xs font-semibold text-[#7A1B1B]">
                      {item.hindiTitle}
                    </p>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-stone-100 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Strict Purity Verified</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Freshness & Quality Promise Banner */}
        <div className="mt-8 sm:mt-12 rounded-3xl bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#581010] p-4 sm:p-8 text-amber-50 shadow-xl border border-[#D4AF37]/40 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
              Devotee Protection Guarantee
            </span>
            <h3 className="font-serif text-lg sm:text-2xl font-bold text-white">
              Zero Spoilage & Damaged Box Replacement Guarantee
            </h3>
            <p className="text-xs sm:text-sm text-amber-100/90 max-w-2xl leading-relaxed">
              If your prasad box arrives delayed or damaged during transit, we dispatch an immediate fresh consecrated box or issue a 100% refund without questions.
            </p>
          </div>
          <div className="w-full md:w-auto flex-shrink-0">
            <a
              href="#prasad-store"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#B8860B] text-[#480D0D] font-bold px-5 sm:px-6 py-3 rounded-xl text-xs sm:text-sm shadow-md transition text-center"
            >
              Order With Confidence (निश्चिंत होकर मँगवाएं)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
