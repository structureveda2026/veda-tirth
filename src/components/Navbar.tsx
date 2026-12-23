"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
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
  Search,
  Landmark,
  Package,
} from "lucide-react";
import AccountHeaderPill from "@/components/AccountHeaderPill";
import { SITE_CONFIG } from "@/data/siteConfig";
import { ALL_PUJAS } from "@/data/pujaData";
import { CHADHAVA_OFFERINGS } from "@/data/chadhavaData";

/* ------------------------------------------------------------------ */
/* Menu data — same destinations as before                              */
/* ------------------------------------------------------------------ */
type MenuItem = { href: string; img: string; title: string; desc: string; tag?: string };

const PUJA_LINKS: MenuItem[] = [
  { href: "/pujas/rudrabhishek-kashi", img: "/hero_kashi_temple.jpg", title: "Maha Rudrabhishek", desc: "Kashi Vishwanath · Family Gotra Sankalp", tag: "Kashi" },
  { href: "/pujas/ram-lalla-archana", img: "/hero_ayodhya_ram_mandir_altar.jpg", title: "Ram Lalla Sahasranama Archana", desc: "1008 holy names with Tulsi & lotus", tag: "Ayodhya" },
  { href: "/pujas/banke-bihari-chhappan-bhog-seva", img: "/hero_vrindavan_banke_bihari_altar.jpg", title: "Banke Bihari Chhappan Bhog", desc: "Rajbhog Darshan offering with video", tag: "Vrindavan" },
];

const CHADHAVA_LINKS: MenuItem[] = CHADHAVA_OFFERINGS.filter((c) => c.featured)
  .slice(0, 3)
  .map((c) => ({
    href: `/chadhava/${c.id}`,
    img: c.image,
    title: c.name,
    desc: c.templeName,
    tag: `₹${c.price}`,
  }));

const PRASAD_LINKS: MenuItem[] = [
  { href: "/prasad?destination=kashi", img: "/prasad_kashi_annapurna.jpg", title: "Kashi Vishwanath Prasad", desc: "Lal Peda, Bhasma & Gangajal", tag: "Kashi" },
  { href: "/prasad?destination=ayodhya", img: "/prasad_ayodhya_ram_lalla.jpg", title: "Ayodhya Ram Lalla Prasad", desc: "Besan Laddoo & Sarayu Jal", tag: "Ayodhya" },
  { href: "/prasad?destination=vrindavan", img: "/prasad_banke_bihari_chhappan_bhog.jpg", title: "Banke Bihari Prasad", desc: "Mathura Peda & Brajraj Chandan", tag: "Vrindavan" },
  { href: "/prasad?destination=haridwar", img: "/hero_haridwar_ganga_aarti_altar.jpg", title: "Haridwar Gangajal & Prasad", desc: "Brahma Kund Gangajal", tag: "Haridwar" },
];

const DHAM_LINKS: MenuItem[] = [
  { href: "/tirthas/kashi", img: "/hero_kashi_temple.jpg", title: "Kashi (Varanasi)", desc: "Shri Kashi Vishwanath Jyotirlinga" },
  { href: "/tirthas/ayodhya", img: "/hero_ayodhya_mandir.jpg", title: "Ayodhya", desc: "Shri Ram Janmabhoomi Mandir" },
  { href: "/tirthas/vrindavan", img: "/hero_vrindavan_dham.jpg", title: "Vrindavan", desc: "Shri Banke Bihari Mandir" },
  { href: "/tirthas/haridwar", img: "/hero_haridwar_ganga_aarti_altar.jpg", title: "Haridwar", desc: "Har Ki Pauri · Maa Ganga" },
];

type MenuKey = "puja" | "chadhava" | "prasad" | "dham";

const MENUS: Record<MenuKey, { label: string; heading: string; items: MenuItem[]; allHref: string; allLabel: string; match: string[] }> = {
  puja: { label: "Puja & Seva", heading: "Popular temple pujas", items: PUJA_LINKS, allHref: "/all-pujas", allLabel: "View all pujas", match: ["/all-pujas", "/pujas", "/puja-booking"] },
  chadhava: { label: "Chadhava", heading: "Offer at the sanctum", items: CHADHAVA_LINKS, allHref: "/chadhava", allLabel: "View all chadhava", match: ["/chadhava"] },
  prasad: { label: "Prasad", heading: "Prasad by Dham", items: PRASAD_LINKS, allHref: "/prasad", allLabel: "View all prasad", match: ["/prasad"] },
  dham: { label: "Explore Dham", heading: "Sacred Dhams", items: DHAM_LINKS, allHref: "/tirthas", allLabel: "View all tirthas", match: ["/tirthas"] },
};

