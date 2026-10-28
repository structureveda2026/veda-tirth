"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  PhoneCall,
  Mail,
  MapPin,
  Flame,
  CheckCircle2,
  Lock,
  ArrowRight,
  Heart,
  Droplets,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  BajrangFlagIcon,
  AnnapurnaGrainIcon,
  KalashIcon,
  DiyaIcon,
  OmIcon,
} from "@/components/icons/VedicIcons";

export default function VedicFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-[#1C0D0A] text-amber-100/90 pt-8 sm:pt-10 pb-8 sm:pb-10 border-t-2 border-[#D4AF37] relative overflow-hidden">
      {/* Background Subtle Mandala */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Auspicious Maha Shloka Banner */}
        <div className="text-center pb-8 border-b border-[#D4AF37]/30 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-[#D4AF37]/40 text-amber-300 text-xs font-semibold mb-1">
            <DiyaIcon className="w-3.5 h-3.5 text-amber-300" />
            <span>कल्याण मन्त्र • Universal Vedic Blessing</span>
          </div>
          <p className="font-devanagari text-lg sm:text-2xl font-bold text-amber-200 tracking-wide leading-relaxed">
            ॐ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः । सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥
          </p>
          <p className="text-xs sm:text-sm text-amber-200/70 italic max-w-2xl mx-auto">
            "May all beings everywhere be happy and free from illness; may all perceive auspiciousness; may no one suffer sorrow."
          </p>
        </div>

        {/* Newsletter Devotional Bar */}
        <div className="bg-gradient-to-r from-[#2B130E] via-[#3D1A13] to-[#2B130E] p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/40 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                Daily Mandir Darshan & Auspicious Tithi Alerts
              </h3>
            </div>
            <p className="text-xs text-amber-200/75 max-w-xl">
              Receive auspicious Ekadashi, Purnima, Pradosh Vrat reminders and morning sanctum darshan updates directly to your inbox.
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-950/60 px-4 py-3 rounded-xl border border-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              <span>Pranam! You are enrolled in the VedaTirth Devotee Satsang.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row w-full lg:w-auto max-w-md gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email for Tithi updates"
                className="w-full sm:flex-1 px-4 py-2.5 rounded-xl bg-black/40 border border-[#D4AF37]/50 text-xs text-amber-100 placeholder-amber-200/40 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <button
                type="submit"
                className="w-full sm:w-auto bg-gradient-to-r from-[#E65100] to-[#FF6F00] hover:from-[#BF360C] hover:to-[#E65100] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap shadow-md cursor-pointer"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* 4 Column Structured Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Col 1: Brand & Reverent Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E65100] to-[#D4AF37] flex items-center justify-center font-bold text-white shadow-md ring-2 ring-[#D4AF37]/40">
                <KalashIcon className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-white leading-tight">
                  Veda<span className="text-[#E65100]">Tirth</span>
                </span>
                <span className="text-[10px] text-amber-300 font-devanagari font-semibold tracking-wider">
                  वेदतीर्थ सेवा
                </span>
              </div>
            </div>

            <p className="text-xs text-amber-100/80 leading-relaxed">
              Bridging the divine distance between sacred temple altars and devotee homes across Bharat. Delivering 100% authentic consecrated prasad with supreme Vedic sanctity, vacuum-sealed freshness, and devotion.
            </p>

            <div className="flex items-center gap-2.5 text-xs text-emerald-400 font-semibold bg-emerald-950/40 p-3 rounded-xl border border-emerald-800/60">
              <ShieldCheck className="w-4 h-4 flex-shrink-0 text-emerald-400" />
              <span className="text-[11px] leading-tight">
                FSSAI Certified Satvik Kitchens & Food-Safe Tamper Proof Packaging
              </span>
            </div>
          </div>

          {/* Col 2: Sacred Tirth Prasad (Clean Icon Library Icons) */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-[#D4AF37]/30 pb-2">
              <DiyaIcon className="w-4 h-4 text-[#D4AF37]" />
              <span>Sacred Tirth Prasad</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-amber-100/75">
              <li>
                <Link
                  href="/prasad"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <TrishulIcon className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition flex-shrink-0" />
                  <span>Kashi Vishwanath Mahaprasad</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/prasad"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <BowArrowIcon className="w-3.5 h-3.5 text-orange-400 group-hover:scale-110 transition flex-shrink-0" />
                  <span>Ayodhya Ram Lalla Besan Laddoo</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/prasad"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <PeacockFeatherIcon className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition flex-shrink-0" />
                  <span>Banke Bihari Mathura Peda</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/prasad"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <BajrangFlagIcon className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition flex-shrink-0" />
                  <span>Hanuman Garhi Sindoor & Laddoo</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/prasad"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <AnnapurnaGrainIcon className="w-3.5 h-3.5 text-yellow-400 group-hover:scale-110 transition flex-shrink-0" />
                  <span>Maa Annapurna Akshat Seva Box</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Online Pujas & Sankalp */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-[#D4AF37]/30 pb-2">
              <Flame className="w-4 h-4 text-[#E65100]" />
              <span>Online Vedic Puja Seva</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-amber-100/75">
              <li>
                <Link
                  href="/puja-booking?puja=rudrabhishek-kashi"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <TrishulIcon className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>Maha Rudrabhishek (Kashi)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/puja-booking?puja=ram-lalla-archana"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <BowArrowIcon className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                  <span>Ram Lalla Sahasranama (Ayodhya)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/puja-booking?puja=banke-bihari-chhappan-bhog-seva"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <PeacockFeatherIcon className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Banke Bihari Shringar & Bhog (Vrindavan)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/puja-booking"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                  <span>Personalized Gotra & Video Sankalp</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/sanctity"
                  className="hover:text-[#D4AF37] transition flex items-center gap-2 group"
                >
                  <Droplets className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span>5-Stage Pavitra Quality Guarantee</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Devotee Support (Dummy VedaTirth Contact) */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-[#D4AF37]/30 pb-2">
              <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
              <span>Devotee Helpline & Support</span>
            </h4>
            <div className="space-y-3 text-xs text-amber-100/80">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-amber-300/20 flex items-center justify-center flex-shrink-0">
                  <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">1800-VEDA-TIRTH</p>
                  <p className="text-[10px] text-amber-200/60">Toll-Free, 8 AM - 8 PM IST</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-amber-300/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="font-semibold text-white">seva@vedatirth.com</p>
                  <p className="text-[10px] text-amber-200/60">Dedicated Devotee Response</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-amber-300/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="font-semibold text-white">VedaTirth Seva Kendra</p>
                  <p className="text-[10px] text-amber-200/60 leading-tight">
                    Shri Kashi Dham Marg, Varanasi 221001 (Uttar Pradesh)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges Bar */}
        <div className="py-6 border-y border-[#D4AF37]/25 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-amber-200/90 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>100% Shuddh Desi Ghee</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-amber-200/90 font-medium">
            <Lock className="w-4 h-4 text-[#D4AF37]" />
            <span>256-Bit SSL Encrypted Seva</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-amber-200/90 font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
            <span>Tamper-Proof Vacuum Seal</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-amber-200/90 font-medium">
            <DiyaIcon className="w-4 h-4 text-[#D4AF37]" />
            <span>Daily Mandir Consecration</span>
          </div>
        </div>

        {/* Legal & Temple Disclaimer */}
        <div className="text-[11px] text-amber-200/60 space-y-3 leading-relaxed">
          <p>
            <strong>Devotional Facilitation Disclaimer:</strong> VedaTirth Seva operates as an independent sacred facilitation and devotional courier platform. Offerings and prasad are procured fresh daily through authorized temple mathas, verified trust distribution centers, and certified local sevadars on behalf of participating devotees. All temple names and emblems remain the reverent property of their respective religious trusts.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-white/10 gap-3 text-xs">
            <p className="text-amber-200/80">
              © 2026 VedaTirth Seva Platform. Consecrated with Devotion across Bharat.
            </p>
            <div className="flex items-center gap-4 text-amber-200/80 flex-wrap justify-center">
              <Link href="/prasad" className="hover:underline">Prasad Store</Link>
              <span>•</span>
              <Link href="/puja-booking" className="hover:underline">Puja Booking</Link>
              <span>•</span>
              <Link href="/tirthas" className="hover:underline">Holy Tirthas</Link>
              <span>•</span>
              <Link href="/sanctity" className="hover:underline">Sanctity Guarantee</Link>
              <span>•</span>
              <Link href="/track-order" className="hover:underline">Track Order</Link>
              <span>•</span>
              <Link href="/support" className="hover:underline">Devotee Support</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
