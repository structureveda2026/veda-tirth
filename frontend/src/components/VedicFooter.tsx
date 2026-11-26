"use client";

import React from "react";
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
  Heart,
  Droplets,
  Video,
  User,
  Clock,
} from "lucide-react";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
} from "@/components/icons/VedicIcons";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.476-.15-.676.15-.2.301-.776.978-.952 1.179-.175.2-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.493-.895-.798-1.5-1.783-1.676-2.084-.175-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.175.2-.301.301-.501.1-.2.05-.376-.025-.527-.075-.15-.676-1.63-.927-2.234-.244-.588-.493-.509-.676-.518-.175-.009-.376-.009-.576-.009-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.508 0 1.48 1.078 2.909 1.228 3.11.15.2 2.122 3.24 5.141 4.544.718.31 1.278.496 1.716.635.722.23 1.379.197 1.9.12.579-.087 1.78-.727 2.03-1.43.25-.702.25-1.304.175-1.43-.075-.125-.276-.2-.577-.35zM12.04 2C6.54 2 2.08 6.46 2.08 11.96c0 1.76.46 3.48 1.33 5l-1.41 5.16 5.28-1.38a9.92 9.92 0 0 0 4.76 1.22h.01c5.5 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.92-7.04A9.89 9.89 0 0 0 12.04 2z" />
    </svg>
  );
}

