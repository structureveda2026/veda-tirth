"use client";

import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/siteConfig";
import { PhoneCall, Mail, MapPin } from "lucide-react";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.672L2.667 29.333l6.832-1.792A13.28 13.28 0 0 0 16.002 29.333C23.36 29.333 29.333 23.36 29.333 16c0-7.36-5.973-13.333-13.331-13.333zm0 24.448a11.07 11.07 0 0 1-5.643-1.544l-.405-.24-4.053 1.064 1.083-3.952-.264-.421A11.065 11.065 0 0 1 4.907 16c0-6.117 4.976-11.093 11.095-11.093S27.093 9.883 27.093 16s-4.976 11.115-11.091 11.115zm6.085-8.304c-.333-.168-1.973-.973-2.277-1.085-.304-.112-.528-.168-.752.168-.224.336-.864 1.085-1.059 1.309-.195.224-.389.253-.723.085-.333-.168-1.408-.517-2.683-1.653-.992-.885-1.661-1.979-1.856-2.312-.195-.336-.021-.517.147-.685.152-.149.333-.389.501-.584.168-.195.224-.336.336-.56.112-.224.056-.419-.027-.584-.083-.168-.752-1.811-1.032-2.48-.272-.651-.549-.563-.752-.573-.195-.011-.419-.011-.643-.011-.224 0-.587.083-.893.419-.307.336-1.173 1.147-1.173 2.795s1.203 3.24 1.371 3.464c.168.224 2.368 3.616 5.736 5.069.803.347 1.429.555 1.917.709.805.256 1.539.219 2.117.133.645-.096 1.973-.805 2.253-1.584.28-.779.28-1.445.195-1.584-.083-.141-.307-.224-.64-.392z" />
    </svg>
  );
}

const SOCIALS = [
  { href: "https://www.youtube.com/@vedastructure", label: "YouTube", d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
  { href: "https://www.instagram.com/vedastructure.official/", label: "Instagram", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
  { href: "https://www.linkedin.com/in/veda-structure-ba7517355/", label: "LinkedIn", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { href: "https://www.facebook.com/vedastructure/", label: "Facebook", d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
];

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Puja & Seva",
    links: [
      { href: "/all-pujas", label: "All Vedic Pujas" },
      { href: "/pujas/rudrabhishek-kashi", label: "Maha Rudrabhishek (Kashi)" },
      { href: "/pujas/ram-lalla-archana", label: "Ram Lalla Archana (Ayodhya)" },
      { href: "/pujas/category", label: "Puja Categories" },
      { href: "/chadhava", label: "Temple Chadhava" },
    ],
  },
  {
    title: "Prasad & Tirthas",
    links: [
      { href: "/prasad?destination=kashi", label: "Kashi Vishwanath Prasad" },
      { href: "/prasad?destination=ayodhya", label: "Ayodhya Ram Lalla Prasad" },
      { href: "/prasad?destination=vrindavan", label: "Banke Bihari Mathura Peda" },
      { href: "/prasad?destination=haridwar", label: "Haridwar Gangajal & Prasad" },
      { href: "/tirthas", label: "Explore Holy Tirthas" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/track-order", label: "Track Your Order" },
      { href: "/account", label: "Devotee Account" },
      { href: "/sanctity", label: "5-Stage Sanctity Process" },
      { href: "/faq", label: "FAQs" },
      { href: "/support", label: "Help & Support Desk" },
    ],
  },
];

export default function VedicFooter() {
  const whatsappLink =
    `${SITE_CONFIG.contact.whatsappUrl}?text=Jai%20Shri%20Krishna%2C%20I%20would%20like%20assistance%20with%20VedaTirth%20services`;

  return (
    <footer className="relative bg-[#5A0A0F] text-[#F1DDBB] text-sm leading-relaxed overflow-hidden">
      <div className="h-1.5 bg-gradient-to-r from-[#7E0F15] via-[#D9A441] to-[#7E0F15]" aria-hidden="true" />
      <img
        src="/footer_temple_silhouette.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-4 sm:-right-8 -bottom-4 sm:-bottom-6 h-64 sm:h-80 w-auto object-contain object-bottom opacity-65 brightness-110 mix-blend-screen"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-x-6 gap-y-8 pb-8 border-b border-white/15">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <Link href="/" className="inline-flex items-center focus-visible:outline-none group">
              <img
                src="/veda-structure-logo-footer.webp"
                alt="Veda Structure Logo"
                width={500}
                height={138}
                className="h-12 w-auto object-contain transition-transform group-hover:scale-[1.03]"
              />
            </Link>
            <p className="text-[#F1DDBB]/85 max-w-[340px]">
              Facilitating consecrated temple Prasad and online Vedic Pujas from Kashi, Ayodhya, Vrindavan, and Haridwar.
            </p>
            <div className="space-y-2">
              <a href={`tel:+${SITE_CONFIG.contact.phoneRaw}`} className="flex items-center gap-2.5 text-white hover:text-[#F3D58A] transition-colors">
                <PhoneCall className="w-4 h-4 text-[#D9A441] shrink-0" aria-hidden="true" />
                <span className="font-medium">{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white hover:text-[#F3D58A] transition-colors">
                <WhatsAppIcon className="w-4 h-4 text-[#D9A441] shrink-0" />
                <span className="font-medium">WhatsApp Assistance</span>
              </a>
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="flex items-center gap-2.5 hover:text-[#F3D58A] transition-colors break-all">
                <Mail className="w-4 h-4 text-[#D9A441] shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Kashi (Varanasi), Uttar Pradesh, India</span>
              </p>
            </div>
            <div className="flex items-center gap-2 pt-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Veda Structure ${s.label}`}
                  className="w-10 h-10 rounded-full border border-white/20 bg-white/10 hover:bg-[#D9A441] hover:text-[#5A0A0F] hover:border-[#D9A441] flex items-center justify-center text-[#F3D58A] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col, k) => (
            <div key={col.title} className={k === 2 ? "col-span-2 sm:col-span-1" : ""}>
              <h2 className="font-veda-serif text-lg font-bold text-[#F3D58A] mb-3 flex items-center gap-2">
                {col.title}
              </h2>
              <ul className={k === 2 ? "grid grid-cols-2 sm:grid-cols-1 gap-x-4" : ""}>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex items-center min-h-[36px] text-[#F1DDBB] hover:text-white hover:translate-x-0.5 transition">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 flex flex-col-reverse md:flex-row items-center justify-between gap-4 text-xs text-[#F1DDBB]/75">
          <p>© 2026 Veda Structure. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <Link href="/privacy-policy" className="min-h-[36px] inline-flex items-center hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="min-h-[36px] inline-flex items-center hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link href="/refund-policy" className="min-h-[36px] inline-flex items-center hover:text-white transition-colors">Refund &amp; Cancellation</Link>
            <Link href="/about" className="min-h-[36px] inline-flex items-center hover:text-white transition-colors">About</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
