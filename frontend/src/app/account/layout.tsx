"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import MobileStickyBar from "@/components/MobileStickyBar";
import CartDrawer from "@/components/CartDrawer";
import { AccountProvider, useAccount } from "@/context/AccountContext";
import {
  LayoutDashboard,
  Package,
  Users,
  MapPin,
  LogOut,
  LogIn,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Flame,
} from "lucide-react";
import { DiyaIcon, KalashIcon, OmIcon } from "@/components/icons/VedicIcons";

function AccountLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated, devotee, logout } = useAccount();

  const getInitials = (name?: string) => {
    if (!name) return "ॐ";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  };

  const navTabs = [
    {
      href: "/account",
      label: "Overview",
      hindiLabel: "सिंहावलोकन",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/account/orders",
      label: "Past Orders & Videos",
      hindiLabel: "आदेश एवं वीडियो",
      icon: Package,
      exact: false,
    },
    {
      href: "/account/family-gotra",
      label: "Family Gotra Registry",
      hindiLabel: "कुल गोत्र व वंश",
      icon: Users,
      exact: false,
    },
    {
      href: "/account/addresses",
      label: "Saved Addresses",
      hindiLabel: "पवित्र पते",
      icon: MapPin,
      exact: false,
    },
  ];

  const getCurrentViewLabel = () => {
    if (pathname === "/account") return "Overview / सिंहावलोकन";
    if (pathname.startsWith("/account/orders")) return "Past Orders & Videos / आदेश एवं वीडियो";
    if (pathname.startsWith("/account/family-gotra")) return "Family Gotra / कुल गोत्र";
    if (pathname.startsWith("/account/addresses")) return "Saved Addresses / पवित्र पते";
    if (pathname.startsWith("/account/login")) return "Devotee Login / यजमान प्रवेश";
    return "Account";
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#261612]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 w-full pb-20 md:pb-12">
        {/* Sacred Top Ribbon */}
        <div className="w-full bg-gradient-to-r from-[#4A0E0E] via-[#7A1B1B] to-[#4A0E0E] text-amber-100/90 text-xs py-1.5 px-3 border-b border-[#D4AF37]/40 shadow-sm">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-serif tracking-wide truncate">
              <span className="text-[#FFB300]">॥</span> ॐ श्री विष्णवे नमः • पावन भक्तजन सेवा
              <span className="text-[#FFB300]">॥</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-amber-200/80 font-medium">
              <Sparkles className="w-3 h-3 text-amber-300" />
              100% Mandir Verified & Sanctified
            </span>
          </div>
        </div>

        {/* Content Container */}
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-stone-500 mb-3 sm:mb-4">
            <Link href="/" className="hover:text-[#B33925] transition-colors whitespace-nowrap">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <Link href="/account" className="hover:text-[#B33925] transition-colors whitespace-nowrap">
              Devotee Account
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="text-[#7A1B1B] font-semibold truncate whitespace-nowrap">
              {getCurrentViewLabel()}
            </span>
          </nav>

          {/* Devotee Banner Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#FAF5EC] via-[#FFFDF9] to-[#F5ECE0] border border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(212,175,55,0.12)] p-4 sm:p-5 mb-4 sm:mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              {/* Left Identity Info */}
              <div className="flex items-center gap-3.5">
                <div className="relative">
                  <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr from-[#7A1B1B] via-[#942718] to-[#D4AF37] p-0.5 shadow-md">
                    <div className="w-full h-full bg-[#FFFDF9] rounded-[14px] flex items-center justify-center text-[#7A1B1B] font-bold text-lg sm:text-xl font-serif">
                      {isAuthenticated && devotee ? getInitials(devotee.fullName) : "🕉️"}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-600 rounded-full border-2 border-white flex items-center justify-center text-white">
                    <ShieldCheck className="w-3 h-3" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center flex-wrap gap-2">
                    <h1 className="text-base sm:text-xl font-bold font-serif text-[#3D140C] tracking-tight">
                      {isAuthenticated && devotee
                        ? `Hari Om, ${devotee.fullName}`
                        : "Devotee Guest • पावन अतिथि"}
                    </h1>
                    {isAuthenticated && devotee?.isVerified && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300 whitespace-nowrap">
                        <ShieldCheck className="w-3 h-3 text-emerald-700" />
                        प्रमाणित यजमान
                      </span>
                    )}
                  </div>

                  <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-1 text-xs text-stone-600">
                    {isAuthenticated && devotee ? (
                      <>
                        <span className="inline-flex items-center gap-1 text-[#7A1B1B] font-semibold whitespace-nowrap">
                          <Flame className="w-3 h-3 text-amber-600" />
                          {devotee.primaryGotra ? `${devotee.primaryGotra} गोत्र` : "Kashyap Gotra"}
                        </span>
                        <span className="text-stone-300">•</span>
                        <span className="whitespace-nowrap">+91 {devotee.phone}</span>
                        {devotee.kuldevi && (
                          <>
                            <span className="text-stone-300 hidden md:inline">•</span>
                            <span className="hidden md:inline text-stone-600 whitespace-nowrap">
                              कुलदेवी: {devotee.kuldevi}
                            </span>
                          </>
                        )}
                      </>
                    ) : (
                      <span className="text-amber-800 whitespace-nowrap">
                        Sign in to access your sacred gotra records, past puja videos & orders
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Action Button */}
              <div className="flex items-center gap-2 self-stretch sm:self-center justify-end">
                {isAuthenticated ? (
                  <button
                    onClick={logout}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-stone-700 bg-white hover:bg-rose-50 hover:text-rose-700 border border-stone-200 hover:border-rose-300 transition-all shadow-sm whitespace-nowrap"
                    title="Sign out of Devotee Account"
                  >
                    <LogOut className="w-3.5 h-3.5 text-stone-500" />
                    <span className="whitespace-nowrap">Logout • प्रस्थान</span>
                  </button>
                ) : (
                  <Link
                    href="/account/login"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#B33925] via-[#E65100] to-[#B33925] hover:opacity-95 shadow-md transition-all whitespace-nowrap"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span className="whitespace-nowrap">Login with OTP • प्रवेश</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-[#D4AF37]/30 mb-5 sm:mb-6 overflow-x-auto no-scrollbar">
            <nav className="flex space-x-2 sm:space-x-3 min-w-max pb-1">
              {navTabs.map((tab) => {
                const isActive = tab.exact
                  ? pathname === tab.href
                  : pathname.startsWith(tab.href);
                const IconComponent = tab.icon;

                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap border ${
                      isActive
                        ? "bg-gradient-to-r from-[#7A1B1B] to-[#942718] text-amber-100 border-[#D4AF37] shadow-sm"
                        : "bg-white/80 hover:bg-amber-50/80 text-stone-700 border-stone-200/80 hover:border-amber-300"
                    }`}
                  >
                    <IconComponent
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-[#FFD54F]" : "text-stone-500"
                      }`}
                    />
                    <span className="whitespace-nowrap">{tab.label}</span>
                    <span
                      className={`text-[10px] hidden sm:inline ${
                        isActive ? "text-amber-200/90 font-normal" : "text-stone-400"
                      }`}
                    >
                      ({tab.hindiLabel})
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Child View Content */}
          <div className="w-full">{children}</div>
        </div>
      </main>

      <VedicFooter />
      <MobileStickyBar />
    </div>
  );
}

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AccountLayoutInner>{children}</AccountLayoutInner>;
}