/* ------------------------------------------------------------------ */
/* Search index (pujas + chadhava), searched on the client              */
/* ------------------------------------------------------------------ */
type SearchHit = { href: string; title: string; meta: string; img: string; kind: "Puja" | "Chadhava" };

const SEARCH_INDEX: (SearchHit & { haystack: string })[] = [
  ...ALL_PUJAS.map((p) => ({
    href: `/pujas/${p.slug}`,
    title: p.title,
    meta: p.temple,
    img: p.image,
    kind: "Puja" as const,
    haystack: `${p.title} ${p.hindiTitle} ${p.temple} ${p.deity}`.toLowerCase(),
  })),
  ...CHADHAVA_OFFERINGS.map((c) => ({
    href: `/chadhava/${c.id}`,
    title: c.name,
    meta: c.templeName,
    img: c.image,
    kind: "Chadhava" as const,
    haystack: `${c.name} ${c.hindiName} ${c.templeName} ${c.deityName ?? ""}`.toLowerCase(),
  })),
];

function DropdownPanel({ menu, onNavigate }: { menu: (typeof MENUS)[MenuKey]; onNavigate: () => void }) {
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50">
      <div className="w-[380px] bg-[#FFFBF3] rounded-xl shadow-[0_18px_40px_rgba(61,10,10,0.18)] border border-[#EBD7B0] p-2.5">
        <p className="px-2 pt-1 pb-2 font-veda-serif text-sm font-bold text-[#7E0F15] border-b border-[#F1DDBB] mb-1">
          {menu.heading}
        </p>
        {menu.items.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            onClick={onNavigate}
            className="group flex items-center gap-3 p-2 rounded-lg hover:bg-[#FBEFD6] transition-colors"
          >
            <Image src={it.img} alt="" width={44} height={44} sizes="44px" className="w-11 h-11 rounded-lg object-cover border border-[#F1DDBB] shrink-0" />
            <span className="flex-1 min-w-0">
              <span className="block text-sm font-semibold text-[#2A1A12] group-hover:text-[#7E0F15] truncate">{it.title}</span>
              <span className="block text-[13px] text-[#6B5A4A] truncate">{it.desc}</span>
            </span>
            {it.tag && (
              <span className="text-xs font-semibold text-[#7E0F15] bg-[#F3D58A]/45 px-2 py-0.5 rounded-full shrink-0">{it.tag}</span>
            )}
          </Link>
        ))}
        <Link
          href={menu.allHref}
          onClick={onNavigate}
          className="mt-1.5 flex items-center justify-center gap-1.5 min-h-[42px] rounded-lg bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold transition-colors"
        >
          {menu.allLabel}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function trapFocusInContainer(container: HTMLElement | null, e: KeyboardEvent) {
  if (e.key !== "Tab" || !container) return;
  const focusables = Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => trapFocusInContainer(dialogRef.current, e);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    return SEARCH_INDEX.filter((h) => h.haystack.includes(t)).slice(0, 8);
  }, [q]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center px-3 pt-24 sm:pt-28 pb-6 overflow-y-auto" role="dialog" aria-modal="true" aria-label="Search">
      <div className="fixed inset-0 bg-[#2A0507]/55 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div ref={dialogRef} className="relative z-10 w-full max-w-xl bg-[#FFFBF3] rounded-2xl border border-[#EBD7B0] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2 px-4 border-b border-[#F1DDBB] focus-within:ring-2 focus-within:ring-inset focus-within:ring-[#D9A441]">
          <Search className="w-5 h-5 text-[#7E0F15] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search puja, chadhava, deity or temple…"
            aria-label="Search puja, chadhava, deity or temple"
            className="flex-1 h-14 bg-transparent text-base text-[#2A1A12] placeholder:text-[#8A7864] !outline-none focus:!outline-none focus-visible:!outline-none [&::-webkit-search-cancel-button]:appearance-none"
          />
          <button type="button" onClick={onClose} className="w-10 h-10 -mr-2 rounded-full hover:bg-[#FBEFD6] flex items-center justify-center text-[#6B5A4A]" aria-label="Close search">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2" aria-live="polite">
          {q.trim().length < 2 ? (
            <div className="p-3">
              <p className="text-sm text-[#6B5A4A] mb-2">Popular searches</p>
              <div className="flex flex-wrap gap-2">
                {["Rudrabhishek", "Ram Lalla", "Banke Bihari", "Ganga Aarti", "Hanuman"].map((s) => (
                  <button key={s} type="button" onClick={() => setQ(s)} className="px-3 min-h-[36px] rounded-full border border-[#EBD7B0] bg-white text-sm text-[#5A0A0F] hover:border-[#D9A441]">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : hits.length === 0 ? (
            <div className="p-4 text-sm text-[#6B5A4A]">
              No results for “{q}”.{" "}
              <Link href="/all-pujas" onClick={onClose} className="font-semibold text-[#7E0F15] underline underline-offset-4">
                Browse all pujas
              </Link>
            </div>
          ) : (
            hits.map((h) => (
              <Link key={h.href} href={h.href} onClick={onClose} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#FBEFD6]">
                <img src={h.img} alt="" className="w-11 h-11 rounded-lg object-cover border border-[#F1DDBB] shrink-0" />
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold text-[#2A1A12] truncate">{h.title}</span>
                  <span className="block text-[13px] text-[#6B5A4A] truncate">{h.meta}</span>
                </span>
                <span className="text-xs font-semibold text-[#7E0F15] bg-[#F3D58A]/45 px-2 py-0.5 rounded-full shrink-0">{h.kind}</span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { totalItems } = useCart();
  const { isAuthenticated, devotee, logout } = useAccount();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<MenuKey | null>(null);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    if (typeof document !== "undefined") document.body.style.overflow = "";
    requestAnimationFrame(() => menuBtnRef.current?.focus());
  };

  const closeSearch = () => {
    setSearchOpen(false);
    requestAnimationFrame(() => searchBtnRef.current?.focus());
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setDesktopDropdown(null);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen || searchOpen ? "hidden" : "";
    if (mobileMenuOpen) {
      requestAnimationFrame(() => {
        drawerRef.current?.querySelector<HTMLElement>("button, a")?.focus();
      });
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileMenuOpen) closeMobileMenu();
        if (searchOpen) closeSearch();
        setDesktopDropdown(null);
      } else if (mobileMenuOpen) {
        trapFocusInContainer(drawerRef.current, e);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen, searchOpen]);

  const isActive = (prefixes: string[]) =>
    prefixes.some((p) => pathname === p || (p !== "/" && pathname?.startsWith(p)));

  const navLinkCls = (active: boolean) =>
    `relative inline-flex items-center gap-1 h-10 px-2.5 xl:px-3 text-[14.5px] font-medium whitespace-nowrap transition-colors after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-[2px] after:rounded-full after:transition-colors ${
      active ? "text-[#7E0F15] after:bg-[#7E0F15]" : "text-[#2A1A12] hover:text-[#7E0F15] after:bg-transparent"
    }`;

  const iconBtn =
    "relative inline-flex items-center justify-center w-11 h-11 rounded-full text-[#7E0F15] hover:bg-[#FBEFD6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]";

  const mobileLink =
    "flex items-center gap-3 px-3 min-h-[48px] rounded-lg text-[15px] font-semibold text-[#2A1A12] hover:bg-[#FBEFD6] transition-colors";

  const { contact } = SITE_CONFIG;

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-[#7E0F15] text-[#FFF3DA] text-[12px] sm:text-[12.5px]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-7 flex items-center justify-center lg:justify-between gap-4">
          <span className="hidden lg:block w-[160px]" aria-hidden="true" />
          <p className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Landmark className="hidden sm:block w-3.5 h-3.5 text-[#F3D58A] shrink-0" aria-hidden="true" />
            <span className="truncate">Sacred seva from Kashi, Ayodhya, Vrindavan &amp; Haridwar</span>
            <span className="hidden lg:block w-px h-3.5 bg-[#F3D58A]/50" aria-hidden="true" />
            <a href={`tel:+${contact.phoneRaw}`} className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-white hover:text-[#F3D58A]">
              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
              {contact.phoneDisplay}
            </a>
          </p>
          <span className="hidden lg:flex items-center justify-end gap-3 w-[180px] text-[#FFF3DA]">
            <Link href="/track-order" className="inline-flex items-center min-h-[32px] px-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D58A] rounded">Track Order</Link>
            <Link href="/support" className="inline-flex items-center min-h-[32px] px-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D58A] rounded">Support</Link>
          </span>
        </div>
      </div>

      <header
        ref={navRef}
        className={`sticky top-0 z-50 w-full bg-[#FFF9EF]/95 backdrop-blur-md border-b transition-shadow ${
          scrolled ? "border-[#EBD7B0] shadow-[0_4px_18px_rgba(61,10,10,0.08)]" : "border-[#F1DDBB]"
        }`}
      >
        <nav aria-label="Main">
          <div className="max-w-[1240px] mx-auto px-3 sm:px-6">
            <div className="flex items-center justify-between gap-3 h-14 lg:h-[60px]">
              <Link href="/" className="flex items-center shrink-0" aria-label="Veda Structure home">
                <img
                  src="/veda-structure-logo.avif"
                  alt="Veda Structure"
                  width={500}
                  height={138}
                  className="h-11 w-auto object-contain mix-blend-multiply"
                />
              </Link>

              {/* Desktop links */}
              <div className="hidden lg:flex items-center">
                {(Object.keys(MENUS) as MenuKey[]).map((key) => {
                  const menu = MENUS[key];
                  const open = desktopDropdown === key;
                  return (
                    <div key={key} className="relative" onMouseEnter={() => setDesktopDropdown(key)} onMouseLeave={() => setDesktopDropdown(null)}>
                      <div className="flex items-center">
                        <Link href={menu.allHref} onClick={() => setDesktopDropdown(null)} className={`${navLinkCls(isActive(menu.match))} !pr-0.5`}>
                          {menu.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDesktopDropdown(open ? null : key)}
                          aria-expanded={open}
                          aria-haspopup="true"
                          aria-label={`${menu.label} menu`}
                          className="inline-flex items-center justify-center w-8 h-11 text-[#6B5A4A] hover:text-[#7E0F15]"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                        </button>
                      </div>
                      {open && <DropdownPanel menu={menu} onNavigate={() => setDesktopDropdown(null)} />}
                    </div>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
                <button ref={searchBtnRef} type="button" onClick={() => setSearchOpen(true)} className={iconBtn} aria-label="Search pujas and chadhava">
                  <Search className="w-5 h-5" aria-hidden="true" />
                </button>

                <div className="hidden sm:block">
                  <AccountHeaderPill compact />
                </div>

                <Link
                  href="/checkout/order"
                  data-cart-trigger
                  className={iconBtn}
                  aria-label={totalItems > 0 ? `View cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}` : "View cart"}
                >
                  <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                  {totalItems > 0 && (
                    <span className="absolute top-0 right-0 min-w-[18px] h-[18px] px-1 rounded-full bg-[#7E0F15] text-white text-[12px] font-bold flex items-center justify-center ring-2 ring-[#FFF9EF]">
                      {totalItems}
                    </span>
                  )}
                </Link>

                <Link
                  href="/all-pujas"
                  className="hidden md:inline-flex items-center h-10 ml-1 px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold shadow-[0_4px_12px_rgba(126,15,21,0.25)] transition-colors"
                >
                  Book a puja
                </Link>

                <button
                  ref={menuBtnRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden inline-flex items-center justify-center w-11 h-11 ml-1 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {mounted && searchOpen && createPortal(<SearchDialog onClose={closeSearch} />, document.body)}

      {/* Mobile drawer */}
      {mounted &&
        mobileMenuOpen &&
        createPortal(
          <div className="lg:hidden fixed inset-0 z-[9999] flex" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="fixed inset-0 bg-[#2A0507]/60" onClick={closeMobileMenu} aria-hidden="true" />

            <div ref={drawerRef} className="relative ml-auto w-full sm:max-w-md h-full bg-[#FFF9EF] shadow-2xl flex flex-col z-10 overflow-y-auto">
              <div className="shrink-0 flex items-center justify-between px-4 h-16 border-b border-[#F1DDBB]">
                <img src="/veda-structure-logo.avif" alt="Veda Structure" width={500} height={138} className="h-11 w-auto object-contain mix-blend-multiply" />
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  className="w-10 h-10 rounded-full bg-[#FBEFD6] hover:bg-[#F1DDBB] flex items-center justify-center text-[#7E0F15]"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-4 pt-4">
                <Link
                  href="/all-pujas"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-[#7E0F15] text-white text-[15px] font-semibold"
                >
                  <Flame className="w-4 h-4 text-[#F3D58A]" aria-hidden="true" />
                  Book a puja
                </Link>
              </div>

              <div className="flex-1 p-3 space-y-0.5">
                {(Object.keys(MENUS) as MenuKey[]).map((key) => {
                  const menu = MENUS[key];
                  const open = mobileSection === key;
                  const Icon = key === "puja" ? Flame : key === "chadhava" ? Sparkles : key === "prasad" ? Package : MapPin;
                  return (
                    <div key={key}>
                      <button
                        type="button"
                        onClick={() => setMobileSection(open ? null : key)}
                        aria-expanded={open}
                        className={`${mobileLink} w-full justify-between`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="w-5 h-5 text-[#B8893A]" aria-hidden="true" />
                          {menu.label}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-[#6B5A4A] transition-transform ${open ? "rotate-180" : ""}`} />
                      </button>
                      {open && (
                        <div className="ml-5 pl-3 border-l-2 border-[#D9A441]/60 space-y-0.5 pb-1">
                          {menu.items.map((it) => (
                            <Link key={it.href} href={it.href} onClick={closeMobileMenu} className="flex items-center gap-3 p-2 min-h-[48px] rounded-lg hover:bg-[#FBEFD6]">
                              <Image src={it.img} alt="" width={40} height={40} sizes="40px" className="w-10 h-10 rounded-lg object-cover border border-[#F1DDBB] shrink-0" />
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-[#2A1A12] truncate">{it.title}</span>
                                <span className="block text-[13px] text-[#6B5A4A] truncate">{it.desc}</span>
                              </span>
                            </Link>
                          ))}
                          <Link href={menu.allHref} onClick={closeMobileMenu} className="flex items-center gap-1.5 px-2 min-h-[44px] text-sm font-semibold text-[#7E0F15]">
                            {menu.allLabel} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="h-px bg-[#F1DDBB] my-2" />

                <div className="grid grid-cols-3 gap-2">
                  {isAuthenticated && devotee ? (
                    <Link href="/account" onClick={closeMobileMenu} className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-lg border border-[#EBD7B0] bg-white text-xs sm:text-sm font-semibold text-[#2A1A12]">
                      <User className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" /> Account
                    </Link>
                  ) : (
                    <Link href="/account/login" onClick={closeMobileMenu} className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-lg border border-[#EBD7B0] bg-white text-xs sm:text-sm font-semibold text-[#2A1A12]">
                      <LogIn className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" /> Login
                    </Link>
                  )}
                  <Link href="/track-order" onClick={closeMobileMenu} className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-lg border border-[#EBD7B0] bg-white text-xs sm:text-sm font-semibold text-[#2A1A12]">
                    <Clock className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" /> Track
                  </Link>
                  <Link href="/support" onClick={closeMobileMenu} className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-lg border border-[#EBD7B0] bg-white text-xs sm:text-sm font-semibold text-[#2A1A12]">
                    <PhoneCall className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" /> Support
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
                    className="mt-2 w-full flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-[#C62828]/30 bg-red-50/60 text-sm font-semibold text-[#C62828] cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" /> Logout
                  </button>
                )}
              </div>

              <div className="shrink-0 p-3 border-t border-[#F1DDBB] bg-[#FBEFD6] grid grid-cols-2 gap-2">
                <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#1F8F4E] text-white text-sm font-semibold">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
                </a>
                <a href={`tel:+${contact.phoneRaw}`} className="flex items-center justify-center gap-2 min-h-[46px] rounded-full border border-[#7E0F15]/40 bg-white text-[#7E0F15] text-sm font-semibold">
                  <PhoneCall className="w-4 h-4" aria-hidden="true" /> Call us
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
