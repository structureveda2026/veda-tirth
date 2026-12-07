"use client";

import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  PhoneCall,
  Mail,
  MapPin,
  Flame,
  Droplets,
  Clock,
  User,
  ArrowRight,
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
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.672L2.667 29.333l6.832-1.792A13.28 13.28 0 0 0 16.002 29.333C23.36 29.333 29.333 23.36 29.333 16c0-7.36-5.973-13.333-13.331-13.333zm0 24.448a11.07 11.07 0 0 1-5.643-1.544l-.405-.24-4.053 1.064 1.083-3.952-.264-.421A11.065 11.065 0 0 1 4.907 16c0-6.117 4.976-11.093 11.095-11.093S27.093 9.883 27.093 16s-4.976 11.115-11.091 11.115zm6.085-8.304c-.333-.168-1.973-.973-2.277-1.085-.304-.112-.528-.168-.752.168-.224.336-.864 1.085-1.059 1.309-.195.224-.389.253-.723.085-.333-.168-1.408-.517-2.683-1.653-.992-.885-1.661-1.979-1.856-2.312-.195-.336-.021-.517.147-.685.152-.149.333-.389.501-.584.168-.195.224-.336.336-.56.112-.224.056-.419-.027-.584-.083-.168-.752-1.811-1.032-2.48-.272-.651-.549-.563-.752-.573-.195-.011-.419-.011-.643-.011-.224 0-.587.083-.893.419-.307.336-1.173 1.147-1.173 2.795s1.203 3.24 1.371 3.464c.168.224 2.368 3.616 5.736 5.069.803.347 1.429.555 1.917.709.805.256 1.539.219 2.117.133.645-.096 1.973-.805 2.253-1.584.28-.779.28-1.445.195-1.584-.083-.141-.307-.224-.64-.392z" />
    </svg>
  );
}

export default function VedicFooter() {
  const whatsappLink =
    `${SITE_CONFIG.contact.whatsappUrl}?text=Jai%20Shri%20Krishna%2C%20I%20would%20like%20assistance%20with%20VedaTirth%20services`;

  return (
    <footer className="bg-[#FAF5EB] text-[#555555] pt-10 pb-12 md:pb-8 border-t border-[#E5E5E5] text-[14px] leading-relaxed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-[#E5E5E5]">
          {/* Column 1: Brand & Social */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/veda-structure-logo.avif"
                alt="Veda Structure Logo"
                className="h-12 w-auto object-contain mix-blend-multiply"
              />
            </Link>

            <p className="text-[#555555] text-[14px] leading-relaxed">
              Facilitating consecrated temple Prasad and online Vedic Pujas from Kashi, Ayodhya, Vrindavan, and Haridwar.
            </p>

            <div className="flex items-start gap-2 text-[13px] text-[#555555]">
              <MapPin className="w-4 h-4 text-[#555555] shrink-0 mt-0.5" />
              <span>Kashi (Varanasi), Uttar Pradesh, India</span>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.youtube.com/@vedastructure"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veda Structure YouTube"
                className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#D9A441] flex items-center justify-center text-[#111111] hover:text-[#C62828] transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/vedastructure.official/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veda Structure Instagram"
                className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#D9A441] flex items-center justify-center text-[#111111] hover:text-[#C62828] transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/veda-structure-ba7517355/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veda Structure LinkedIn"
                className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#D9A441] flex items-center justify-center text-[#111111] hover:text-[#C62828] transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/vedastructure/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veda Structure Facebook"
                className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#D9A441] flex items-center justify-center text-[#111111] hover:text-[#C62828] transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Sacred Prasad & Tirths */}
          <div className="space-y-3">
            <h4 className="font-sans text-[15px] font-semibold text-[#111111] border-b border-[#E5E5E5] pb-2 flex items-center gap-2">
              <DiyaIcon className="w-4 h-4 text-[#111111]" />
              <span>Sacred Prasad & Tirths</span>
            </h4>
            <ul className="space-y-2.5 text-[#111111]">
              <li>
                <Link href="/prasad?destination=kashi" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <TrishulIcon className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Kashi Vishwanath Prasad</span>
                </Link>
              </li>
              <li>
                <Link href="/prasad?destination=ayodhya" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <BowArrowIcon className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Ayodhya Ram Lalla Prasad</span>
                </Link>
              </li>
              <li>
                <Link href="/prasad?destination=vrindavan" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <PeacockFeatherIcon className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Banke Bihari Mathura Peda</span>
                </Link>
              </li>
              <li>
                <Link href="/prasad?destination=haridwar" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Haridwar Gangajal & Prasad</span>
                </Link>
              </li>
              <li>
                <Link href="/tirthas" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Explore Holy Tirthas</span>
                </Link>
              </li>
              <li className="pt-1">
                <Link href="/prasad" className="text-[#111111] hover:text-[#C62828] underline decoration-[#FFD21F] decoration-2 underline-offset-4 font-semibold inline-flex items-center gap-1">
                  <span>All Prasad Offerings</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Online Pujas & Account */}
          <div className="space-y-3">
            <h4 className="font-sans text-[15px] font-semibold text-[#111111] border-b border-[#E5E5E5] pb-2 flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#111111]" />
              <span>Online Pujas & Seva</span>
            </h4>
            <ul className="space-y-2.5 text-[#111111]">
              <li>
                <Link href="/all-pujas" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>All Vedic Pujas</span>
                </Link>
              </li>
              <li>
                <Link href="/pujas/rudrabhishek-kashi" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <TrishulIcon className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Maha Rudrabhishek (Kashi)</span>
                </Link>
              </li>
              <li>
                <Link href="/pujas/ram-lalla-archana" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <BowArrowIcon className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Ram Lalla Archana (Ayodhya)</span>
                </Link>
              </li>
              <li>
                <Link href="/pujas/category" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <KalashIcon className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Puja Categories</span>
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Track Your Order</span>
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-[#C62828] transition inline-flex items-center gap-2">
                  <User className="w-4 h-4 text-[#555555] shrink-0" />
                  <span>Devotee Account</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Devotee Support */}
          <div className="space-y-3">
            <h4 className="font-sans text-[15px] font-semibold text-[#111111] border-b border-[#E5E5E5] pb-2 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-[#111111]" />
              <span>Devotee Support</span>
            </h4>
            <div className="space-y-2.5 text-[#111111]">
              <a
                href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
                className="flex items-center gap-2.5 hover:text-[#C62828] transition"
              >
                <PhoneCall className="w-4 h-4 text-[#555555] shrink-0" />
                <span className="font-medium">{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#166534] hover:underline transition"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#166534] shrink-0" />
                <span className="font-medium">WhatsApp Assistance</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-center gap-2.5 hover:text-[#C62828] transition"
              >
                <Mail className="w-4 h-4 text-[#555555] shrink-0" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>

              <div className="pt-2 space-y-2">
                <Link
                  href="/sanctity"
                  className="block text-[#111111] hover:text-[#C62828] font-semibold transition"
                >
                  5-Stage Sanctity Process →
                </Link>
                <Link
                  href="/support"
                  className="block text-[#555555] hover:text-[#C62828] transition"
                >
                  Help & Support Desk →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Policies */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#555555]">
          <div className="flex items-center gap-2">
            <KalashIcon className="w-4 h-4 text-[#555555] shrink-0" />
            <p>© 2026 Veda Structure. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[#111111]">
            <Link href="/privacy-policy" className="hover:text-[#C62828] transition">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#C62828] transition">
              Terms & Conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-[#C62828] transition">
              Refund & Cancellation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
