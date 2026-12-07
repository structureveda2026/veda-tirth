"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Sparkles,
} from "lucide-react";
import AccountHeaderPill from "@/components/AccountHeaderPill";
import {
  KalashIcon,
  DiyaIcon,
} from "@/components/icons/VedicIcons";

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [mobilePrasadOpen, setMobilePrasadOpen] = useState(true);
  const [mobilePujaOpen, setMobilePujaOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
  };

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

  const isActive = (prefix: string) =>
    pathname === prefix || (prefix !== "/" && pathname?.startsWith(prefix));

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full bg-[#FFFFFF] border-b border-[#E5E5E5]">
      {/* 1. Thin Static Light Utility Bar */}
      <div className="bg-[#FAF5EB] text-[#111111] text-[13px] py-1.5 px-3 sm:px-6 border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0 truncate font-medium text-[#555555]">
            <Sparkles className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
            <span className="truncate">
              Sacred Holy Gangajal & Raksha Sutra included with every Prasad • 100% Mandir Sourced
            </span>
          </div>

          <div className="flex items-center gap-3 text-[13px] text-[#111111] flex-shrink-0">
            <span className="hidden lg:flex items-center gap-1.5 font-medium text-[#555555]">
              <ShieldCheck className="w-4 h-4 text-[#111111]" /> FSSAI Certified
            </span>
            <span className="hidden lg:inline text-[#E5E5E5]">|</span>
            <Link
              href="/track-order"
              className="flex hover:text-[#E65100] transition items-center gap-1.5 font-medium cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[#111111]" /> Track Order
            </Link>
            <span className="hidden md:inline text-[#E5E5E5]">|</span>
            <a
              href="tel:18008332847"
              className="hidden md:flex hover:text-[#E65100] transition items-center gap-1.5 font-semibold text-[#111111]"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#111111]" /> 1800-VEDA-TIRTH
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <nav className="bg-[#FFFFFF] relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center group cursor-pointer">
                <img
                  src="/veda-structure-logo.avif"
                  alt="Veda Structure Logo"
                  className="h-9 sm:h-11 w-auto object-contain flex-shrink-0 group-hover:opacity-90 transition-opacity"
                />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-[13px] xl:text-[14px] font-semibold uppercase tracking-wide text-[#111111]">
              {/* Menu 1: Tirth Prasad */}
              <div
                className="relative"
                onMouseEnter={() => setDesktopDropdown("prasad")}
                onMouseLeave={() => setDesktopDropdown(null)}
              >
                <button
                  onClick={() => setDesktopDropdown(desktopDropdown === "prasad" ? null : "prasad")}
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-[8px] transition-colors cursor-pointer whitespace-nowrap uppercase ${
                    desktopDropdown === "prasad" || isActive("/prasad")
                      ? "bg-[#FFD21F] text-[#111111]"
                      : "text-[#111111] hover:bg-[#FAF5EB]"
                  }`}
                >
                  <span>Tirth Prasad</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      desktopDropdown === "prasad" ? "rotate-180 text-[#111111]" : "text-[#555555]"
                    }`}
                  />
                </button>

                {desktopDropdown === "prasad" && (
                  <div className="absolute top-full left-0 w-[420px] bg-[#FFFFFF] rounded-[14px] shadow-[0_12px_32px_rgba(17,17,17,0.12)] border border-[#E5E5E5] p-4 space-y-2.5 z-50 normal-case tracking-normal">
                    <div className="text-[13px] font-semibold text-[#555555] px-2 pb-2 border-b border-[#E5E5E5] flex items-center justify-between">
                      <span>Select Sacred Tirth Dham</span>
                      <span className="text-[#C62828] font-semibold">Mandir Consecrated</span>
                    </div>

                    <Link
                      href="/tirthas/kashi"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#FAF5EB] transition border border-transparent hover:border-[#D9A441]"
                    >
                      <img
                        src="/hero_kashi_temple.jpg"
                        alt="Shri Kashi Vishwanath Dham"
                        className="w-11 h-11 rounded-[8px] object-cover border border-[#E5E5E5] flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-sans font-semibold text-[14px] text-[#111111]">
                            Shri Kashi Vishwanath Dham
                          </p>
                          <span className="text-[13px] bg-[#FFD21F] text-[#111111] font-semibold px-2 py-0.5 rounded-[6px]">
                            Kashi
                          </span>
                        </div>
                        <p className="text-[13px] text-[#555555] truncate">
                          Pure Banarasi Lal Peda, Bhasma & Holy Gangajal
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/tirthas/ayodhya"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#FAF5EB] transition border border-transparent hover:border-[#D9A441]"
                    >
                      <img
                        src="/hero_ayodhya_ram_mandir_altar.jpg"
                        alt="Shri Ayodhya Dham"
                        className="w-11 h-11 rounded-[8px] object-cover border border-[#E5E5E5] flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-sans font-semibold text-[14px] text-[#111111]">
                            Shri Ayodhya Dham (Ram Lalla)
                          </p>
                          <span className="text-[13px] bg-[#FFD21F] text-[#111111] font-semibold px-2 py-0.5 rounded-[6px]">
                            Ayodhya
                          </span>
                        </div>
                        <p className="text-[13px] text-[#555555] truncate">
                          Ram Mandir Besan Laddoo, Charan Paduka & Sarayu Jal
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/tirthas/vrindavan"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#FAF5EB] transition border border-transparent hover:border-[#D9A441]"
                    >
                      <img
                        src="/hero_vrindavan_banke_bihari_altar.jpg"
                        alt="Shri Vrindavan Dham"
                        className="w-11 h-11 rounded-[8px] object-cover border border-[#E5E5E5] flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-sans font-semibold text-[14px] text-[#111111]">
                            Shri Vrindavan Dham (Banke Bihari)
                          </p>
                          <span className="text-[13px] bg-[#FFD21F] text-[#111111] font-semibold px-2 py-0.5 rounded-[6px]">
                            Vrindavan
                          </span>
                        </div>
                        <p className="text-[13px] text-[#555555] truncate">
                          Mathura Peda, Brajraj Sandalwood & Chhappan Bhog
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/tirthas/haridwar"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#FAF5EB] transition border border-transparent hover:border-[#D9A441]"
                    >
                      <img
                        src="/hero_haridwar_ganga_aarti_altar.jpg"
                        alt="Shri Haridwar & Rishikesh Dham"
                        className="w-11 h-11 rounded-[8px] object-cover border border-[#E5E5E5] flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-sans font-semibold text-[14px] text-[#111111]">
                            Shri Haridwar & Rishikesh Dham
                          </p>
                          <span className="text-[13px] bg-[#FFD21F] text-[#111111] font-semibold px-2 py-0.5 rounded-[6px]">
                            Haridwar
                          </span>
                        </div>
                        <p className="text-[13px] text-[#555555] truncate">
                          Har Ki Pauri Brahma Kund Gangajal & Chandi Devi Prasad
                        </p>
                      </div>
                    </Link>

                    <div className="pt-2 border-t border-[#E5E5E5]">
                      <Link
                        href="/prasad"
                        onClick={() => setDesktopDropdown(null)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[14px] font-semibold text-[#111111] transition"
                      >
                        <ShoppingBag className="w-4 h-4 text-[#111111]" />
                        <span>View All Consecrated Prasad</span>
                        <ArrowRight className="w-4 h-4 text-[#111111]" />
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
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-[8px] transition-colors cursor-pointer whitespace-nowrap uppercase ${
                    desktopDropdown === "puja" || isActive("/all-pujas") || isActive("/pujas")
                      ? "bg-[#FFD21F] text-[#111111]"
                      : "text-[#111111] hover:bg-[#FAF5EB]"
                  }`}
                >
                  <span>Online Puja Seva</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      desktopDropdown === "puja" ? "rotate-180 text-[#111111]" : "text-[#555555]"
                    }`}
                  />
                </button>

                {desktopDropdown === "puja" && (
                  <div className="absolute top-full left-0 w-[400px] bg-[#FFFFFF] rounded-[14px] shadow-[0_12px_32px_rgba(17,17,17,0.12)] border border-[#E5E5E5] p-4 space-y-2.5 z-50 normal-case tracking-normal">
                    <div className="text-[13px] font-semibold text-[#555555] px-2 pb-2 border-b border-[#E5E5E5] flex items-center justify-between">
                      <span>Vedic Puja & Sankalp</span>
                      <span className="text-[#166534] font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-[#166534]" /> WhatsApp Video
                      </span>
                    </div>

                    <Link
                      href="/pujas/rudrabhishek-kashi"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#FAF5EB] cursor-pointer transition border border-transparent hover:border-[#D9A441]"
                    >
                      <img
                        src="/hero_kashi_temple.jpg"
                        alt="Maha Rudrabhishek Kashi"
                        className="w-11 h-11 rounded-[8px] object-cover border border-[#E5E5E5] flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-sans font-semibold text-[14px] text-[#111111]">
                          Maha Rudrabhishek (Kashi)
                        </p>
                        <p className="text-[13px] text-[#555555]">
                          11 Anuvakas Sri Rudram chanted with your family Gotra
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/pujas/ram-lalla-archana"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#FAF5EB] cursor-pointer transition border border-transparent hover:border-[#D9A441]"
                    >
                      <img
                        src="/hero_ayodhya_ram_mandir_altar.jpg"
                        alt="Ram Lalla Sahasranama Ayodhya"
                        className="w-11 h-11 rounded-[8px] object-cover border border-[#E5E5E5] flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-sans font-semibold text-[14px] text-[#111111]">
                          Ram Lalla Sahasranama (Ayodhya)
                        </p>
                        <p className="text-[13px] text-[#555555]">
                          1008 Holy Names chanted with Tulsi & Lotus flowers
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/pujas/banke-bihari-chhappan-bhog-seva"
                      onClick={() => setDesktopDropdown(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#FAF5EB] cursor-pointer transition border border-transparent hover:border-[#D9A441]"
                    >
                      <img
                        src="/hero_vrindavan_banke_bihari_altar.jpg"
                        alt="Banke Bihari Shringar Vrindavan"
                        className="w-11 h-11 rounded-[8px] object-cover border border-[#E5E5E5] flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-sans font-semibold text-[14px] text-[#111111]">
                          Banke Bihari Shringar (Vrindavan)
                        </p>
                        <p className="text-[13px] text-[#555555]">
                          Rajbhog Darshan offering with video proof
                        </p>
                      </div>
                    </Link>

                    <div className="pt-2 border-t border-[#E5E5E5]">
                      <Link
                        href="/all-pujas"
                        onClick={() => setDesktopDropdown(null)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-[10px] bg-[#E65100] hover:bg-[#BF360C] text-white text-[14px] font-semibold transition cursor-pointer"
                      >
                        <Flame className="w-4 h-4 text-white" />
                        <span>Explore All 21 Sacred Pujas</span>
                        <ArrowRight className="w-4 h-4 text-white" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Menu 3: Holy Tirthas */}
              <Link
                href="/tirthas"
                className={`px-3 py-2 rounded-[8px] transition cursor-pointer whitespace-nowrap ${
                  isActive("/tirthas")
                    ? "bg-[#FFD21F] text-[#111111]"
                    : "text-[#111111] hover:bg-[#FAF5EB]"
                }`}
              >
                Holy Tirthas
              </Link>

              {/* Menu 4: Sanctity Guarantee */}
              <Link
                href="/sanctity"
                className={`px-3 py-2 rounded-[8px] transition cursor-pointer whitespace-nowrap ${
                  isActive("/sanctity")
                    ? "bg-[#FFD21F] text-[#111111]"
                    : "text-[#111111] hover:bg-[#FAF5EB]"
                }`}
              >
                Sanctity Guarantee
              </Link>

              {/* Menu 5: Devotee Support */}
              <Link
                href="/support"
                className={`px-3 py-2 rounded-[8px] transition cursor-pointer whitespace-nowrap ${
                  isActive("/support")
                    ? "bg-[#FFD21F] text-[#111111]"
                    : "text-[#111111] hover:bg-[#FAF5EB]"
                }`}
              >
                Support
              </Link>
            </div>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2 flex-shrink-0 flex-nowrap">
              <div className="inline-flex items-center">
                <AccountHeaderPill compact />
              </div>

              {/* Cart / Thali Button — Solid #E65100 */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center gap-2 bg-[#E65100] hover:bg-[#BF360C] text-white px-3.5 py-2 rounded-[10px] font-semibold text-[15px] sm:text-[16px] transition-colors cursor-pointer whitespace-nowrap min-h-[42px] sm:min-h-[44px]"
                aria-label="View sacred cart thali"
              >
                <ShoppingBag className="w-4 h-4 text-white" />
                <span className="hidden xs:inline">Prasad Cart</span>
                {totalItems > 0 && (
                  <span className="bg-[#FFD21F] text-[#111111] font-bold text-[13px] min-w-[22px] h-[22px] px-1 rounded-[6px] flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-[10px] text-[#111111] bg-[#FFFFFF] hover:bg-[#FAF5EB] border border-[#E5E5E5] transition focus:outline-none focus:ring-2 focus:ring-[#FFD21F] cursor-pointer min-h-[42px] min-w-[42px] sm:min-h-[44px] sm:min-w-[44px]"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-[#111111]" /> : <Menu className="w-5 h-5 text-[#111111]" />}
              </button>
            </div>
          </div>
        </div>

        {/* 3. Mobile Slide-Over Navigation Drawer */}
        {mounted &&
          mobileMenuOpen &&
          typeof document !== "undefined" &&
          createPortal(
            <div className="lg:hidden fixed inset-0 z-[9999] flex">
              <div
                className="fixed inset-0 bg-black/50 transition-opacity"
                onClick={closeMobileMenu}
              />

              <div className="relative ml-auto w-full max-w-full sm:max-w-md bg-[#FFFFFF] h-full shadow-2xl flex flex-col z-10 border-l border-[#E5E5E5] overflow-y-auto">
                {/* Drawer Header */}
                <div className="flex items-center justify-between p-4 bg-[#FFFFFF] border-b border-[#E5E5E5]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-[8px] bg-[#FFD21F] flex items-center justify-center text-[#111111]">
                      <KalashIcon className="w-5 h-5 text-[#111111]" />
                    </div>
                    <div>
                      <h2 className="font-sans text-[18px] font-bold text-[#111111] leading-tight">
                        Veda<span className="text-[#D9A441]">Tirth</span> Seva
                      </h2>
                      <p className="text-[13px] text-[#555555]">
                        Sacred Temple Prasad & Vedic Puja
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={closeMobileMenu}
                    className="w-10 h-10 rounded-[8px] bg-[#F5F5F5] hover:bg-[#E5E5E5] flex items-center justify-center text-[#111111] transition cursor-pointer"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Items */}
                <div className="flex-1 p-4 space-y-2 divide-y divide-[#E5E5E5]">
                  {/* Accordion 1: Tirth Dhams & Prasad */}
                  <div className="pt-1">
                    <button
                      onClick={() => setMobilePrasadOpen(!mobilePrasadOpen)}
                      className="w-full flex items-center justify-between py-3 min-h-[44px] text-left text-[15px] font-semibold text-[#111111] cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <DiyaIcon className="w-4 h-4 text-[#E65100]" />
                        Tirth Dhams & Prasad
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#555555] transition-transform ${
                          mobilePrasadOpen ? "rotate-180 text-[#111111]" : ""
                        }`}
                      />
                    </button>

                    {mobilePrasadOpen && (
                      <div className="mt-1 pl-3 space-y-1.5 border-l-2 border-[#FFD21F]">
                        <Link
                          href="/tirthas/kashi"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold text-[#111111] hover:bg-[#FAF5EB]"
                        >
                          <img
                            src="/hero_kashi_temple.jpg"
                            alt="Shri Kashi Vishwanath Dham"
                            className="w-9 h-9 rounded-[8px] object-cover border border-[#E5E5E5] shrink-0"
                          />
                          <div>
                            <p className="font-sans">Shri Kashi Vishwanath Dham</p>
                            <p className="text-[13px] text-[#555555] font-normal">Banarasi Lal Peda & Ganga Jal</p>
                          </div>
                        </Link>

                        <Link
                          href="/tirthas/ayodhya"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold text-[#111111] hover:bg-[#FAF5EB]"
                        >
                          <img
                            src="/hero_ayodhya_ram_mandir_altar.jpg"
                            alt="Shri Ayodhya Dham"
                            className="w-9 h-9 rounded-[8px] object-cover border border-[#E5E5E5] shrink-0"
                          />
                          <div>
                            <p className="font-sans">Shri Ayodhya Dham (Ram Lalla)</p>
                            <p className="text-[13px] text-[#555555] font-normal">Besan Laddoo & Charan Paduka</p>
                          </div>
                        </Link>

                        <Link
                          href="/tirthas/vrindavan"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold text-[#111111] hover:bg-[#FAF5EB]"
                        >
                          <img
                            src="/hero_vrindavan_banke_bihari_altar.jpg"
                            alt="Shri Vrindavan Dham"
                            className="w-9 h-9 rounded-[8px] object-cover border border-[#E5E5E5] shrink-0"
                          />
                          <div>
                            <p className="font-sans">Shri Vrindavan Dham (Banke Bihari)</p>
                            <p className="text-[13px] text-[#555555] font-normal">Mathura Peda & Brajraj Chandan</p>
                          </div>
                        </Link>

                        <Link
                          href="/tirthas/haridwar"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold text-[#111111] hover:bg-[#FAF5EB]"
                        >
                          <img
                            src="/hero_haridwar_ganga_aarti_altar.jpg"
                            alt="Shri Haridwar Dham"
                            className="w-9 h-9 rounded-[8px] object-cover border border-[#E5E5E5] shrink-0"
                          />
                          <div>
                            <p className="font-sans">Shri Haridwar & Rishikesh Dham</p>
                            <p className="text-[13px] text-[#555555] font-normal">Brahma Kund Gangajal & Chandi Devi Prasad</p>
                          </div>
                        </Link>

                        <Link
                          href="/prasad"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold text-[#111111] bg-[#FFD21F]"
                        >
                          <ShoppingBag className="w-4 h-4 text-[#111111]" />
                          <span>View All Consecrated Prasad →</span>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Accordion 2: Online Puja */}
                  <div className="pt-2">
                    <button
                      onClick={() => setMobilePujaOpen(!mobilePujaOpen)}
                      className="w-full flex items-center justify-between py-3 min-h-[44px] text-left text-[15px] font-semibold text-[#111111] cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-[#C62828]" />
                        Online Puja Seva
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#555555] transition-transform ${
                          mobilePujaOpen ? "rotate-180 text-[#111111]" : ""
                        }`}
                      />
                    </button>

                    {mobilePujaOpen && (
                      <div className="mt-1 pl-3 space-y-1.5 border-l-2 border-[#FFD21F]">
                        <Link
                          href="/pujas/rudrabhishek-kashi"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold text-[#111111] hover:bg-[#FAF5EB] cursor-pointer"
                        >
                          <img
                            src="/hero_kashi_temple.jpg"
                            alt="Maha Rudrabhishek Kashi"
                            className="w-9 h-9 rounded-[8px] object-cover border border-[#E5E5E5] shrink-0"
                          />
                          <div>
                            <p className="font-sans">Maha Rudrabhishek (Kashi)</p>
                            <p className="text-[13px] text-[#555555] font-medium">₹2,100 • Video Sankalp</p>
                          </div>
                        </Link>

                        <Link
                          href="/pujas/ram-lalla-archana"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold text-[#111111] hover:bg-[#FAF5EB] cursor-pointer"
                        >
                          <img
                            src="/hero_ayodhya_ram_mandir_altar.jpg"
                            alt="Ram Lalla Sahasranama Ayodhya"
                            className="w-9 h-9 rounded-[8px] object-cover border border-[#E5E5E5] shrink-0"
                          />
                          <div>
                            <p className="font-sans">Ram Lalla Sahasranama (Ayodhya)</p>
                            <p className="text-[13px] text-[#555555] font-medium">₹1,501 • Video Darshan</p>
                          </div>
                        </Link>

                        <Link
                          href="/pujas/banke-bihari-chhappan-bhog-seva"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold text-[#111111] hover:bg-[#FAF5EB] cursor-pointer"
                        >
                          <img
                            src="/hero_vrindavan_banke_bihari_altar.jpg"
                            alt="Banke Bihari Shringar Vrindavan"
                            className="w-9 h-9 rounded-[8px] object-cover border border-[#E5E5E5] shrink-0"
                          />
                          <div>
                            <p className="font-sans">Banke Bihari Shringar (Vrindavan)</p>
                            <p className="text-[13px] text-[#555555] font-medium">₹3,100 • Daily Rajbhog Darshan</p>
                          </div>
                        </Link>

                        <Link
                          href="/all-pujas"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold text-[#111111] bg-[#FFD21F] cursor-pointer"
                        >
                          <Flame className="w-4 h-4 text-[#C62828]" />
                          <span>View All Puja Services →</span>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Direct Links */}
                  <div className="pt-2">
                    <Link
                      href="/tirthas"
                      onClick={closeMobileMenu}
                      className="flex items-center gap-2.5 py-3 min-h-[44px] text-[15px] font-semibold text-[#111111] hover:text-[#E65100] cursor-pointer"
                    >
                      <KalashIcon className="w-4 h-4 text-[#111111]" />
                      <span>Sacred Tirth Dhaams</span>
                    </Link>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/sanctity"
                      onClick={closeMobileMenu}
                      className="flex items-center gap-2.5 py-3 min-h-[44px] text-[15px] font-semibold text-[#111111] hover:text-[#E65100] cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#111111]" />
                      <span>Sanctity & Purity Guarantee</span>
                    </Link>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/support"
                      onClick={closeMobileMenu}
                      className="flex items-center gap-2.5 py-3 min-h-[44px] text-[15px] font-semibold text-[#111111] hover:text-[#E65100] cursor-pointer"
                    >
                      <PhoneCall className="w-4 h-4 text-[#111111]" />
                      <span>Devotee Support & Seva</span>
                    </Link>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/reviews"
                      onClick={closeMobileMenu}
                      className="flex items-center gap-2.5 py-3 min-h-[44px] text-[15px] font-semibold text-[#111111] hover:text-[#E65100] cursor-pointer"
                    >
                      <Star className="w-4 h-4 text-[#D9A441] fill-[#D9A441]" />
                      <span>Devotee Reviews</span>
                    </Link>
                  </div>
                </div>

                {/* Drawer Footer Actions */}
                <div className="p-4 bg-[#FAF5EB] border-t border-[#E5E5E5] space-y-2.5">
                  <Link
                    href="/account"
                    onClick={closeMobileMenu}
                    className="w-full py-2.5 px-4 min-h-[46px] rounded-[10px] bg-[#FFD21F] hover:bg-[#D9A441] text-[15px] font-semibold text-[#111111] transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-[#111111]" />
                    <span>Devotee Profile (यजमान)</span>
                  </Link>

                  <Link
                    href="/track-order"
                    onClick={closeMobileMenu}
                    className="w-full py-2.5 px-4 min-h-[46px] rounded-[10px] bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#D9A441] text-[15px] font-semibold text-[#111111] transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Clock className="w-4 h-4 text-[#111111]" />
                    <span>Track Order Status</span>
                  </Link>

                  <Link
                    href="/all-pujas"
                    onClick={closeMobileMenu}
                    className="w-full py-3 px-4 min-h-[46px] rounded-[10px] bg-[#E65100] hover:bg-[#BF360C] text-white text-[16px] font-semibold transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Flame className="w-4 h-4 text-white" />
                    <span>Explore All 21 Sacred Pujas</span>
                  </Link>

                  <div className="pt-2 flex items-center justify-between text-[13px] text-[#555555] border-t border-[#E5E5E5]">
                    <span className="flex items-center gap-1 font-semibold text-[#111111]">
                      <ShieldCheck className="w-4 h-4 text-[#166534]" /> FSSAI Certified
                    </span>
                    <a
                      href="tel:18008332847"
                      className="flex items-center gap-1 font-semibold text-[#E65100] hover:underline"
                    >
                      <PhoneCall className="w-4 h-4" /> 1800-VEDA-TIRTH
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
