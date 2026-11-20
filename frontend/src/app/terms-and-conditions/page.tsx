"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { Scale, FileText, CheckCircle2, AlertCircle, ArrowLeft, ShieldCheck, Truck } from "lucide-react";
import { OmIcon, MandirIcon, KalashIcon } from "@/components/icons/VedicIcons";

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#261612] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pb-10 sm:pb-14">
        {/* Header Hero Banner */}
        <section className="bg-gradient-to-b from-[#2D0F09] via-[#3C140D] to-[#250906] text-white py-6 sm:py-9 px-4 sm:px-6 relative border-b-2 border-[#D4AF37]/50 shadow-md overflow-hidden">
          <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="max-w-4xl mx-auto relative z-10 text-center space-y-3.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200 hover:text-white transition bg-black/30 px-3 py-1.5 rounded-full border border-amber-300/30"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sanctum</span>
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-[#D4AF37]/50 text-amber-300 text-xs font-bold">
              <Scale className="w-3.5 h-3.5 text-amber-400" />
              <span>Devotional Terms of Service</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Terms & Conditions
            </h1>
            <p className="text-xs sm:text-sm text-amber-200/80 max-w-xl mx-auto leading-relaxed">
              नियम एवं सेवा शर्तें • Guidelines governing our sacred puja facilitation and consecrated temple prasad delivery services.
            </p>

            {/* Policy Interlinking Navigation Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <Link
                href="/privacy-policy"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-black/30 text-amber-200/90 border border-[#D4AF37]/30 hover:bg-black/50 hover:text-white transition"
              >
                Privacy Policy
              </Link>
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37] text-[#1E0808] border border-[#D4AF37] shadow-sm">
                Terms & Conditions
              </span>
              <Link
                href="/refund-policy"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-black/30 text-amber-200/90 border border-[#D4AF37]/30 hover:bg-black/50 hover:text-white transition"
              >
                Refund & Cancellation
              </Link>
            </div>
          </div>
        </section>

        {/* Content Container */}
        <section className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#D4AF37]/40 shadow-xl space-y-6">
            {/* Introduction */}
            <div className="space-y-3 border-b border-amber-100 pb-6">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#7A1B1B] flex items-center gap-2">
                <OmIcon className="w-5 h-5 text-[#D4AF37]" />
                <span>Scope of Sacred Facilitation</span>
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                VedaTirth operates as an independent devotional platform connecting devotees across Bharat and overseas with authenticated temple traditions, certified Vedmurti archakas, and sanctum-consecrated prasad offerings from Kashi, Ayodhya, Vrindavan, and Haridwar. VedaTirth acts as a devotional facilitator and does not represent administrative shrine boards.
              </p>
            </div>

            {/* Section 1: Authentic Archakas & Ritual Vidhi */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <MandirIcon className="w-4 h-4 text-[#E65100]" />
                <span>1. Authentic Certified Archakas & Ritual Execution</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                All pujas booked through VedaTirth are solemnized strictly by ordained Pandits affiliated with recognized Vedic institutions, including the <strong>Kashi Vidwat Parishad</strong> and traditional Dham Mathas. Rituals are conducted according to authentic Vedic shastras and prescribed vidhi.
              </p>
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-stone-700 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Yajman Accuracy:</strong> Devotees are responsible for furnishing correct Gotra, Nakshatra, and family names during booking to ensure flawless pronunciation during the Sankalp.</span>
              </div>
            </div>

            {/* Section 2: Ritual Muhurtas & Rescheduling */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#E65100]" />
                <span>2. Ritual Muhurtas & Sanctum Variations</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Pujas are solemnized on the chosen auspicious tithi or muhurta. In the event of unforeseen sanctum closures (such as an eclipse/Grahan, VIP temple security lockdown, or major festival rush), the ritual will be solemnized at the immediate next auspicious muhurta, with prior notification shared via WhatsApp.
              </p>
            </div>

            {/* Section 3: Consecrated Prasad in Pure A2 Cow Ghee */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <KalashIcon className="w-4 h-4 text-[#E65100]" />
                <span>3. Consecrated Prasad Handling & Purity Standards</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Prasad offerings (Banarasi Lal Peda, Ayodhya Besan Laddoo, Mathura Peda, Brahma Kund Gangajal, and Raksha Sutra) are procured fresh daily following morning Mangala Aarti. All sweets are prepared in pure A2 cow ghee with zero chemical preservatives and hermetically sealed with food-grade nitrogen flush for 30-day edible freshness.
              </p>
            </div>

            {/* Section 4: Express Courier Dispatch & AWB Tracking */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#E65100]" />
                <span>4. Courier Dispatch & Real-Time AWB Tracking</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Sacred prasad hampers are dispatched within 24 to 48 hours of ritual consecration via priority express couriers (Blue Dart, Delhivery, Speed Post). Devotees receive an authentic AWB tracking number to track shipment progress directly on <Link href="/track-order" className="text-[#E65100] underline font-bold">Track Order</Link>.
              </p>
            </div>

            {/* Section 5: Video Proof Handover */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#E65100]" />
                <span>5. Video Proof Handover</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                A 1080p high-definition video recording capturing your personalized Gotra Sankalp and sanctum aarti is shared via WhatsApp within 24 to 36 hours of ceremony completion, provided exclusively for your family's personal devotion.
              </p>
            </div>

            {/* Contact */}
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-[#D4AF37]/50 text-xs text-stone-700 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <p className="font-bold text-[#7A1B1B]">Legal & Compliance Cell</p>
                <p className="text-stone-500">For legal inquiries or temple trust documentation: legal@vedatirth.com</p>
              </div>
              <a
                href="mailto:legal@vedatirth.com"
                className="px-4 py-2 rounded-xl bg-[#7A1B1B] text-white font-bold hover:bg-[#5E1212] transition shrink-0"
              >
                Contact Legal Cell
              </a>
            </div>
          </div>
        </section>
      </main>

      <VedicFooter />
    </div>
  );
}
