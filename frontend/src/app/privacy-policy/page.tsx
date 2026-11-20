"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { ShieldCheck, Lock, Eye, Heart, ArrowLeft, CheckCircle2, ShieldAlert } from "lucide-react";
import { OmIcon } from "@/components/icons/VedicIcons";

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Devotee Trust & Sanctity Policy</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Privacy & Devotee Gotra Confidentiality Policy
            </h1>
            <p className="text-xs sm:text-sm text-amber-200/80 max-w-xl mx-auto leading-relaxed">
              गोपनीयता नीति • Respecting your sacred intentions, family lineage, and personal data with utmost reverence.
            </p>

            {/* Policy Interlinking Navigation Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37] text-[#1E0808] border border-[#D4AF37] shadow-sm">
                Privacy Policy
              </span>
              <Link
                href="/terms-and-conditions"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-black/30 text-amber-200/90 border border-[#D4AF37]/30 hover:bg-black/50 hover:text-white transition"
              >
                Terms & Conditions
              </Link>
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
                <span>Our Sacred Devotional Commitment</span>
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                At VedaTirth, we recognize that performing a Vedic puja or receiving consecrated mandir prasad is an act of deep spiritual faith. We treat every detail you share—from your family Gotra and Nakshatra to your home altar address—as sacred and inviolable trust.
              </p>
            </div>

            {/* Section 1: Devotee Information We Collect */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#E65100]" />
                <span>1. Devotee Information We Collect</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                We collect only essential devotional details required to solemnize authentic Vedic sankalpas and deliver consecrated temple prasad directly to your home altar:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs text-stone-700">
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Yajman Details:</strong> Devotee name, Gotra, Nakshatra, and Rashi for ritual pronunciation.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Family Lineage:</strong> Family member names included in the live audible Sankalp.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Sacred Dispatch:</strong> Home altar shipping address, PIN code, and recipient contact for courier delivery.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Devotee Communications:</strong> Mobile and WhatsApp number exclusively for 1080p video proof and AWB tracking.</span>
                </li>
              </ul>
            </div>

            {/* Section 2: Strict Gotra & Sankalp Confidentiality */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#E65100]" />
                <span>2. Strict Gotra & Sankalp Confidentiality</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Your Gotra, astrological details, family prayers, and Manorath are shared <strong>strictly with the designated Vedmurti Archaka</strong> conducting your puja at Kashi, Ayodhya, Vrindavan, or Haridwar. We maintain zero commercial monetization: devotional records are never leased, sold, disclosed, or shared with advertisers or external brokers.
              </p>
            </div>

            {/* Section 3: Payment & Dakshina Encryption */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>3. Payment & Dakshina Security</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                All financial contributions and seva dakshina are processed through RBI-authorized, PCI-DSS Level 1 compliant payment gateways (UPI, RuPay, NetBanking, Debit/Credit Cards). VedaTirth never stores CVV, card numbers, or UPI PINs on our servers.
              </p>
            </div>

            {/* Section 4: Video Proof Handover & Media Privacy */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#E65100]" />
                <span>4. Video Proof Handover & Privacy</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                The 1080p ritual video recording capturing your audible Gotra recitation and sanctum aarti is delivered via private WhatsApp or encrypted link. Recordings are retained securely for 60 days to allow family download, after which they are safely archived.
              </p>
            </div>

            {/* Section 5: Data Deletion & Privacy Desk */}
            <div className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#261612] flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#E65100]" />
                <span>5. Devotee Rights & Privacy Desk</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Devotees hold the absolute right to request permanent deletion of their contact and address records once puja solemnization and prasad delivery are fulfilled.
              </p>
            </div>

            {/* Contact Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border border-[#D4AF37]/50 text-xs text-stone-700 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <p className="font-bold text-[#7A1B1B]">Devotee Privacy Officer</p>
                <p className="text-stone-500">For privacy inquiries or devotional data removal requests: privacy@vedatirth.com</p>
              </div>
              <a
                href="mailto:privacy@vedatirth.com"
                className="px-4 py-2 rounded-xl bg-[#7A1B1B] text-white font-bold hover:bg-[#5E1212] transition shrink-0"
              >
                Contact Privacy Desk
              </a>
            </div>
          </div>
        </section>
      </main>

      <VedicFooter />
    </div>
  );
}
