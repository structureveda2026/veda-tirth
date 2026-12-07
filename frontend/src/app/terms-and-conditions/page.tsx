"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { Scale, FileText, CheckCircle2, AlertCircle, ArrowLeft, ShieldCheck, Truck, ShieldAlert, Award, BookOpen } from "lucide-react";
import { OmIcon, MandirIcon, KalashIcon, DiyaIcon } from "@/components/icons/VedicIcons";

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pb-10 sm:pb-14">
        {/* Header Hero Banner */}
        <section className="bg-gradient-to-b from-[#2D0F09] via-[#3C140D] to-[#250906] text-white py-6 sm:py-9 px-4 sm:px-6 relative border-b-2 border-[#D9A441]/50 shadow-md overflow-hidden">
          <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#D9A441_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="max-w-4xl mx-auto relative z-10 text-center space-y-3.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-amber-200 hover:text-white transition bg-black/30 px-3 py-1.5 rounded-[8px] border border-amber-300/30"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sanctum</span>
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[8px] bg-amber-950/60 border border-[#D9A441]/50 text-amber-300 text-[13px] font-bold">
              <Scale className="w-3.5 h-3.5 text-amber-400" />
              <span>Devotional Terms of Service</span>
            </div>

            <h1 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Terms & Conditions of Sacred Seva
            </h1>
            <p className="text-[13px] sm:text-sm text-amber-200/80 max-w-xl mx-auto leading-relaxed">
              नियम एवं सेवा शर्तें • Devotional covenants governing our sacred puja facilitation and consecrated temple prasad delivery services.
            </p>

            {/* Policy Interlinking Navigation Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <Link
                href="/privacy-policy"
                className="px-3.5 py-1.5 rounded-[8px] text-[13px] font-bold bg-black/30 text-amber-200/90 border border-[#D9A441]/30 hover:bg-black/50 hover:text-white transition"
              >
                Privacy Policy
              </Link>
              <span className="px-3.5 py-1.5 rounded-[8px] text-[13px] font-bold bg-[#D9A441] text-[#1E0808] border border-[#D9A441] shadow-sm">
                Terms & Conditions
              </span>
              <Link
                href="/refund-policy"
                className="px-3.5 py-1.5 rounded-[8px] text-[13px] font-bold bg-black/30 text-amber-200/90 border border-[#D9A441]/30 hover:bg-black/50 hover:text-white transition"
              >
                Refund & Cancellation
              </Link>
            </div>
          </div>
        </section>

        {/* Content Container */}
        <section className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#D9A441]/40 shadow-xl space-y-7">
            {/* Introduction */}
            <div className="space-y-3 border-b border-amber-100 pb-6">
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#C62828] flex items-center gap-2">
                <OmIcon className="w-5 h-5 text-[#D9A441]" />
                <span>Scope of Sacred Facilitation</span>
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                VedaTirth operates as an independent devotional platform connecting devotees across Bharat and overseas with authenticated temple traditions, certified Vedmurti archakas, and sanctum-consecrated prasad offerings from Kashi Vishwanath, Ayodhya Ram Janmabhoomi, Vrindavan Banke Bihari, and Haridwar Maa Ganga. VedaTirth acts as a devotional facilitator and does not represent administrative shrine boards or government temple trusts.
              </p>
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[13px] text-stone-700 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Devotional Sanctity Covenant:</strong> By booking a puja or ordering consecrated prasad through VedaTirth, the devotee affirms their reverence for Vedic shastras and agrees to these covenants governing ritual execution, prasad handling, and delivery.
                </p>
              </div>
            </div>

            {/* Section 1: Authentic Archakas & Ritual Execution */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <MandirIcon className="w-4 h-4 text-[#E65100]" />
                <span>1. Authentic Certified Archakas & Ritual Vidhi</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                All pujas booked through VedaTirth are solemnized strictly by ordained Pandits affiliated with recognized Vedic institutions, including the <strong>Kashi Vidwat Parishad</strong> and traditional Dham Mathas:
              </p>
              <ul className="space-y-2 text-[13px] sm:text-sm text-stone-700">
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Yajman Accuracy:</strong> Devotees are responsible for furnishing correct Gotra, Janma Nakshatra, and family names during booking to ensure flawless pronunciation during the audible Sankalp.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Priestly Authority:</strong> Ordained archakas exercise spiritual discretion regarding exact Sanskrit mantra chanting and samagri offerings in strict alignment with authentic Agamas and Shastras.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Faith & Spiritual Intention:</strong> Pujas are sacred spiritual rites performed out of devotion (Shraddha). Spiritual fruits (Punya) and divine grace are matters of personal faith and divine blessings, not commercial guarantees of material outcomes.</span>
                </li>
              </ul>
            </div>

            {/* Section 2: Ritual Muhurtas & Sanctum Variations */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#E65100]" />
                <span>2. Ritual Muhurtas & Sanctum Variations</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                Pujas are solemnized on the chosen auspicious tithi or muhurta. In the event of unforeseen sanctum closures (such as an eclipse/Grahan Sutak, VIP temple security lockdown, or major festival rush):
              </p>
              <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-[13px] text-stone-700 space-y-1.5">
                <p>
                  • <strong>Automatic Next Shubh Muhurat:</strong> The ritual will be solemnized at the immediate next auspicious tithi, with advance notification sent via WhatsApp and SMS.
                </p>
                <p>
                  • <strong>Devotee Choice:</strong> If the rescheduled date is inconvenient, devotees may request a 100% full refund with zero cancellation fee.
                </p>
              </div>
            </div>

            {/* Section 3: Consecrated Prasad Handling & Purity Standards */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <KalashIcon className="w-4 h-4 text-[#E65100]" />
                <span>3. Consecrated Prasad Handling & Purity Standards</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                Prasad offerings (Banarasi Lal Peda, Ayodhya Besan Laddoo, Mathura Peda, Brahma Kund Gangajal, and Raksha Sutra) are procured fresh daily following morning Mangala Aarti:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] text-stone-700 pt-1">
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1">
                  <p className="font-bold text-[#C62828]">Pure Desi Cow Ghee & Sattvic Bhog</p>
                  <p className="text-stone-600">All sweets are prepared in pure A2 cow ghee with zero synthetic colors or chemical preservatives, adhering to FSSAI Central License #10024099000128 standards.</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1">
                  <p className="font-bold text-[#C62828]">Nitrogen-Flushed Airtight Packing</p>
                  <p className="text-stone-600">Consecrated bhog is hermetically sealed with food-grade nitrogen flush, ensuring up to 30 days of edible freshness from the date of sanctum dispatch.</p>
                </div>
              </div>
            </div>

            {/* Section 4: Express Courier Dispatch & Real-Time AWB Tracking */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#E65100]" />
                <span>4. Courier Dispatch & Real-Time AWB Tracking</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                Sacred prasad hampers are dispatched within 24 to 48 hours of ritual consecration via priority express couriers (Blue Dart Express, Delhivery, Speed Post):
              </p>
              <ul className="space-y-2 text-[13px] sm:text-sm text-stone-700">
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Live AWB Tracking:</strong> Devotees receive an authentic AWB tracking number to track shipment progress directly on <Link href="/track-order" className="text-[#E65100] underline font-bold">Track Order</Link>.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Delivery Address Accuracy:</strong> Devotees are requested to provide accurate shipping addresses with postal PIN codes to prevent delivery delays.</span>
                </li>
              </ul>
            </div>

            {/* Section 5: Video Proof Handover */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#E65100]" />
                <span>5. Video Proof Handover & Personal Devotion Rights</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                A 1080p high-definition video recording capturing your personalized Gotra Sankalp and sanctum aarti is shared via WhatsApp within 24 to 36 hours of ceremony completion, provided exclusively for your family's personal devotion and worship.
              </p>
            </div>

            {/* Section 6: Dispute Resolution & Legal Jurisdiction */}
            <div className="space-y-3.5 border-t border-amber-100 pt-6">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#E65100]" />
                <span>6. Dispute Resolution & Legal Jurisdiction</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                Any concerns or grievances arising under these terms shall first be addressed amicably through our Devotee Grievance Cell in the spirit of mutual Sanatana goodwill. In the event of formal legal proceedings, courts located in <strong>Varanasi / Lucknow, Uttar Pradesh, India</strong> shall possess exclusive jurisdiction.
              </p>

              {/* Contact Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-[#D9A441]/50 text-[13px] text-stone-700 flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
                <div>
                  <p className="font-bold text-[#C62828]">Legal & Compliance Cell</p>
                  <p className="text-stone-500">For legal inquiries or temple trust documentation: legal@vedatirth.com</p>
                </div>
                <a
                  href="mailto:legal@vedatirth.com"
                  className="px-4 py-2 rounded-xl bg-[#C62828] text-white font-bold hover:bg-[#111111] transition shrink-0 shadow-md text-center"
                >
                  Contact Legal Cell
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <VedicFooter />
    </div>
  );
}
