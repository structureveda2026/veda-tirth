"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { RefreshCw, CheckCircle2, Clock, AlertTriangle, ShieldCheck, ArrowLeft, PhoneCall, PackageX } from "lucide-react";
import { KalashIcon } from "@/components/icons/VedicIcons";

export default function RefundPolicyPage() {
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
              <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
              <span>Devotee Satisfaction & Dakshina Guarantee</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Refund & Cancellation Policy
            </h1>
            <p className="text-xs sm:text-sm text-amber-200/80 max-w-xl mx-auto leading-relaxed">
              धनवापसी एवं रद्दीकरण नीति • Transparent, fair, and respectful guidelines for puja cancellation and prasad replacements.
            </p>

            {/* Policy Interlinking Navigation Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <Link
                href="/privacy-policy"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-black/30 text-amber-200/90 border border-[#D4AF37]/30 hover:bg-black/50 hover:text-white transition"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-black/30 text-amber-200/90 border border-[#D4AF37]/30 hover:bg-black/50 hover:text-white transition"
              >
                Terms & Conditions
              </Link>
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37] text-[#1E0808] border border-[#D4AF37] shadow-sm">
                Refund & Cancellation
              </span>
            </div>
          </div>
        </section>

        {/* Content Container */}
        <section className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#D4AF37]/40 shadow-xl space-y-6">
            {/* Guarantee Highlight Banner */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border border-emerald-300 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-serif font-bold text-sm sm:text-base text-emerald-950">
                  100% Pavitra Sankalp & Freshness Guarantee
                </p>
                <p className="text-xs text-emerald-800 leading-relaxed mt-0.5">
                  If your consecrated prasad arrives damaged, unsealed, or delayed past edible shelf life, we guarantee an immediate zero-cost replacement or full refund within 3 to 5 business days.
                </p>
              </div>
            </div>

            {/* Section 1: Puja Cancellation */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#7A1B1B] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E65100]" />
                <span>1. Vedic Puja Cancellation Window</span>
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                We understand that unexpected personal emergencies or family commitments may require you to reschedule or cancel a booked ritual:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs text-stone-700 space-y-1">
                  <p className="font-bold text-[#7A1B1B] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Up to 24 Hours Prior to Muhurat:</span>
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    <strong>100% Money-Back Guarantee:</strong> Full refund processed immediately, OR free rescheduling to any future tithi/date of your choice.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-orange-50/60 border border-orange-200 text-xs text-stone-700 space-y-1">
                  <p className="font-bold text-[#BF360C] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-orange-600" />
                    <span>Within 24 Hours of Puja Muhurat:</span>
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Because sacred samagri (bilva patra, fresh flowers, cow ghee) and Brahmin archaka reservations are finalized 24 hours prior: free rescheduling at <strong>Zero Extra Dakshina</strong>, or an 80% refund (20% retained strictly for perishable samagri costs).
                  </p>
                </div>
              </div>
            </div>

            {/* Section 2: Consecrated Prasad & Damaged Package Policy */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#7A1B1B] flex items-center gap-2">
                <KalashIcon className="w-4 h-4 text-[#E65100]" />
                <span>2. Consecrated Prasad Orders & Replacements</span>
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Because temple prasad contains sacred edible bhog consecrated during morning sanctum aarti:
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-stone-700">
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/50 border border-amber-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Immediate Zero-Cost Re-dispatch via WhatsApp:</strong> If the packaging seal is broken or damaged in transit, simply share a photo with our Devotee Desk at <strong>+91 98765 43210</strong>. A fresh consecrated prasad box is dispatched from the next morning's aarti at zero extra cost.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/50 border border-amber-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Courier Delay / Non-Delivery:</strong> If shipment exceeds the committed express timeline (3–5 working days), you may opt for a full refund or priority express replacement.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
                  <PackageX className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span><strong>No Physical Return Requirement for Sacred Offerings:</strong> In reverence to holy temple bhog and sacred consecrated offerings, devotees are <strong>never required to physically return or ship back</strong> damaged, delayed, or broken consecrated prasad or sacred Gangajal.</span>
                </li>
              </ul>
            </div>

            {/* Section 3: 100% Money-Back Guarantee Conditions */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#7A1B1B] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E65100]" />
                <span>3. 100% Money-Back Guarantee Conditions</span>
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                A 100% full refund is unconditionally granted to devotees in any of the following circumstances:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs text-stone-700">
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200">
                  <p className="font-bold text-[#7A1B1B]">1. Sanctum Closure</p>
                  <p className="text-stone-600 mt-1">If a booked puja cannot be solemnized due to sanctum closures and rescheduling is declined.</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200">
                  <p className="font-bold text-[#7A1B1B]">2. Recording Failure</p>
                  <p className="text-stone-600 mt-1">If video proof of the audible Gotra Sankalp cannot be furnished due to technical camera failure.</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200">
                  <p className="font-bold text-[#7A1B1B]">3. Courier Unserviceable</p>
                  <p className="text-stone-600 mt-1">If the delivery address PIN code is found unserviceable by express couriers.</p>
                </div>
              </div>
            </div>

            {/* Section 4: Refund Processing & Timeline */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#7A1B1B] flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-[#E65100]" />
                <span>4. Refund Processing & Timeline</span>
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Approved refunds are processed automatically back to the original source method (UPI, Bank Account, or Card) within <strong>3 to 5 business days</strong>. You will receive an SMS and WhatsApp confirmation with the bank refund reference number (RRN).
              </p>
            </div>

            {/* Help Callout */}
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-[#D4AF37]/50 text-xs text-stone-700 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E65100]/10 flex items-center justify-center text-[#E65100] shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-[#7A1B1B]">Devotee Seva Helpline (Toll-Free)</p>
                  <p className="text-stone-500">Need immediate help with cancellation or order change? Call 1800-VEDA-TIRTH (06:00 AM – 10:00 PM IST)</p>
                </div>
              </div>
              <a
                href="tel:18008332847"
                className="px-4 py-2 rounded-xl bg-[#E65100] hover:bg-[#BF360C] text-white font-bold transition shrink-0"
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
