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

      <main className="flex-1">
        {/* Header Banner */}
        <section className="relative bg-[#111111] text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E5E5E5] overflow-hidden">
          <img
            src="/hero_vedic_altar_banner.jpg"
            alt="VedaTirth Terms and Conditions Banner"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#111111]/45 pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10 text-center space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white hover:text-[#FFD21F] transition bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-[8px] border border-white/25"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <h1 className="font-sans text-[30px] sm:text-[40px] leading-[1.2] font-semibold tracking-[-0.02em] text-white">
              Terms &amp; Conditions
            </h1>
            <p className="text-[16px] leading-[26px] text-white/90 max-w-xl mx-auto">
              Terms governing our puja facilitation and temple prasad delivery services.
            </p>

            {/* Policy Interlinking Navigation Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <Link
                href="/privacy-policy"
                className="px-3.5 py-1.5 rounded-[8px] text-[14px] font-medium bg-white/15 text-white border border-white/25 hover:bg-white/25 transition"
              >
                Privacy Policy
              </Link>
              <span className="px-3.5 py-1.5 rounded-[8px] text-[14px] font-semibold bg-[#FFD21F] text-[#111111] border border-[#FFD21F]">
                Terms & Conditions
              </span>
              <Link
                href="/refund-policy"
                className="px-3.5 py-1.5 rounded-[8px] text-[14px] font-medium bg-white/15 text-white border border-white/25 hover:bg-white/25 transition"
              >
                Refund & Cancellation
              </Link>
            </div>
          </div>
        </section>

        {/* Content Container */}
        <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-[12px] sm:rounded-2xl p-5 sm:p-8 border border-[#E5E5E5] shadow-[0_2px_8px_rgba(17,17,17,0.04)] space-y-6">
            {/* Introduction */}
            <div className="space-y-3 border-b border-[#EAEAEA] pb-6">
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#C62828] flex items-center gap-2">
                <OmIcon className="w-5 h-5 text-[#D9A441]" />
                <span>Scope of Sacred Facilitation</span>
              </h2>
              <p className="text-sm text-[#555555] leading-relaxed">
                VedaTirth operates as an independent devotional platform connecting devotees across Bharat and overseas with authenticated temple traditions, certified Vedmurti archakas, and sanctum-consecrated prasad offerings from Kashi Vishwanath, Ayodhya Ram Janmabhoomi, Vrindavan Banke Bihari, and Haridwar Maa Ganga. VedaTirth acts as a devotional facilitator and does not represent administrative shrine boards or government temple trusts.
              </p>
              <div className="p-3.5 rounded-xl bg-[#FFF8DB] border border-[#EAEAEA] text-[14px] text-[#555555] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Devotional Sanctity Covenant:</strong> By booking a puja or ordering consecrated prasad through VedaTirth, the devotee affirms their reverence for Vedic shastras and agrees to these covenants governing ritual execution, prasad handling, and delivery.
                </p>
              </div>
            </div>

            {/* Section 1: Authentic Archakas & Ritual Execution */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <MandirIcon className="w-4 h-4 text-[#C62828]" />
                <span>1. Authentic Certified Archakas & Ritual Vidhi</span>
              </h3>
              <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed">
                All pujas booked through VedaTirth are solemnized strictly by ordained Pandits affiliated with recognized Vedic institutions, including the <strong>Kashi Vidwat Parishad</strong> and traditional Dham Mathas:
              </p>
              <ul className="space-y-2 text-[14px] sm:text-sm text-[#555555]">
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Yajman Accuracy:</strong> Devotees are responsible for furnishing correct Gotra, Janma Nakshatra, and family names during booking to ensure flawless pronunciation during the audible Sankalp.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Priestly Authority:</strong> Ordained archakas exercise spiritual discretion regarding exact Sanskrit mantra chanting and samagri offerings in strict alignment with authentic Agamas and Shastras.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Faith & Spiritual Intention:</strong> Pujas are sacred spiritual rites performed out of devotion (Shraddha). Spiritual fruits (Punya) and divine grace are matters of personal faith and divine blessings, not commercial guarantees of material outcomes.</span>
                </li>
              </ul>
            </div>

            {/* Section 2: Ritual Muhurtas & Sanctum Variations */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#C62828]" />
                <span>2. Ritual Muhurtas & Sanctum Variations</span>
              </h3>
              <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed">
                Pujas are solemnized on the chosen auspicious tithi or muhurta. In the event of unforeseen sanctum closures (such as an eclipse/Grahan Sutak, VIP temple security lockdown, or major festival rush):
              </p>
              <div className="p-3.5 rounded-xl bg-[#FFF8DB] border border-[#EAEAEA] text-[14px] text-[#555555] space-y-1.5">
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
                <KalashIcon className="w-4 h-4 text-[#C62828]" />
                <span>3. Consecrated Prasad Handling & Purity Standards</span>
              </h3>
              <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed">
                Prasad offerings (Banarasi Lal Peda, Ayodhya Besan Laddoo, Mathura Peda, Brahma Kund Gangajal, and Raksha Sutra) are procured fresh daily following morning Mangala Aarti:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14px] text-[#555555] pt-1">
                <div className="p-3 rounded-xl bg-[#FFF8DB] border border-[#EAEAEA] space-y-1">
                  <p className="font-bold text-[#C62828]">Pure Desi Cow Ghee & Sattvic Bhog</p>
                  <p className="text-[#555555]">All sweets are prepared in pure A2 cow ghee with zero synthetic colors or chemical preservatives, adhering to FSSAI Central License #10024099000128 standards.</p>
                </div>
                <div className="p-3 rounded-xl bg-[#FFF8DB] border border-[#EAEAEA] space-y-1">
                  <p className="font-bold text-[#C62828]">Nitrogen-Flushed Airtight Packing</p>
                  <p className="text-[#555555]">Consecrated bhog is hermetically sealed with food-grade nitrogen flush, ensuring up to 30 days of edible freshness from the date of sanctum dispatch.</p>
                </div>
              </div>
            </div>

            {/* Section 4: Express Courier Dispatch & Real-Time AWB Tracking */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#C62828]" />
                <span>4. Courier Dispatch & Real-Time AWB Tracking</span>
              </h3>
              <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed">
                Sacred prasad hampers are dispatched within 24 to 48 hours of ritual consecration via priority express couriers (Blue Dart Express, Delhivery, Speed Post):
              </p>
              <ul className="space-y-2 text-[14px] sm:text-sm text-[#555555]">
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Live AWB Tracking:</strong> Devotees receive an authentic AWB tracking number to track shipment progress directly on <Link href="/track-order" className="text-[#C62828] underline font-bold">Track Order</Link>.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Delivery Address Accuracy:</strong> Devotees are requested to provide accurate shipping addresses with postal PIN codes to prevent delivery delays.</span>
                </li>
              </ul>
            </div>

            {/* Section 5: Video Proof Handover */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#C62828]" />
                <span>5. Video Proof Handover & Personal Devotion Rights</span>
              </h3>
              <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed">
                A HD video high-definition video recording capturing your personalized Gotra Sankalp and sanctum aarti is shared via WhatsApp within 24 to 36 hours of ceremony completion, provided exclusively for your family's personal devotion and worship.
              </p>
            </div>

            {/* Section 6: Dispute Resolution & Legal Jurisdiction */}
            <div className="space-y-3.5 border-t border-[#EAEAEA] pt-6">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#C62828]" />
                <span>6. Dispute Resolution & Legal Jurisdiction</span>
              </h3>
              <p className="text-[14px] sm:text-sm text-[#555555] leading-relaxed">
                Any concerns or grievances arising under these terms shall first be addressed amicably through our Devotee Grievance Cell in the spirit of mutual Sanatana goodwill. In the event of formal legal proceedings, courts located in <strong>Varanasi / Lucknow, Uttar Pradesh, India</strong> shall possess exclusive jurisdiction.
              </p>

              {/* Contact Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF8DB] border border-[#EAEAEA] text-[14px] text-[#555555] flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
                <div>
                  <p className="font-semibold text-[#C62828]">Legal &amp; Compliance Cell</p>
                  <p className="text-[#555555]">For legal inquiries or temple trust documentation, please reach out through our Devotee Support desk.</p>
                </div>
                <Link
                  href="/support"
                  className="px-4 py-2 rounded-[10px] bg-[#FFD21F] text-[#111111] font-semibold hover:bg-[#f2c40e] transition shrink-0 text-center"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <VedicFooter />
    </div>
  );
}
