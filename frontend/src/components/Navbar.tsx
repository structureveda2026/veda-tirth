"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  Clock,
  PhoneCall,
  Menu,
  X,
  ShieldCheck,
  ChevronDown,
  ArrowRight,
  Flame,
  Star,
  CheckCircle2,
  User,
} from "lucide-react";
import AccountHeaderPill from "@/components/AccountHeaderPill";
import {
  TrishulIcon,
  BowArrowIcon,
  PeacockFeatherIcon,
  KalashIcon,
  DiyaIcon,
} from "@/components/icons/VedicIcons";

export default function Navbar() {
  const { totalItems, setIsCartOpen, setIsTrackOrderOpen, openPujaBooking } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Mobile Accordion state
  const [mobilePrasadOpen, setMobilePrasadOpen] = useState(true);
  const [mobilePujaOpen, setMobilePujaOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
  };

  // Close dropdown on outside click
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDesktopDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Lock body scroll and listen for Escape key when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        closeMobileMenu();
      }
    };

    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full shadow-md bg-[#FFFDF9]">
      {/* 1. Auspicious Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#5E1212] via-[#7A1B1B] to-[#5E1212] text-amber-100 text-xs py-1 sm:py-1.5 px-3 sm:px-6 border-b border-[#D4AF37]/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center overflow-hidden min-w-0 flex-1 relative">
            <div className="overflow-hidden flex-1 relative py-0.5">
              <div className="animate-marquee-continuous whitespace-nowrap font-medium text-amber-50 text-[11px] sm:text-xs inline-flex items-center gap-8">
                <span>✨ Sacred Holy Gangajal & Raksha Sutra included with every Prasad • 100% Mandir Sourced & Vacuum Packed • Express Delivery Across India</span>
                <span aria-hidden="true">✨ Sacred Holy Gangajal & Raksha Sutra included with every Prasad • 100% Mandir Sourced & Vacuum Packed • Express Delivery Across India</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 text-xs text-amber-200 flex-shrink-0">
            <span className="hidden lg:flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> FSSAI Certified
            </span>
            <span className="hidden sm:inline text-amber-400/40">|</span>
            <Link
              href="/track-order"
              className="flex hover:text-white transition items-center gap-1 underline underline-offset-2 font-medium cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> Track Order
            </Link>
            <span className="hidden md:inline text-amber-400/40">|</span>
            <a
              href="tel:18008332847"
              className="hidden md:flex hover:text-white transition items-center gap-1 font-semibold text-amber-100"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" /> 1800-VEDA-TIRTH
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar (Compact Height) */}
      <nav className="bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#D4AF37]/25 relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center group cursor-pointer">
                <img
                  src="/veda-structure-logo.avif"
                  alt="Veda Structure Logo"
                  className="h-9 sm:h-12 w-auto object-contain flex-shrink-0 group-hover:opacity-90 transition-opacity"
                />
              </Link>
            </div>

            {/* Desktop Navigation Links with Submenus */}
            <div className="hidden lg:flex items-center space-x-0.5 xl:space-x-1.5 text-xs xl:text-sm font-semibold text-[#3D2820]">
              {/* Menu 1: Tirth Prasad (Mega Dropdown) */}
              <div
                className="relative"
                onMouseEnter={() => setDesktopDropdown("prasad")}
                onMouseLeave={() => setDesktopDropdown(null)}
              >
                <button
                  onClick={() => setDesktopDropdown(desktopDropdown === "prasad" ? null : "prasad")}
                  className={`inline-flex items-center gap-1 px-2 xl:px-3 py-1.5 xl:py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    desktopDropdown === "prasad"
                      ? "text-[#E65100] bg-amber-50"
                      : "hover:text-[#E65100] hover:bg-amber-50/60"
                  }`}
                >
                  <span>Tirth Prasad</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      desktopDropdown === "prasad" ? "rotate-180 text-[#E65100]" : "text-stone-400"
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {desktopDropdown === "prasad" && (
                  <div className="absolute top-full left-0 w-[420px] bg-[#FFFDF9] rounded-2xl shadow-2xl border-2 border-[#D4AF37]/50 p-4 space-y-2.5 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                    <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider px-2 pb-1 border-b border-amber-100 flex items-center justify-between">
                      <span>Select Sacred Tirth Dham</span>
                      <span className="text-[#E65100] font-semibold">100% Mandir Consecrated</span>
                    </div>

                    <a
                      href="/tirthas/kashi"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/80 transition border border-transparent hover:border-amber-200"
                    >
                      <img
                        src="/hero_kashi_temple.jpg"
                        alt="Shri Kashi Vishwanath Dham"
                        className="w-10 h-10 rounded-xl object-cover border border-[#D4AF37]/70 flex-shrink-0 group-hover:scale-105 transition"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-serif font-bold text-sm text-[#261612] group-hover:text-[#E65100] transition">
                            Shri Kashi Vishwanath Dham
                          </p>
                          <span className="text-[10px] bg-amber-100 text-[#7A1B1B] font-semibold px-1.5 py-0.5 rounded">
                            Kashi
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 truncate">
                          Pure Banarasi Lal Peda, Bhasma & Holy Gangajal
                        </p>
                      </div>
                    </a>

                    <a
                      href="/tirthas/ayodhya"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/80 transition border border-transparent hover:border-amber-200"
                    >
                      <img
                        src="/hero_ayodhya_ram_mandir_altar.jpg"
                        alt="Shri Ayodhya Dham"
                        className="w-10 h-10 rounded-xl object-cover border border-[#D4AF37]/70 flex-shrink-0 group-hover:scale-105 transition"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-serif font-bold text-sm text-[#261612] group-hover:text-[#E65100] transition">
                            Shri Ayodhya Dham (Ram Lalla)
                          </p>
                          <span className="text-[10px] bg-orange-100 text-[#E65100] font-semibold px-1.5 py-0.5 rounded">
                            Ayodhya
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 truncate">
                          Ram Mandir Besan Laddoo, Charan Paduka & Sarayu Jal
                        </p>
                      </div>
                    </a>

                    <a
                      href="/tirthas/vrindavan"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/80 transition border border-transparent hover:border-amber-200"
                    >
                      <img
                        src="/hero_vrindavan_banke_bihari_altar.jpg"
                        alt="Shri Vrindavan Dham"
                        className="w-10 h-10 rounded-xl object-cover border border-[#D4AF37]/70 flex-shrink-0 group-hover:scale-105 transition"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-serif font-bold text-sm text-[#261612] group-hover:text-[#E65100] transition">
                            Shri Vrindavan Dham (Banke Bihari)
                          </p>
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.5 rounded">
                            Vrindavan
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 truncate">
                          Mathura Peda, Brajraj Sandalwood & Chhappan Bhog
                        </p>
                      </div>
                    </a>

                    <a
                      href="/tirthas/haridwar"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/80 transition border border-transparent hover:border-amber-200"
                    >
                      <img
                        src="/hero_haridwar_ganga_aarti_altar.jpg"
                        alt="Shri Haridwar & Rishikesh Dham"
                        className="w-10 h-10 rounded-xl object-cover border border-[#D4AF37]/70 flex-shrink-0 group-hover:scale-105 transition"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-serif font-bold text-sm text-[#261612] group-hover:text-[#E65100] transition">
                            Shri Haridwar & Rishikesh Dham
                          </p>
                          <span className="text-[10px] bg-teal-100 text-teal-800 font-semibold px-1.5 py-0.5 rounded">
                            Haridwar
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 truncate">
                          Har Ki Pauri Brahma Kund Gangajal & Chandi Devi Prasad
                        </p>
                      </div>
                    </a>

                    <div className="pt-2 border-t border-amber-100">
                      <Link
                        href="/prasad"
                        onClick={() => setDesktopDropdown(null)}
                        className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 text-xs font-bold text-[#E65100] hover:bg-amber-100 transition border border-[#D4AF37]/30"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>View All 12+ Consecrated Prasad Offerings</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Menu 2: Online Puja */}
              <div
                className="relative"
                onMouseEnter={() => setDesktopDropdown("puja")}
                onMouseLeave={() => setDesktopDropdown(null)}
              >
                <button
                  onClick={() => setDesktopDropdown(desktopDropdown === "puja" ? null : "puja")}
                  className={`inline-flex items-center gap-1 px-2 xl:px-3 py-1.5 xl:py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    desktopDropdown === "puja"
                      ? "text-[#E65100] bg-amber-50"
                      : "hover:text-[#E65100] hover:bg-amber-50/60"
                  }`}
                >
                  <span>Online Puja Seva</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      desktopDropdown === "puja" ? "rotate-180 text-[#E65100]" : "text-stone-400"
                    }`}
                  />
                </button>

                {desktopDropdown === "puja" && (
                  <div className="absolute top-full left-0 w-[400px] bg-[#FFFDF9] rounded-2xl shadow-2xl border-2 border-[#D4AF37]/50 p-4 space-y-2.5 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                    <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider px-2 pb-1 border-b border-amber-100 flex items-center justify-between">
                      <span>Vedic Puja & Sankalp</span>
                      <span className="text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> WhatsApp Video Proof
                      </span>
                    </div>

                    <Link
                      href="/pujas/rudrabhishek-kashi"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/80 cursor-pointer transition border border-transparent hover:border-amber-200"
                    >
                      <img
                        src="/hero_kashi_temple.jpg"
                        alt="Maha Rudrabhishek Kashi"
                        className="w-10 h-10 rounded-xl object-cover border border-[#D4AF37]/70 flex-shrink-0 group-hover:scale-105 transition"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif font-bold text-sm text-[#261612] group-hover:text-[#E65100] transition">
                          Maha Rudrabhishek (Kashi)
                        </p>
                        <p className="text-xs text-stone-500">
                          11 Anuvakas Sri Rudram chanted with your family Gotra
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/pujas/ram-lalla-archana"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/80 cursor-pointer transition border border-transparent hover:border-amber-200"
                    >
                      <img
                        src="/hero_ayodhya_ram_mandir_altar.jpg"
                        alt="Ram Lalla Sahasranama Ayodhya"
                        className="w-10 h-10 rounded-xl object-cover border border-[#D4AF37]/70 flex-shrink-0 group-hover:scale-105 transition"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif font-bold text-sm text-[#261612] group-hover:text-[#E65100] transition">
                          Ram Lalla Sahasranama (Ayodhya)
                        </p>
                        <p className="text-xs text-stone-500">
                          1008 Holy Names chanted with Tulsi & Lotus flowers
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/pujas/banke-bihari-chhappan-bhog-seva"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/80 cursor-pointer transition border border-transparent hover:border-amber-200"
                    >
                      <img
                        src="/hero_vrindavan_banke_bihari_altar.jpg"
                        alt="Banke Bihari Shringar Vrindavan"
                        className="w-10 h-10 rounded-xl object-cover border border-[#D4AF37]/70 flex-shrink-0 group-hover:scale-105 transition"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif font-bold text-sm text-[#261612] group-hover:text-[#E65100] transition">
                          Banke Bihari Shringar (Vrindavan)
                        </p>
                        <p className="text-xs text-stone-500">
                          Rajbhog Darshan offering with video proof
                        </p>
                      </div>
                    </Link>

                    <div className="pt-2 border-t border-amber-100">
                      <Link
                        href="/all-pujas"
                        onClick={() => setDesktopDropdown(null)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#7A1B1B] via-[#8B1A1A] to-[#961F1F] text-amber-100 text-xs font-bold hover:brightness-110 transition shadow-xs cursor-pointer border border-[#D4AF37]/50"
                      >
                        <Flame className="w-4 h-4 text-[#D4AF37]" />
                        <span>Explore All 21 Sacred Pujas (सभी पूजा सेवाएं देखें) →</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Menu 3: Sacred Tirth Dhaams */}
              <Link
                href="/tirthas"
                className="px-2 xl:px-3 py-1.5 xl:py-2 rounded-lg hover:text-[#E65100] hover:bg-amber-50/60 transition cursor-pointer whitespace-nowrap"
              >
                Holy Tirthas
              </Link>

              {/* Menu 4: Sanctity & Quality Assurance */}
              <Link
                href="/sanctity"
                className="px-2 xl:px-3 py-1.5 xl:py-2 rounded-lg hover:text-[#E65100] hover:bg-amber-50/60 transition cursor-pointer whitespace-nowrap"
              >
                Sanctity Guarantee
              </Link>

              {/* Menu 5: Devotee Support */}
              <Link
                href="/support"
                className="px-2 xl:px-3 py-1.5 xl:py-2 rounded-lg hover:text-[#E65100] hover:bg-amber-50/60 transition cursor-pointer whitespace-nowrap"
              >
                Support & Helpdesk
              </Link>
            </div>

            {/* Right Action Buttons - Compact & Single Row */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 flex-nowrap">
              {/* Devotee Profile Pill */}
              <div className="inline-flex items-center">
                <AccountHeaderPill compact />
              </div>

              {/* Cart / Thali Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center gap-1.5 bg-[#E65100] hover:bg-[#BF360C] text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold text-xs shadow-md shadow-orange-900/15 hover:shadow-orange-900/25 transition-all transform active:scale-95 ring-1 ring-[#D4AF37]/50 cursor-pointer whitespace-nowrap min-h-[42px] sm:min-h-[44px]"
                aria-label="View sacred cart thali"
              >
                <ShoppingBag className="w-4 h-4 text-amber-200" />
                <span className="hidden xs:inline">Prasad Cart</span>
                {totalItems > 0 && (
                  <span className="bg-[#D4AF37] text-[#480D0D] font-extrabold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl text-stone-800 hover:text-stone-900 bg-amber-50/80 hover:bg-amber-100 border border-[#D4AF37]/40 transition focus:outline-none focus:ring-2 focus:ring-[#E65100] cursor-pointer min-h-[42px] min-w-[42px] sm:min-h-[44px] sm:min-w-[44px]"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-[#7A1B1B]" /> : <Menu className="w-5 h-5 text-[#7A1B1B]" />}
              </button>
            </div>
          </div>
        </div>

        {/* 3. Mobile Slide-Over Navigation Drawer (Portaled to document.body to avoid stacking context issues) */}
        {mounted &&
          mobileMenuOpen &&
          typeof document !== "undefined" &&
          createPortal(
            <div className="lg:hidden fixed inset-0 z-[9999] flex">
              {/* Backdrop */}
              <div
                className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
                onClick={closeMobileMenu}
              />

              {/* Slide-in Sheet */}
              <div className="relative ml-auto w-full max-w-full sm:max-w-md bg-[#FFFDF9] h-full shadow-2xl flex flex-col z-10 border-l-2 border-[#D4AF37] overflow-y-auto">
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#7A1B1B] text-white border-b-2 border-[#D4AF37]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E65100] to-[#D4AF37] flex items-center justify-center font-bold text-white shadow">
                    <KalashIcon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h2 className="font-serif text-lg font-bold text-amber-100 leading-tight">
                      Veda<span className="text-amber-400">Tirth</span> Seva
                    </h2>
                    <p className="text-[10px] text-amber-200/80">
                      Sacred Temple Prasad & Vedic Puja
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeMobileMenu}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>


              {/* Navigation Items (Scrollable) */}
              <div className="flex-1 p-4 space-y-3 divide-y divide-amber-100">
                {/* Accordion 1: Tirth Dhams & Prasad */}
                <div className="pt-1">
                  <button
                    onClick={() => setMobilePrasadOpen(!mobilePrasadOpen)}
                    className="w-full flex items-center justify-between py-3 min-h-[44px] text-left text-sm font-bold text-stone-800 hover:text-[#E65100] cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <DiyaIcon className="w-4 h-4 text-[#E65100]" />
                      Tirth Dhams & Prasad
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-stone-400 transition-transform ${
                        mobilePrasadOpen ? "rotate-180 text-[#E65100]" : ""
                      }`}
                    />
                  </button>

                  {mobilePrasadOpen && (
                    <div className="mt-1.5 pl-3 space-y-1.5 border-l-2 border-amber-200">
                      <Link
                        href="/tirthas/kashi"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-lg text-xs font-semibold text-stone-700 hover:bg-amber-100/60"
                      >
                        <img
                          src="/hero_kashi_temple.jpg"
                          alt="Shri Kashi Vishwanath Dham"
                          className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/70 shrink-0"
                        />
                        <div>
                          <p className="font-serif">Shri Kashi Vishwanath Dham</p>
                          <p className="text-[10px] text-stone-500 font-normal">Banarasi Lal Peda & Ganga Jal</p>
                        </div>
                      </Link>

                      <Link
                        href="/tirthas/ayodhya"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-lg text-xs font-semibold text-stone-700 hover:bg-amber-100/60"
                      >
                        <img
                          src="/hero_ayodhya_ram_mandir_altar.jpg"
                          alt="Shri Ayodhya Dham"
                          className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/70 shrink-0"
                        />
                        <div>
                          <p className="font-serif">Shri Ayodhya Dham (Ram Lalla)</p>
                          <p className="text-[10px] text-stone-500 font-normal">Besan Laddoo & Charan Paduka</p>
                        </div>
                      </Link>

                      <Link
                        href="/tirthas/vrindavan"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-lg text-xs font-semibold text-stone-700 hover:bg-amber-100/60"
                      >
                        <img
                          src="/hero_vrindavan_banke_bihari_altar.jpg"
                          alt="Shri Vrindavan Dham"
                          className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/70 shrink-0"
                        />
                        <div>
                          <p className="font-serif">Shri Vrindavan Dham (Banke Bihari)</p>
                          <p className="text-[10px] text-stone-500 font-normal">Mathura Peda & Brajraj Chandan</p>
                        </div>
                      </Link>

                      <Link
                        href="/tirthas/haridwar"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-lg text-xs font-semibold text-stone-700 hover:bg-amber-100/60"
                      >
                        <img
                          src="/hero_haridwar_ganga_aarti_altar.jpg"
                          alt="Shri Haridwar Dham"
                          className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/70 shrink-0"
                        />
                        <div>
                          <p className="font-serif">Shri Haridwar & Rishikesh Dham</p>
                          <p className="text-[10px] text-stone-500 font-normal">Brahma Kund Gangajal & Chandi Devi Prasad</p>
                        </div>
                      </Link>

                      <Link
                        href="/prasad"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-lg text-xs font-bold text-[#E65100] bg-orange-50/60"
                      >
                        <ShoppingBag className="w-4 h-4 text-[#E65100]" />
                        <span>View All Consecrated Prasad Offerings →</span>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Accordion 2: Online Puja */}
                <div className="pt-3">
                  <button
                    onClick={() => setMobilePujaOpen(!mobilePujaOpen)}
                    className="w-full flex items-center justify-between py-3 min-h-[44px] text-left text-sm font-bold text-stone-800 hover:text-[#E65100] cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Flame className="w-4 h-4 text-[#E65100]" />
                      Online Puja Seva
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-stone-400 transition-transform ${
                        mobilePujaOpen ? "rotate-180 text-[#E65100]" : ""
                      }`}
                    />
                  </button>

                  {mobilePujaOpen && (
                    <div className="mt-1.5 pl-3 space-y-1.5 border-l-2 border-amber-200">
                      <Link
                        href="/pujas/rudrabhishek-kashi"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-lg text-xs font-semibold text-stone-700 hover:bg-amber-100/60 cursor-pointer"
                      >
                        <img
                          src="/hero_kashi_temple.jpg"
                          alt="Maha Rudrabhishek Kashi"
                          className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/70 shrink-0"
                        />
                        <div>
                          <p className="font-serif">Maha Rudrabhishek (Kashi)</p>
                          <p className="text-[10px] text-emerald-700 font-medium">₹2100 • Video Sankalp</p>
                        </div>
                      </Link>

                      <Link
                        href="/pujas/ram-lalla-archana"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-lg text-xs font-semibold text-stone-700 hover:bg-amber-100/60 cursor-pointer"
                      >
                        <img
                          src="/hero_ayodhya_ram_mandir_altar.jpg"
                          alt="Ram Lalla Sahasranama Ayodhya"
                          className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/70 shrink-0"
                        />
                        <div>
                          <p className="font-serif">Ram Lalla Sahasranama (Ayodhya)</p>
                          <p className="text-[10px] text-emerald-700 font-medium">₹1501 • Video Darshan</p>
                        </div>
                      </Link>

                      <Link
                        href="/pujas/banke-bihari-chhappan-bhog-seva"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-lg text-xs font-semibold text-stone-700 hover:bg-amber-100/60 cursor-pointer"
                      >
                        <img
                          src="/hero_vrindavan_banke_bihari_altar.jpg"
                          alt="Banke Bihari Shringar Vrindavan"
                          className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/70 shrink-0"
                        />
                        <div>
                          <p className="font-serif">Banke Bihari Shringar (Vrindavan)</p>
                          <p className="text-[10px] text-emerald-700 font-medium">₹3100 • Daily Rajbhog Darshan</p>
                        </div>
                      </Link>

                      <Link
                        href="/all-pujas"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-lg text-xs font-bold text-[#7A1B1B] bg-red-50/60 cursor-pointer"
                      >
                        <Flame className="w-4 h-4 text-[#E65100]" />
                        <span>View All Puja Services →</span>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Direct Link: Holy Tirthas */}
                <div className="pt-3">
                  <Link
                    href="/tirthas"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 py-3 min-h-[44px] text-sm font-bold text-stone-800 hover:text-[#E65100] cursor-pointer"
                  >
                    <KalashIcon className="w-4 h-4 text-[#E65100]" />
                    <span>Sacred Tirth Dhaams</span>
                  </Link>
                </div>

                {/* Direct Link: Pavitra Guarantee */}
                <div className="pt-3">
                  <Link
                    href="/sanctity"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 py-3 min-h-[44px] text-sm font-bold text-stone-800 hover:text-[#E65100] cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>Sanctity & Purity Guarantee</span>
                  </Link>
                </div>

                {/* Direct Link: Support & Helpdesk */}
                <div className="pt-3">
                  <Link
                    href="/support"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 py-3 min-h-[44px] text-sm font-bold text-stone-800 hover:text-[#E65100] cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
                    <span>Devotee Support & Seva</span>
                  </Link>
                </div>

                {/* Direct Link: Devotee Reviews */}
                <div className="pt-3">
                  <Link
                    href="/reviews"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 py-3 min-h-[44px] text-sm font-bold text-stone-800 hover:text-[#E65100] cursor-pointer"
                  >
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <span>Devotee Reviews</span>
                  </Link>
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className="p-4 bg-amber-50/70 border-t border-amber-200/80 space-y-2.5">
                <Link
                  href="/account"
                  onClick={closeMobileMenu}
                  className="w-full py-3 px-4 min-h-[46px] rounded-xl bg-amber-100/80 border border-[#D4AF37] text-xs font-bold text-[#7A1B1B] shadow-xs hover:bg-amber-100 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <User className="w-4 h-4 text-[#7A1B1B]" />
                  <span>Devotee Profile (यजमान)</span>
                </Link>

                <Link
                  href="/track-order"
                  onClick={closeMobileMenu}
                  className="w-full py-3 px-4 min-h-[46px] rounded-xl bg-white border border-[#D4AF37] text-xs font-bold text-[#7A1B1B] shadow-xs hover:bg-amber-50 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Clock className="w-4 h-4 text-[#E65100]" />
                  <span>Track Order Status</span>
                </Link>

                <Link
                  href="/all-pujas"
                  onClick={closeMobileMenu}
                  className="w-full py-3 px-4 min-h-[46px] rounded-xl bg-gradient-to-r from-[#E65100] to-[#FF6F00] text-white text-xs font-bold shadow-md hover:brightness-105 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Flame className="w-4 h-4 text-amber-200" />
                  <span>Explore All 21 Sacred Pujas (सभी पूजा देखें)</span>
                </Link>

                <div className="pt-2 flex items-center justify-between text-xs text-stone-600 border-t border-amber-200/50">
                  <span className="flex items-center gap-1 font-semibold text-[#7A1B1B]">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> FSSAI Certified
                  </span>
                  <a
                    href="tel:18008332847"
                    className="flex items-center gap-1 font-bold text-[#E65100] hover:underline"
                  >
                    <PhoneCall className="w-3.5 h-3.5" /> 1800-VEDA-TIRTH
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
      </nav>
    </header>
  );
}
