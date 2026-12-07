"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import { ShieldCheck, Lock, Eye, Heart, ArrowLeft, CheckCircle2, ShieldAlert, FileText, Database, UserCheck, BellOff, HelpCircle } from "lucide-react";
import { OmIcon } from "@/components/icons/VedicIcons";

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Devotee Trust & Sanctity Policy</span>
            </div>

            <h1 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Privacy & Devotee Gotra Confidentiality Policy
            </h1>
            <p className="text-[13px] sm:text-sm text-amber-200/80 max-w-xl mx-auto leading-relaxed">
              गोपनीयता नीति • Respecting your sacred intentions, family lineage, and personal data with utmost Vedic reverence.
            </p>

            {/* Policy Interlinking Navigation Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="px-3.5 py-1.5 rounded-[8px] text-[13px] font-bold bg-[#D9A441] text-[#1E0808] border border-[#D9A441] shadow-sm">
                Privacy Policy
              </span>
              <Link
                href="/terms-and-conditions"
                className="px-3.5 py-1.5 rounded-[8px] text-[13px] font-bold bg-black/30 text-amber-200/90 border border-[#D9A441]/30 hover:bg-black/50 hover:text-white transition"
              >
                Terms & Conditions
              </Link>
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
                <span>Our Sacred Devotional Commitment</span>
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                At VedaTirth, we recognize that performing a Vedic ritual or receiving consecrated mandir prasad is an act of deep spiritual faith and sacred surrender. In Sanatana Dharma, a devotee’s Gotra, ancestral lineage, and personal prayers (Manorath) are divine covenants between the soul and the Supreme Deity. We honor this sacred bond by treating all devotee information with inviolable reverential sanctity and strict confidentiality under Indian Information Technology laws (IT Act 2000 & Digital Personal Data Protection Act 2023).
              </p>
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[13px] text-stone-700 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Zero Commercial Monetization Pledge:</strong> VedaTirth maintains an absolute pledge never to sell, rent, broker, disclose, or trade your family Gotra, puja histories, phone numbers, or residential addresses with any commercial advertisers, marketing aggregators, or third-party data brokers.
                </p>
              </div>
            </div>

            {/* Section 1: Devotee Information We Collect */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#E65100]" />
                <span>1. Devotee Information We Collect</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                We collect only the essential devotional and logistical information necessary to solemnize authentic Vedic sankalpas and deliver consecrated temple prasad to your home altar:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[13px] text-stone-700">
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 space-y-1">
                  <p className="font-bold text-[#C62828] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Yajman & Lineage Details:</span>
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Devotee full name, Vedic Gotra (गोत्र), Janma Nakshatra (जन्म नक्षत्र), Rashi (राशि), and specific prayer intentions (मनोकामना/संकल्प) required for authentic chanting during the ritual.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 space-y-1">
                  <p className="font-bold text-[#C62828] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Family Members for Sankalp:</span>
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Names, relationships, and birth details of family members included in the collective audible Gotra Sankalp recitation during the live ceremony.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 space-y-1">
                  <p className="font-bold text-[#C62828] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Home Altar Dispatch Address:</span>
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Physical residential address, postal PIN code, city, and nearest landmark required for express couriers to deliver consecrated prasad boxes and Gangajal bottles.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 space-y-1">
                  <p className="font-bold text-[#C62828] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Communication & Proof Delivery:</span>
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Primary mobile phone number, WhatsApp number, and email address used exclusively for sending 1080p ritual video proof, live muhurat updates, and real-time Blue Dart AWB tracking.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 2: Strict Gotra & Sankalp Confidentiality */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#E65100]" />
                <span>2. Strict Gotra & Ritual Sanctity Non-Disclosure</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                In Sanatana tradition, speaking the Yajman's Gotra before the holy fire (Yajna Kunda) or sanctum deity invites divine blessings directly upon the family tree. To protect this sacred ritual:
              </p>
              <ul className="space-y-2 text-[13px] sm:text-sm text-stone-700">
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Authorized Archaka Access Only:</strong> Gotra details are shared exclusively with the ordained Vedmurti Archaka assigned to solemnize your puja at Kashi Vishwanath, Ayodhya Ram Mandir, Vrindavan Banke Bihari, or Haridwar Maa Ganga.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Zero Third-Party Aggregation:</strong> Gotra and personal prayers are never stored in publicly queryable databases or shared with outside marketing firms.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Devotional Discretion:</strong> Pandits solemnizing the rituals are bound by traditional vows of priestly confidentiality and ecclesiastical discretion.</span>
                </li>
              </ul>
            </div>

            {/* Section 3: Physical Dispatch & Transit Confidentiality */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <Database className="w-4 h-4 text-[#E65100]" />
                <span>3. Physical Dispatch & Delivery Partner Confidentiality</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                To fulfill our sacred delivery promise, physical addresses and phone numbers are shared strictly with our contracted express logistics partners (Blue Dart Express, India Post Speed Post, and Delhivery):
              </p>
              <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-[13px] text-stone-700 space-y-1.5">
                <p>
                  • <strong>Single-Purpose Use:</strong> Logistics partners receive shipping coordinates strictly to execute doorstep delivery and provide SMS delivery notifications.
                </p>
                <p>
                  • <strong>Zero Solicitation Contracts:</strong> Logistics partners are legally barred from using devotee contact details for promotional messages, surveys, or unauthorized commercial activities.
                </p>
              </div>
            </div>

            {/* Section 4: Video Proof Handover & Media Retention */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#E65100]" />
                <span>4. Sankalp Video Proof & Digital Media Sanctity</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                The 1080p high-definition recording documenting your personalized Gotra Sankalp and sanctum aarti is delivered privately via direct WhatsApp or secure cloud link:
              </p>
              <ul className="space-y-2 text-[13px] sm:text-sm text-stone-700">
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Private Transmission:</strong> Videos are sent only to the registered devotee WhatsApp or email, never uploaded to public video platforms without explicit consent.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>60-Day Active Retention:</strong> Video files are retained on high-speed servers for 60 days following ceremony completion so families may download and preserve them on their personal devices.</span>
                </li>
                <li className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Secure Cold Archival:</strong> After 60 days, active links expire and videos are moved to encrypted cold storage for verification integrity before automatic deletion.</span>
                </li>
              </ul>
            </div>

            {/* Section 5: Payment Dakshina & Bank-Grade Security */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>5. Payment Dakshina & Transactional Security</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                All financial contributions, puja dakshina, and prasad orders are processed through RBI-authorized, PCI-DSS Level 1 compliant payment gateways (UPI, RuPay, NetBanking, Debit/Credit Cards):
              </p>
              <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 text-[13px] text-emerald-950 space-y-1">
                <p>
                  • <strong>Zero Card/UPI Storage:</strong> VedaTirth never accesses, stores, or processes card CVV numbers, net banking passwords, or UPI PINs.
                </p>
                <p>
                  • <strong>256-Bit TLS Encryption:</strong> All transactions are guarded with military-grade 256-bit SSL/TLS cryptographic encryption ensuring complete financial confidentiality.
                </p>
              </div>
            </div>

            {/* Section 6: Devotee Rights & Data Autonomy */}
            <div className="space-y-3.5">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#E65100]" />
                <span>6. Devotee Rights & Data Autonomy</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                Devotees maintain absolute control over their personal information and can exercise the following statutory rights at any time:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[13px] text-stone-700">
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                  <p className="font-bold text-[#C62828]">Right of Access</p>
                  <p className="text-stone-600">Request a complete copy of all personal details and puja records associated with your account.</p>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                  <p className="font-bold text-[#C62828]">Right of Rectification</p>
                  <p className="text-stone-600">Correct any spelling in Gotra, Nakshatra, or shipping address before ritual solemnization begins.</p>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                  <p className="font-bold text-[#C62828]">Right to Erasure</p>
                  <p className="text-stone-600">Request permanent deletion of your phone number and address records once puja and prasad delivery are fulfilled.</p>
                </div>
              </div>
            </div>

            {/* Section 7: Grievance Redressal & Privacy Officer */}
            <div className="space-y-3 border-t border-amber-100 pt-6">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#111111] flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#E65100]" />
                <span>7. Grievance Redressal Officer & Privacy Contact</span>
              </h3>
              <p className="text-[13px] sm:text-sm text-stone-600 leading-relaxed">
                In compliance with the Information Technology Act 2000 and the Digital Personal Data Protection Act 2023, our designated Grievance Officer promptly resolves any devotee data inquiries within 48 business hours:
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF5EB] via-orange-50 to-amber-50 border border-[#D9A441]/50 text-[13px] text-stone-700 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-bold text-sm text-[#C62828]">Devotee Privacy & Grievance Cell</p>
                  <p className="text-stone-600">VedaTirth Seva Trust, Assi Ghat Road, Kashi (Varanasi), Uttar Pradesh - 221005</p>
                  <p className="text-stone-500">Email: <strong>privacy@vedatirth.com</strong> | Devotee Helpline: <strong>+91 98765 43210</strong></p>
                </div>
                <a
                  href="mailto:privacy@vedatirth.com"
                  className="px-4 py-2 rounded-xl bg-[#C62828] text-white font-bold hover:bg-[#111111] transition shrink-0 shadow-md text-center"
                >
                  Contact Privacy Desk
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
