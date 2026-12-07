"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { RefreshCw, CheckCircle2, Clock, AlertTriangle, ShieldCheck, ArrowLeft, PhoneCall, PackageX, Truck, FileCheck, HelpCircle } from "lucide-react";
import { KalashIcon, DiyaIcon, OmIcon } from "@/components/icons/VedicIcons";

export default function RefundPolicyPage() {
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
              <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
              <span>Devotee Satisfaction & Dakshina Guarantee</span>
            </div>

            <h1 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Refund, Cancellation & Sanctum Guarantee Policy
            </h1>
            <p className="text-[13px] sm:text-sm text-amber-200/80 max-w-xl mx-auto leading-relaxed">
              धनवापसी एवं रद्दीकरण नीति • Transparent, fair, and respectful guidelines for puja cancellation, rescheduling, and fresh prasad replacements.
            </p>

            {/* Policy Interlinking Navigation Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <Link
                href="/privacy-policy"
                className="px-3.5 py-1.5 rounded-[8px] text-[13px] font-bold bg-black/30 text-amber-200/90 border border-[#D9A441]/30 hover:bg-black/50 hover:text-white transition"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="px-3.5 py-1.5 rounded-[8px] text-[13px] font-bold bg-black/30 text-amber-200/90 border border-[#D9A441]/30 hover:bg-black/50 hover:text-white transition"
              >
                Terms & Conditions
              </Link>
              <span className="px-3.5 py-1.5 rounded-[8px] text-[13px] font-bold bg-[#D9A441] text-[#1E0808] border border-[#D9A441] shadow-sm">
                Refund & Cancellation
              </span>
            </div>
          </div>
        </section>

        {/* Content Container */}
        <section className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#D9A441]/40 shadow-xl space-y-7">
            {/* Guarantee Highlight Banner */}
            <div className="p-4 sm:p-6 rounded-2xl bg-[#ECFDF5] via-teal-50 to-emerald-50 border border-emerald-300 flex items-start gap-3.5 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-sans font-bold text-base sm:text-lg text-emerald-950">
                  100% Pavitra Sankalp & Freshness Guarantee
                </p>
                <p className="text-[13px] sm:text-sm text-emerald-800 leading-relaxed">
                  Every ritual booked through VedaTirth is solemnized by certified Vedmurti Archakas with audible recitation of your sacred Gotra. If your consecrated prasad arrives damaged, unsealed, or delayed past edible shelf life, we guarantee an immediate zero-cost priority replacement or a 100% full refund within 3 to 5 business days.
                </p>
              </div>
            </div>

            {/* Section 1: Vedic Puja Cancellation & Rescheduling */}
            <div className="space-y-3.5 border-b border-amber-100 pb-6">
              <h2 className="font-sans text-lg sm:text-xl font-bold text-[#C62828] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E65100]" />
                <span>1. Vedic Puja Cancellation & Rescheduling Guidelines</span>
              </h2>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                We understand that unexpected family emergencies, health concerns, or travel changes may necessitate rescheduling or cancelling a scheduled ceremony:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 text-[13px] text-stone-700 space-y-2">
                  <p className="font-bold text-sm text-[#C62828] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Cancellation &gt; 24 Hours Prior to Muhurat:</span>
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    <strong>100% Unconditional Refund:</strong> Full refund processed immediately with zero deduction, OR complimentary date rescheduling to any future auspicious tithi of your choice without any surcharge.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-orange-50/60 border border-orange-200 text-[13px] text-stone-700 space-y-2">
                  <p className="font-bold text-sm text-[#BF360C] flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>Cancellation &lt; 24 Hours Prior to Muhurat:</span>
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Because fresh perishable samagri (bilva patra, sacred flowers, desi cow ghee) and Brahmin archaka reservations are locked 24 hours prior: <strong>Free Rescheduling at Zero Extra Fee</strong>, or an 80% refund (20% retained strictly for perishable samagri costs).
                  </p>
                </div>
              </div>
            </div>

            {/* Section 2: Consecrated Prasad & Damaged Package Policy */}
            <div className="space-y-3.5 border-b border-amber-100 pb-6">
              <h2 className="font-sans text-lg sm:text-xl font-bold text-[#C62828] flex items-center gap-2">
                <KalashIcon className="w-4 h-4 text-[#E65100]" />
                <span>2. Consecrated Prasad Orders & Replacement Protocol</span>
              </h2>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                Temple prasad contains sacred edible bhog consecrated during morning sanctum aarti and packed under strict hygiene conditions:
              </p>
              <ul className="space-y-3 text-[13px] sm:text-sm text-stone-700">
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50/50 border border-amber-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Immediate WhatsApp Photo Re-dispatch:</strong> If your prasad arrives damaged, with a broken food-grade seal, or dented in transit, simply share a photograph with our Devotee Desk at <strong>+91 98765 43210</strong> within 48 hours of delivery. A brand-new freshly consecrated prasad box is dispatched from the next morning's aarti at zero extra cost.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50/50 border border-amber-200/60">
                  <Truck className="w-4 h-4 text-[#E65100] shrink-0 mt-0.5" />
                  <span>
                    <strong>Transit Delay &amp; Lost Consignments:</strong> If shipment exceeds the committed express timeline (3–5 working days) due to courier bottlenecks or natural blockades, devotees may elect either an instant 100% refund or priority air express replacement.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
                  <PackageX className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>No Physical Return Requirement for Sacred Offerings:</strong> In reverence to holy temple bhog, consecrated items, and sacred Gangajal, devotees are <strong>never required to physically return or ship back</strong> damaged, delayed, or broken consecrated prasad. Sacred items may be respectfully immersed in soil or natural flowing water according to Vedic tradition.
                  </span>
                </li>
              </ul>
            </div>

            {/* Section 3: 100% Money-Back Guarantee Conditions */}
            <div className="space-y-3.5 border-b border-amber-100 pb-6">
              <h2 className="font-sans text-lg sm:text-xl font-bold text-[#C62828] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E65100]" />
                <span>3. Unconditional 100% Money-Back Scenarios</span>
              </h2>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                A 100% full refund is unconditionally granted to devotees in any of the following circumstances:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[13px] text-stone-700">
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
                  <p className="font-bold text-[#C62828]">1. Sanctum Force Majeure</p>
                  <p className="text-stone-600">If a booked puja cannot be solemnized due to temple closures, eclipses (Grahan Sutak), or security curfews and the devotee declines rescheduling.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
                  <p className="font-bold text-[#C62828]">2. Video Proof Audio Failure</p>
                  <p className="text-stone-600">If high-definition video proof capturing your audible Gotra recitation cannot be furnished due to unforeseen recording equipment failure.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
                  <p className="font-bold text-[#C62828]">3. Courier Non-Serviceability</p>
                  <p className="text-stone-600">If the devotee's delivery address PIN code is found strictly unserviceable by express logistics carriers and alternative delivery cannot be arranged.</p>
                </div>
              </div>
            </div>

            {/* Section 4: Refund Processing & Timeline */}
            <div className="space-y-3.5">
              <h2 className="font-sans text-lg sm:text-xl font-bold text-[#C62828] flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-[#E65100]" />
                <span>4. Refund Processing & Banking Timelines</span>
              </h2>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                Approved refunds are initiated immediately and credited directly back to the original source method (UPI, Bank Account, or Debit/Credit Card):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] text-stone-700 pt-1">
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200">
                  <p className="font-bold text-[#C62828]">UPI &amp; NetBanking Refunds:</p>
                  <p className="text-stone-600 mt-1">Settled within <strong>24 to 48 hours</strong> with immediate bank refund ARN / RRN reference shared via WhatsApp.</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200">
                  <p className="font-bold text-[#C62828]">Credit &amp; Debit Card Refunds:</p>
                  <p className="text-stone-600 mt-1">Processed within <strong>3 to 5 business days</strong> depending on the card-issuing bank's clearing cycle.</p>
                </div>
              </div>
            </div>

            {/* Devotee Helpline Callout */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF5EB] via-orange-50 to-amber-50 border border-[#D9A441]/50 text-[13px] text-stone-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-[#E65100]/10 flex items-center justify-center text-[#E65100] shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm text-[#C62828]">Devotee Seva Helpline (Toll-Free)</p>
                  <p className="text-stone-600">Need immediate help with cancellation, date change, or prasad dispatch? Call 1800-VEDA-TIRTH (06:00 AM – 10:00 PM IST)</p>
                </div>
              </div>
              <a
                href="tel:18008332847"
                className="px-4 py-2 rounded-xl bg-[#E65100] hover:bg-[#BF360C] text-white font-bold transition shrink-0 shadow-md text-center"
              >
                Call 1800-833-2847
              </a>
            </div>
          </div>
        </section>
      </main>

      <VedicFooter />
    </div>
  );
}
