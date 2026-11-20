"use client";

import React from "react";
import { Flame, ShieldCheck, Truck, HeartHandshake, Sparkles, CheckCircle2, Award, Lock } from "lucide-react";

export default function PavitraProcessTimeline() {
  const steps = [
    {
      step: "01",
      title: "Altar Consecration",
      hindiTitle: "गर्भ गृह अर्पण एवं संकल्प",
      desc: "Sacred offerings are consecrated at the deity's lotus feet during morning Mangala Aarti by registered temple priests with your family Sankalp.",
      icon: Flame,
      color: "from-amber-600 via-orange-600 to-amber-700",
    },
    {
      step: "02",
      title: "Pure Desi Ghee & FSSAI",
      hindiTitle: "100% शुद्ध देसी घी प्रमाण",
      desc: "Handcrafted using traditional satvik recipes in pure Desi Cow Ghee with zero preservatives, verified under food-grade laboratory standards.",
      icon: ShieldCheck,
      color: "from-orange-600 via-amber-600 to-yellow-600",
    },
    {
      step: "03",
      title: "Vacuum Sealed Freshness",
      hindiTitle: "स्वर्ण डिब्बा सील्ड पैकिंग",
      desc: "Sealed in gold-embossed presentation boxes with oxygen absorbers, consecrated Holy Gangajal crystal vial, and energized sacred Raksha Sutra.",
      icon: Lock,
      color: "from-teal-600 to-emerald-800",
    },
    {
      step: "04",
      title: "Tamper-Proof Handover",
      hindiTitle: "घर पर महाप्रसाद का पावन आगमन",
      desc: "Express food-safe transit with live WhatsApp tracking. Devotee opens the consecrated seal and places offerings directly at the home altar.",
      icon: HeartHandshake,
      color: "from-[#7A1B1B] via-[#8B0000] to-[#581010]",
    },
  ];

  return (
    <section id="how-it-works" className="py-8 sm:py-10 bg-gradient-to-b from-[#F5ECE0] via-[#FDFBF7] to-[#FAF6EE] relative overflow-hidden border-t border-[#D4AF37]/30">
      {/* Background Sacred Dot Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-[#7A1B1B] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]">
            <Sparkles className="w-3.5 h-3.5 text-[#E65100]" />
            Sanctity & Trust Protocol • पवित्रता एवं शुद्धता प्रमाण
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#261612]">
            How Sacred Prasad Reaches <span className="gold-foil-text font-black">Your Home Altar</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Every step is monitored under strict Vedic Agamas and FSSAI hygiene standards to ensure 100% sacred authenticity and zero transit degradation.
          </p>
        </div>

        {/* 4 Step Timeline Grid - Compact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-white rounded-xl p-3.5 sm:p-4 border border-[#D4AF37]/40 hover:border-[#D4AF37] shadow-2xs hover:shadow-sm transition-all duration-200 flex flex-col justify-between group"
              >
                {/* Step Number Gold Watermark */}
                <span className="absolute top-2.5 right-3.5 text-3xl sm:text-4xl font-black text-amber-200/40 font-serif group-hover:text-amber-300/60 transition-colors">
                  {item.step}
                </span>

                <div className="space-y-2.5 relative z-10">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5 text-amber-100" />
                  </div>

                  <div className="space-y-0.5">
                    <p className="font-devanagari text-[11px] font-bold text-[#8B0000]">
                      {item.hindiTitle}
                    </p>
                    <h3 className="font-serif text-base font-bold text-stone-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed pt-0.5 line-clamp-3">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-amber-100 mt-2.5 flex items-center gap-1.5 text-[10px] font-bold text-emerald-800">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>100% Strict Protocol</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Purity Assurance Bar */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#FAF6EE] via-white to-[#FAF6EE] border border-[#D4AF37]/50 shadow-sm flex flex-wrap items-center justify-around gap-4 text-center">
          <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span>FSSAI Certified Satvik Kitchens</span>
          </div>
          <div className="hidden sm:block text-amber-300">|</div>
          <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
            <Lock className="w-4 h-4 text-[#E65100]" />
            <span>Gold Vacuum-Sealed Containers</span>
          </div>
          <div className="hidden sm:block text-amber-300">|</div>
          <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
            <Truck className="w-4 h-4 text-teal-700" />
            <span>Bluedart & Speed Post Express Transit</span>
          </div>
          <div className="hidden sm:block text-amber-300">|</div>
          <div className="flex items-center gap-2 text-xs font-bold text-stone-800">
            <ShieldCheck className="w-4 h-4 text-[#7A1B1B]" />
            <span>100% Money-Back Sanctity Guarantee</span>
          </div>
        </div>

      </div>
    </section>
  );
}