export default function VedicFooter() {
  const whatsappLink =
    "https://wa.me/919621340116?text=Jai%20Shri%20Krishna%2C%20I%20would%20like%20assistance%20with%20VedaTirth%20services";

  return (
    <footer className="bg-[#120404] text-amber-100/90 pt-8 pb-28 md:pb-12 border-t-2 border-[#D4AF37]/50 relative overflow-hidden text-xs">
      {/* Subtle Warm Glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-80 h-80 bg-[#FF6F00]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Gold Border Accent */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
        
        {/* Main 4-Column Compact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-6 border-b border-[#D4AF37]/25">
          
          {/* Column 1: Platform & Credentials */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img
                src="/veda-structure-icon.jpeg"
                alt="Veda Structure Logo"
                className="w-8 h-8 rounded-full object-cover border border-[#D4AF37] shadow-sm shrink-0"
              />
              <div>
                <h3 className="font-serif font-black text-sm text-white tracking-wide">
                  VedaTirth Seva
                </h3>
                <span className="font-devanagari text-[10px] text-amber-300 font-bold block">
                  ॥ पवित्र तीर्थ सेवा ॥
                </span>
              </div>
            </div>

            <p className="text-stone-300 text-xs leading-relaxed">
              Facilitating authentic consecrated temple prasad and Vedic rituals directly from Kashi Vishwanath, Ayodhya Ram Mandir, Vrindavan, and Haridwar.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://www.youtube.com/@vedastructure"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veda Structure YouTube"
                className="w-7 h-7 rounded-lg bg-black/40 hover:bg-[#FF0000]/20 border border-amber-300/20 hover:border-[#FF0000]/60 flex items-center justify-center text-stone-300 hover:text-white transition"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/vedastructure.official/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veda Structure Instagram"
                className="w-7 h-7 rounded-lg bg-black/40 hover:bg-[#E1306C]/20 border border-amber-300/20 hover:border-[#E1306C]/60 flex items-center justify-center text-stone-300 hover:text-white transition"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/veda-structure-ba7517355/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veda Structure LinkedIn"
                className="w-7 h-7 rounded-lg bg-black/40 hover:bg-[#0A66C2]/20 border border-amber-300/20 hover:border-[#0A66C2]/60 flex items-center justify-center text-stone-300 hover:text-white transition"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/vedastructure/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veda Structure Facebook"
                className="w-7 h-7 rounded-lg bg-black/40 hover:bg-[#1877F2]/20 border border-amber-300/20 hover:border-[#1877F2]/60 flex items-center justify-center text-stone-300 hover:text-white transition"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 border border-emerald-500/40 text-[11px] text-emerald-300 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Kashi Vidwat Parishad Authorized</span>
              </div>
              <div className="text-[10px] text-stone-400 font-mono pl-0.5">
                FSSAI Central Lic. #10024099000128
              </div>
            </div>
          </div>

          {/* Column 2: Sacred Prasad Offerings */}
          <div className="space-y-2.5">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-wider border-b border-[#D4AF37]/30 pb-1.5 flex items-center gap-1.5">
              <DiyaIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Sacred Prasad</span>
            </h4>
            <ul className="space-y-1.5 text-stone-300">
              <li>
                <Link
                  href="/prasad?destination=kashi"
                  className="hover:text-amber-300 transition py-0.5 inline-flex items-center gap-1.5 group"
                >
                  <TrishulIcon className="w-3 h-3 text-amber-400 shrink-0" />
                  <span>Kashi Vishwanath Mahaprasad</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/prasad?destination=ayodhya"
                  className="hover:text-amber-300 transition py-0.5 inline-flex items-center gap-1.5 group"
                >
                  <BowArrowIcon className="w-3 h-3 text-orange-400 shrink-0" />
                  <span>Ayodhya Ram Lalla Besan Laddoo</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/prasad?destination=vrindavan"
                  className="hover:text-amber-300 transition py-0.5 inline-flex items-center gap-1.5 group"
                >
                  <PeacockFeatherIcon className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Banke Bihari Mathura Peda</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/prasad?destination=haridwar"
                  className="hover:text-amber-300 transition py-0.5 inline-flex items-center gap-1.5 group"
                >
                  <Droplets className="w-3 h-3 text-teal-400 shrink-0" />
                  <span>Haridwar Brahma Kund Gangajal</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/prasad"
                  className="text-amber-300 hover:text-white font-semibold inline-flex items-center gap-1 pt-1"
                >
                  <span>Explore All Consecrated Offerings →</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Vedic Pujas & Holy Dhams */}
          <div className="space-y-2.5">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-wider border-b border-[#D4AF37]/30 pb-1.5 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#E65100]" />
              <span>Pujas & Holy Dhams</span>
            </h4>
            <ul className="space-y-1.5 text-stone-300">
              <li>
                <Link
                  href="/puja-booking?puja=rudrabhishek-kashi"
                  className="hover:text-amber-300 transition py-0.5 inline-flex items-center gap-1.5 group"
                >
                  <TrishulIcon className="w-3 h-3 text-amber-400 shrink-0" />
                  <span>Maha Rudrabhishek (Kashi)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/puja-booking?puja=ram-lalla-archana"
                  className="hover:text-amber-300 transition py-0.5 inline-flex items-center gap-1.5 group"
                >
                  <BowArrowIcon className="w-3 h-3 text-orange-400 shrink-0" />
                  <span>Ram Lalla Sahasranama Archana</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/puja-booking?puja=ganga-aarti-sankalp-haridwar"
                  className="hover:text-amber-300 transition py-0.5 inline-flex items-center gap-1.5 group"
                >
                  <Droplets className="w-3 h-3 text-teal-400 shrink-0" />
                  <span>Har Ki Pauri Maha Ganga Aarti</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/tirthas"
                  className="hover:text-amber-300 transition py-0.5 inline-flex items-center gap-1.5 group"
                >
                  <MapPin className="w-3 h-3 text-amber-300 shrink-0" />
                  <span>Holy Tirthas & Sanctum Guides</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/pujas/category"
                  className="hover:text-amber-300 transition py-0.5 inline-flex items-center gap-1.5 group"
                >
                  <Flame className="w-3 h-3 text-[#E65100] shrink-0" />
                  <span>All Puja Categories & Sevas</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/sanctity"
                  className="text-amber-300 hover:text-white font-semibold inline-flex items-center gap-1 pt-1"
                >
                  <span>5-Stage Pavitra Guarantee →</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Devotee Assistance & Helplines */}
          <div className="space-y-2.5">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-wider border-b border-[#D4AF37]/30 pb-1.5 flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Devotee Assistance</span>
            </h4>
            <div className="space-y-2">
              <a
                href="tel:919621340116"
                className="flex items-center gap-2 p-1.5 rounded-lg bg-black/40 hover:bg-black/60 border border-amber-300/20 text-stone-200 transition"
              >
                <PhoneCall className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="font-semibold text-[11px]">+91 96213 40116</span>
              </a>

              <a
                href="https://wa.me/919621340116?text=Jai%20Shri%20Krishna%2C%20I%20would%20like%20assistance%20with%20VedaTirth%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-1.5 rounded-lg bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-600/40 text-emerald-300 transition"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="font-semibold text-[11px]">+91 96213 40116 (WhatsApp)</span>
              </a>

              <a
                href="mailto:support@vedastructure.com"
                className="flex items-center gap-2 p-1.5 rounded-lg bg-black/40 hover:bg-black/60 border border-amber-300/20 text-stone-200 transition"
              >
                <Mail className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="text-[11px]">support@vedastructure.com</span>
              </a>

              <div className="flex items-start gap-2 p-1.5 rounded-lg bg-black/30 border border-amber-300/15 text-stone-300 text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                <span>Spiritual Sanctum: Kashi (Varanasi), Uttar Pradesh, India</span>
              </div>

              <Link
                href="/track-order"
                className="flex items-center justify-between p-1.5 rounded-lg bg-amber-950/40 hover:bg-amber-950/70 border border-[#D4AF37]/40 text-amber-200 transition font-semibold text-[11px]"
              >
                <span className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Track Your Offering</span>
                </span>
                <span>→</span>
              </Link>

              <Link
                href="/account"
                className="flex items-center justify-between p-1.5 rounded-lg bg-black/40 hover:bg-black/60 border border-amber-300/20 text-stone-200 transition text-[11px]"
              >
                <span className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Devotee Sacred Account</span>
                </span>
                <span className="text-stone-400">→</span>
              </Link>

              <Link
                href="/account/orders"
                className="flex items-center justify-between p-1.5 rounded-lg bg-black/40 hover:bg-black/60 border border-amber-300/20 text-stone-200 transition text-[11px]"
              >
                <span className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Past Orders &amp; Sevas</span>
                </span>
                <span className="text-stone-400">→</span>
              </Link>

              <Link
                href="/pujas/category"
                className="flex items-center justify-between p-1.5 rounded-lg bg-black/40 hover:bg-black/60 border border-amber-300/20 text-stone-200 transition text-[11px]"
              >
                <span className="flex items-center gap-2">
                  <Flame className="w-3.5 h-3.5 text-[#E65100] shrink-0" />
                  <span>Puja Categories Catalog</span>
                </span>
                <span className="text-stone-400">→</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Compact Trust Seals Bar (Single Horizontal Strip) */}
        <div className="p-3 rounded-2xl bg-black/40 border border-[#D4AF37]/30 flex flex-wrap items-center justify-around gap-3 text-center text-[11px] text-stone-300">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Kashi Vidwat Parishad Archakas</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>FSSAI Central Lic. #10024099000128</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>NABL Certified A2 Cow Ghee</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5 text-emerald-400" />
            <span>1080p Gotra Video Proof</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-amber-300" />
            <span>100% Pavitra Delivery Guarantee</span>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Policies */}
        <div className="pt-2 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-stone-400">
          <div className="flex items-center gap-1.5 text-center md:text-left">
            <KalashIcon className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <p>© 2026 Veda Structure. All rights reserved.</p>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-amber-200/80 font-medium">
            <Link href="/privacy-policy" className="hover:text-amber-100 hover:underline transition">
              Privacy Policy
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/terms-and-conditions" className="hover:text-amber-100 hover:underline transition">
              Terms & Conditions
            </Link>
            <span className="text-white/20">•</span>
            <Link href="/refund-policy" className="hover:text-amber-100 hover:underline transition">
              Refund & Cancellation
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
