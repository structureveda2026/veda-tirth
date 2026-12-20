"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAccount } from "@/context/AccountContext";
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
  User,
  LogIn,
  LogOut,
  Sparkles,
  MapPin,
  MessageCircle,
} from "lucide-react";
import AccountHeaderPill from "@/components/AccountHeaderPill";
import { SITE_CONFIG } from "@/data/siteConfig";

/* Same destinations as before; only the presentation changed. */
const DHAM_LINKS = [
  { href: "/tirthas/kashi", img: "/hero_kashi_temple.jpg", title: "Shri Kashi Vishwanath Dham", tag: "Kashi", desc: "Banarasi Lal Peda, Bhasma & Holy Gangajal" },
  { href: "/tirthas/ayodhya", img: "/hero_ayodhya_ram_mandir_altar.jpg", title: "Shri Ayodhya Dham (Ram Lalla)", tag: "Ayodhya", desc: "Besan Laddoo, Charan Paduka & Sarayu Jal" },
  { href: "/tirthas/vrindavan", img: "/hero_vrindavan_banke_bihari_altar.jpg", title: "Shri Vrindavan Dham (Banke Bihari)", tag: "Vrindavan", desc: "Mathura Peda, Brajraj Chandan & Chhappan Bhog" },
  { href: "/tirthas/haridwar", img: "/hero_haridwar_ganga_aarti_altar.jpg", title: "Shri Haridwar & Rishikesh Dham", tag: "Haridwar", desc: "Brahma Kund Gangajal & Chandi Devi Prasad" },
];

const PUJA_LINKS = [
  { href: "/pujas/rudrabhishek-kashi", img: "/hero_kashi_temple.jpg", title: "Maha Rudrabhishek (Kashi)", desc: "11 Anuvakas of Sri Rudram with your family Gotra" },
  { href: "/pujas/ram-lalla-archana", img: "/hero_ayodhya_ram_mandir_altar.jpg", title: "Ram Lalla Sahasranama (Ayodhya)", desc: "1008 holy names with Tulsi & lotus" },
  { href: "/pujas/banke-bihari-chhappan-bhog-seva", img: "/hero_vrindavan_banke_bihari_altar.jpg", title: "Banke Bihari Shringar (Vrindavan)", desc: "Rajbhog Darshan offering with video proof" },
];

type MenuItem = { href: string; img: string; title: string; desc: string; tag?: string };

