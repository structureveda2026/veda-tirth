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
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 w-full pb-20 md:pb-12 bg-[#FFFFFF]">
        {/* Sacred Top Ribbon */}
        <div className="w-full bg-[#FAF5EB] text-[#111111] text-[13px] py-2 px-3 border-b border-[#E5E5E5]">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-sacred tracking-wide truncate text-[#111111]">
              <span className="text-[#C62828]">॥</span> ॐ श्री विष्णवे नमः • पावन भक्तजन सेवा
              <span className="text-[#C62828]">॥</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[13px] text-[#555555] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
              100% Mandir Verified &amp; Sanctified
            </span>
          </div>
        </div>

        {/* Content Container */}
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 sm:py-6">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-[#555555] mb-4">
            <Link href="/" className="hover:text-[#E65100] transition-colors whitespace-nowrap">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#555555] shrink-0" />
            <Link href="/account" className="hover:text-[#E65100] transition-colors whitespace-nowrap">
              Devotee Account
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#555555] shrink-0" />
            <span className="text-[#111111] font-semibold truncate whitespace-nowrap">
              {getCurrentViewLabel()}
            </span>
          </nav>

          {/* Devotee Banner Card */}
          <div className="rounded-[14px] bg-[#FFFFFF] border border-[#E5E5E5] shadow-[0_2px_8px_rgba(17,17,17,0.04)] p-4 sm:p-5 mb-5 sm:mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              {/* Left Identity Info */}
              <div className="flex items-center gap-3.5">
                <div className="relative">
                  <div className="w-14 h-14 rounded-[12px] bg-[#FFD21F] border border-[#D9A441] flex items-center justify-center text-[#111111] font-bold text-[18px] sm:text-[20px] font-sans">
                    {isAuthenticated && devotee ? getInitials(devotee.fullName) : "ॐ"}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#166534] rounded-[6px] border-2 border-white flex items-center justify-center text-white">
                    <ShieldCheck className="w-3 h-3" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center flex-wrap gap-2">
                    <h1 className="text-[20px] sm:text-[22px] font-bold font-sans text-[#111111] tracking-[-0.01em]">
                      {isAuthenticated && devotee
                        ? `Hari Om, ${devotee.fullName}`
                        : "Devotee Guest • पावन अतिथि"}
                    </h1>
                    {isAuthenticated && devotee?.isVerified && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[6px] text-[13px] font-semibold bg-[#ECFDF5] text-[#166534] border border-[#166534]/20 whitespace-nowrap">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#166534]" />
                        प्रमाणित यजमान
                      </span>
                    )}
                  </div>

                  <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-1 text-[13px] text-[#555555]">
                    {isAuthenticated && devotee ? (
                      <>
                        <span className="inline-flex items-center gap-1 text-[#C62828] font-semibold whitespace-nowrap">
                          <Flame className="w-3.5 h-3.5 text-[#C62828]" />
                          {devotee.primaryGotra ? `${devotee.primaryGotra} गोत्र` : "Kashyap Gotra"}
                        </span>
                        <span className="text-[#E5E5E5]">•</span>
                        <span className="whitespace-nowrap text-[#111111] font-medium">+91 {devotee.phone}</span>
                        {devotee.kuldevi && (
                          <>
                            <span className="text-[#E5E5E5] hidden md:inline">•</span>
                            <span className="hidden md:inline text-[#555555] whitespace-nowrap font-devanagari">
                              कुलदेवी: {devotee.kuldevi}
                            </span>
                          </>
                        )}
                      </>
                    ) : (
                      <span className="text-[#555555] whitespace-nowrap">
                        Sign in to access your sacred gotra records, past puja videos &amp; orders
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
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[44px] rounded-[10px] text-[14px] font-semibold text-[#111111] bg-[#FFFFFF] hover:bg-[#FAF5EB] border border-[#E5E5E5] hover:border-[#D9A441] transition-colors whitespace-nowrap"
                    title="Sign out of Devotee Account"
                  >
                    <LogOut className="w-4 h-4 text-[#555555]" />
                    <span className="whitespace-nowrap">Logout • प्रस्थान</span>
                  </button>
                ) : (
                  <Link
                    href="/account/login"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-[10px] text-[16px] font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] transition-colors whitespace-nowrap"
                  >
                    <LogIn className="w-4 h-4" />
                    <span className="whitespace-nowrap">Login with OTP</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-[#E5E5E5] mb-5 sm:mb-6 overflow-x-auto no-scrollbar pb-2">
            <nav className="flex space-x-2 sm:space-x-3 min-w-max">
              {navTabs.map((tab) => {
                const isActive = tab.exact
                  ? pathname === tab.href
                  : pathname.startsWith(tab.href);
                const IconComponent = tab.icon;

                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[10px] text-[14px] font-semibold transition-colors whitespace-nowrap border ${
                      isActive
                        ? "bg-[#FFD21F] text-[#111111] border-[#D9A441]"
                        : "bg-[#FFFFFF] hover:bg-[#FAF5EB] text-[#111111] border-[#E5E5E5] hover:border-[#D9A441]"
                    }`}
                  >
                    <IconComponent
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-[#111111]" : "text-[#555555]"
                      }`}
                    />
                    <span className="whitespace-nowrap">{tab.label}</span>
                    <span
                      className={`text-[13px] hidden sm:inline font-devanagari ${
                        isActive ? "text-[#111111]/80 font-medium" : "text-[#555555]"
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