function DropdownPanel({
  heading,
  note,
  items,
  footerHref,
  footerLabel,
  onNavigate,
}: {
  heading: string;
  note: string;
  items: MenuItem[];
  footerHref: string;
  footerLabel: string;
  onNavigate: () => void;
}) {
  return (
    <div className="absolute top-full left-0 pt-2 z-50 normal-case tracking-normal">
      <div className="w-[420px] bg-[#FFF9EF] rounded-[16px] shadow-[0_18px_40px_rgba(61,10,10,0.18)] border border-[#E3D3B3] p-3">
        <div className="flex items-center justify-between px-2 pt-1 pb-2.5 mb-1 border-b border-[#F1DDBB]">
          <span className="font-veda-serif text-[15px] font-bold text-[#7E0F15]">{heading}</span>
          <span className="text-[12px] font-semibold text-[#9A6B16]">{note}</span>
        </div>
        <div className="space-y-0.5">
          {items.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              onClick={onNavigate}
              className="group flex items-center gap-3 p-2 rounded-[10px] hover:bg-[#FBEFD6] transition-colors"
            >
              <img src={it.img} alt="" className="w-12 h-12 rounded-[10px] object-cover border border-[#F1DDBB] shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold text-[#2A1A12] group-hover:text-[#7E0F15] truncate">{it.title}</p>
                <p className="text-[13px] text-[#6B5A4A] truncate">{it.desc}</p>
              </div>
              {it.tag && (
                <span className="text-[12px] font-semibold text-[#7E0F15] bg-[#F3D58A]/50 px-2 py-0.5 rounded-full shrink-0">
                  {it.tag}
                </span>
              )}
            </Link>
          ))}
        </div>
        <Link
          href={footerHref}
          onClick={onNavigate}
          className="mt-2 w-full flex items-center justify-center gap-2 min-h-[44px] rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[14px] font-semibold transition-colors"
        >
          {footerLabel}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const { isAuthenticated, devotee, logout } = useAccount();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileSection, setMobileSection] = useState<"puja" | "prasad" | null>("puja");

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileMenuOpen) closeMobileMenu();
        setDesktopDropdown(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isActive = (prefix: string) =>
    pathname === prefix || (prefix !== "/" && pathname?.startsWith(prefix));

  const linkCls = (active: boolean) =>
    `relative inline-flex items-center gap-1 h-10 px-3 rounded-full text-[15px] font-semibold whitespace-nowrap transition-colors ${
      active ? "text-[#7E0F15] bg-[#FBEFD6]" : "text-[#3A2A1E] hover:text-[#7E0F15] hover:bg-[#FBEFD6]/70"
    }`;

  const dropdownTrigger = (key: string, label: string, active: boolean) => (
    <button
      type="button"
      onClick={() => setDesktopDropdown(desktopDropdown === key ? null : key)}
      aria-expanded={desktopDropdown === key}
      aria-haspopup="true"
      className={linkCls(active || desktopDropdown === key)}
    >
      {label}
      <ChevronDown
        className={`w-4 h-4 transition-transform duration-200 ${desktopDropdown === key ? "rotate-180" : ""}`}
        aria-hidden="true"
      />
    </button>
  );

  const mobileLink =
    "flex items-center gap-3 px-3 min-h-[48px] rounded-[12px] text-[15px] font-semibold text-[#2A1A12] hover:bg-[#FBEFD6] transition-colors";

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full bg-[#FEF7E7]/95 backdrop-blur-md border-b transition-shadow ${
        scrolled ? "border-[#E3D3B3] shadow-[0_4px_18px_rgba(61,10,10,0.08)]" : "border-[#F1DDBB]"
      }`}
    >
      <nav className="relative" aria-label="Main">
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6">
          <div className="flex items-center justify-between gap-3 h-14 sm:h-16">
            <Link href="/" className="flex items-center shrink-0 group" aria-label="Veda Structure home">
              <img
                src="/veda-structure-logo.avif"
                alt="Veda Structure Logo"
                className="h-9 sm:h-12 w-auto object-contain mix-blend-multiply group-hover:opacity-90 transition-opacity"
              />
            </Link>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              <div className="relative" onMouseEnter={() => setDesktopDropdown("puja")} onMouseLeave={() => setDesktopDropdown(null)}>
                {dropdownTrigger("puja", "Puja Seva", Boolean(isActive("/all-pujas") || isActive("/pujas") || isActive("/puja-booking")))}
                {desktopDropdown === "puja" && (
                  <DropdownPanel
                    heading="Vedic Puja & Sankalp"
                    note="Video on WhatsApp"
                    items={PUJA_LINKS}
                    footerHref="/all-pujas"
                    footerLabel="Explore all pujas"
                    onNavigate={() => setDesktopDropdown(null)}
                  />
                )}
              </div>

              <Link href="/chadhava" className={linkCls(Boolean(isActive("/chadhava")))}>
                Chadhava
              </Link>

              <div className="relative" onMouseEnter={() => setDesktopDropdown("prasad")} onMouseLeave={() => setDesktopDropdown(null)}>
                {dropdownTrigger("prasad", "Tirth Prasad", Boolean(isActive("/prasad")))}
                {desktopDropdown === "prasad" && (
                  <DropdownPanel
                    heading="Prasad by Dham"
                    note="Mandir consecrated"
                    items={DHAM_LINKS}
                    footerHref="/prasad"
                    footerLabel="View all prasad"
                    onNavigate={() => setDesktopDropdown(null)}
                  />
                )}
              </div>

              <Link href="/tirthas" className={linkCls(Boolean(isActive("/tirthas")))}>
                Holy Tirthas
              </Link>
              <Link href="/sanctity" className={`${linkCls(Boolean(isActive("/sanctity")))} hidden xl:inline-flex`}>
                Sanctity
              </Link>
              <Link href="/support" className={linkCls(Boolean(isActive("/support")))}>
                Support
              </Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/all-pujas"
                className="hidden md:inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[14px] font-semibold transition-colors"
              >
                <Flame className="w-4 h-4 text-[#F3D58A]" aria-hidden="true" />
                Book Puja
              </Link>

              <AccountHeaderPill compact />

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] transition-colors"
                aria-label={totalItems > 0 ? `View cart, ${totalItems} items` : "View cart"}
              >
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#7E0F15] text-white text-[12px] font-bold flex items-center justify-center ring-2 ring-[#FEF7E7]">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {mounted &&
          mobileMenuOpen &&
          typeof document !== "undefined" &&
          createPortal(
            <div className="lg:hidden fixed inset-0 z-[9999] flex" role="dialog" aria-modal="true" aria-label="Menu">
              <div className="fixed inset-0 bg-[#2A0507]/60 backdrop-blur-[2px]" onClick={closeMobileMenu} />

              <div className="relative ml-auto w-full sm:max-w-md h-full bg-[#FEF7E7] shadow-2xl flex flex-col z-10 overflow-y-auto">
                {/* Header */}
                <div className="shrink-0 bg-[#7E0F15] text-white px-4 pt-4 pb-4">
                  <div className="relative flex items-center justify-between">
                    <div>
                      <p className="font-veda-serif text-[20px] font-bold leading-tight">Veda Structure</p>
                      <p className="text-[13px] text-[#F3D58A]">Temple Puja, Chadhava & Prasad</p>
                    </div>
                    <button
                      type="button"
                      onClick={closeMobileMenu}
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                      aria-label="Close navigation menu"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="relative mt-4 grid grid-cols-2 gap-2">
                    <Link
                      href="/all-pujas"
                      onClick={closeMobileMenu}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[46px] rounded-full bg-[#F3D58A] text-[#3D0A0A] text-[15px] font-bold"
                    >
                      <Flame className="w-4 h-4" aria-hidden="true" />
                      Book Puja
                    </Link>
                    <Link
                      href="/chadhava"
                      onClick={closeMobileMenu}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[46px] rounded-full border border-[#F3D58A]/60 text-white text-[15px] font-semibold"
                    >
                      <Sparkles className="w-4 h-4 text-[#F3D58A]" aria-hidden="true" />
                      Chadhava
                    </Link>
                  </div>
                </div>

                <div className="flex-1 p-3 space-y-1">
                  {/* Puja accordion */}
                  <button
                    type="button"
                    onClick={() => setMobileSection(mobileSection === "puja" ? null : "puja")}
                    aria-expanded={mobileSection === "puja"}
                    className={`${mobileLink} w-full justify-between`}
                  >
                    <span className="flex items-center gap-3">
                      <Flame className="w-5 h-5 text-[#B8893A]" aria-hidden="true" />
                      Puja Seva
                    </span>
                    <ChevronDown className={`w-4 h-4 text-[#6B5A4A] transition-transform ${mobileSection === "puja" ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSection === "puja" && (
                    <div className="ml-5 pl-3 border-l-2 border-[#D9A441]/60 space-y-0.5 pb-1">
                      {PUJA_LINKS.map((it) => (
                        <Link key={it.href} href={it.href} onClick={closeMobileMenu} className="flex items-center gap-3 p-2 min-h-[48px] rounded-[10px] hover:bg-[#FBEFD6]">
                          <img src={it.img} alt="" className="w-10 h-10 rounded-[8px] object-cover border border-[#F1DDBB] shrink-0" />
                          <span className="min-w-0">
                            <span className="block text-[14px] font-semibold text-[#2A1A12] truncate">{it.title}</span>
                            <span className="block text-[13px] text-[#6B5A4A] truncate">{it.desc}</span>
                          </span>
                        </Link>
                      ))}
                      <Link href="/all-pujas" onClick={closeMobileMenu} className="flex items-center gap-1.5 px-2 min-h-[44px] text-[14px] font-semibold text-[#7E0F15]">
                        All pujas <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}

                  {/* Prasad accordion */}
                  <button
                    type="button"
                    onClick={() => setMobileSection(mobileSection === "prasad" ? null : "prasad")}
                    aria-expanded={mobileSection === "prasad"}
                    className={`${mobileLink} w-full justify-between`}
                  >
                    <span className="flex items-center gap-3">
                      <ShoppingBag className="w-5 h-5 text-[#B8893A]" aria-hidden="true" />
                      Tirth Prasad
                    </span>
                    <ChevronDown className={`w-4 h-4 text-[#6B5A4A] transition-transform ${mobileSection === "prasad" ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSection === "prasad" && (
                    <div className="ml-5 pl-3 border-l-2 border-[#D9A441]/60 space-y-0.5 pb-1">
                      {DHAM_LINKS.map((it) => (
                        <Link key={it.href} href={it.href} onClick={closeMobileMenu} className="flex items-center gap-3 p-2 min-h-[48px] rounded-[10px] hover:bg-[#FBEFD6]">
                          <img src={it.img} alt="" className="w-10 h-10 rounded-[8px] object-cover border border-[#F1DDBB] shrink-0" />
                          <span className="min-w-0">
                            <span className="block text-[14px] font-semibold text-[#2A1A12] truncate">{it.title}</span>
                            <span className="block text-[13px] text-[#6B5A4A] truncate">{it.desc}</span>
                          </span>
                        </Link>
                      ))}
                      <Link href="/prasad" onClick={closeMobileMenu} className="flex items-center gap-1.5 px-2 min-h-[44px] text-[14px] font-semibold text-[#7E0F15]">
                        All prasad <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}

                  <Link href="/chadhava" onClick={closeMobileMenu} className={mobileLink}>
                    <Sparkles className="w-5 h-5 text-[#B8893A]" aria-hidden="true" /> Chadhava
                  </Link>
                  <Link href="/tirthas" onClick={closeMobileMenu} className={mobileLink}>
                    <MapPin className="w-5 h-5 text-[#B8893A]" aria-hidden="true" /> Holy Tirthas
                  </Link>
                  <Link href="/sanctity" onClick={closeMobileMenu} className={mobileLink}>
                    <ShieldCheck className="w-5 h-5 text-[#B8893A]" aria-hidden="true" /> Sanctity Guarantee
                  </Link>
                  <Link href="/reviews" onClick={closeMobileMenu} className={mobileLink}>
                    <Star className="w-5 h-5 text-[#B8893A]" aria-hidden="true" /> Devotee Reviews
                  </Link>
                  <Link href="/support" onClick={closeMobileMenu} className={mobileLink}>
                    <PhoneCall className="w-5 h-5 text-[#B8893A]" aria-hidden="true" /> Devotee Support
                  </Link>

                  <div className="h-px bg-[#F1DDBB] my-2" />

                  <div className="grid grid-cols-2 gap-2">
                    {isAuthenticated && devotee ? (
                      <Link
                        href="/account"
                        onClick={closeMobileMenu}
                        className="flex items-center justify-center gap-2 min-h-[48px] rounded-[12px] border border-[#E3D3B3] bg-[#FFF9EF] text-[14px] font-semibold text-[#2A1A12]"
                      >
                        <User className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" /> My Account
                      </Link>
                    ) : (
                      <Link
                        href="/account/login"
                        onClick={closeMobileMenu}
                        className="flex items-center justify-center gap-2 min-h-[48px] rounded-[12px] border border-[#E3D3B3] bg-[#FFF9EF] text-[14px] font-semibold text-[#2A1A12]"
                      >
                        <LogIn className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" /> Login
                      </Link>
                    )}
                    <Link
                      href="/track-order"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-center gap-2 min-h-[48px] rounded-[12px] border border-[#E3D3B3] bg-[#FFF9EF] text-[14px] font-semibold text-[#2A1A12]"
                    >
                      <Clock className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" /> Track Order
                    </Link>
                  </div>
                  {isAuthenticated && devotee && (
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        closeMobileMenu();
                        router.push("/account/login");
                      }}
                      className="w-full flex items-center justify-center gap-2 min-h-[44px] rounded-[12px] border border-[#C62828]/30 bg-red-50/60 text-[14px] font-semibold text-[#C62828] cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" aria-hidden="true" /> Logout
                    </button>
                  )}
                </div>

                <div className="shrink-0 p-3 border-t border-[#F1DDBB] bg-[#FBEFD6] grid grid-cols-2 gap-2">
                  <a
                    href={SITE_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#7E0F15] text-white text-[14px] font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
                  </a>
                  <a
                    href={`tel:+${SITE_CONFIG.contact.phoneRaw}`}
                    className="flex items-center justify-center gap-2 min-h-[46px] rounded-full border border-[#7E0F15]/40 bg-[#FFF9EF] text-[#7E0F15] text-[14px] font-semibold"
                  >
                    <PhoneCall className="w-4 h-4" aria-hidden="true" /> Call us
                  </a>
                </div>
              </div>
            </div>,
            document.body
          )}
      </nav>
    </header>
  );
}
