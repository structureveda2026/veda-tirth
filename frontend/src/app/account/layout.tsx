"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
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

      <main className="flex-1 w-full pb-20 md:pb-12 bg-[#FFFFFF] overflow-x-hidden">
        {/* Top Ribbon */}
        <div className="w-full bg-[#FFF8DB] text-[#111111] text-[14px] py-2 px-3 border-b border-[#EAEAEA]">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 min-w-0">
            <span className="flex items-center gap-1.5 font-devanagari truncate text-[#111111]">
              ॥ ॐ श्री विष्णवे नमः • भक्तजन सेवा ॥
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[14px] text-[#555555] font-medium shrink-0">
              <Sparkles className="w-4 h-4 text-[#D9A441]" />
              100% Mandir Verified
            </span>
          </div>
        </div>

        {/* Content Container */}
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 sm:py-6 min-w-0">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[14px] text-[#555555] mb-4 min-w-0 overflow-hidden">
            <Link href="/" className="hover:text-[#C62828] transition-colors whitespace-nowrap">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#555555] shrink-0" />
            <Link href="/account" className="hover:text-[#C62828] transition-colors whitespace-nowrap">
              Mera Account
            </Link>
            <ChevronRight className="w-4 h-4 text-[#555555] shrink-0" />
            <span className="text-[#111111] font-semibold truncate">
              {getCurrentViewLabel()}
            </span>
          </nav>

          {/* Devotee Banner Card */}
          <div className="rounded-[12px] bg-[#FFFFFF] border border-[#EAEAEA] shadow-[0_2px_8px_rgba(17,17,17,0.04)] p-4 sm:p-5 mb-5 sm:mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 min-w-0">
              {/* Left Identity Info */}
              <div className="flex items-center gap-3.5 min-w-0 flex-1 w-full">
                <div className="relative shrink-0">
                  <div className="w-14 h-14 rounded-[12px] bg-[#FFD21F] border border-[#EAEAEA] flex items-center justify-center text-[#111111] font-bold text-[18px] sm:text-[20px] font-sans">
                    {isAuthenticated && devotee ? getInitials(devotee.fullName) : "ॐ"}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#166534] rounded-[6px] border-2 border-white flex items-center justify-center text-white">
                    <ShieldCheck className="w-3 h-3" />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center flex-wrap gap-2">
                    <h1 className="text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] font-bold font-sans text-[#111111] tracking-[-0.01em] truncate">
                      {isAuthenticated && devotee ? `Mera Account` : "Mera Account"}
                    </h1>
                    {isAuthenticated && devotee?.isVerified && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[6px] text-[12px] leading-[18px] font-semibold bg-[#ECFDF5] text-[#166534] border border-[#166534]/20 whitespace-nowrap">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#166534]" />
                        Verified
                      </span>
                    )}
                  </div>

                  <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-1 text-[14px] text-[#555555] min-w-0">
                    {isAuthenticated && devotee ? (
                      <>
                        <span className="font-semibold text-[#111111]">{devotee.fullName}</span>
                        <span className="text-[#EAEAEA]">•</span>
                        <span className="inline-flex items-center gap-1 text-[#C62828] font-semibold">
                          <Flame className="w-3.5 h-3.5 text-[#C62828]" />
                          {devotee.primaryGotra ? `${devotee.primaryGotra} गोत्र` : "Kashyap Gotra"}
                        </span>
                        <span className="text-[#EAEAEA]">•</span>
                        <span className="text-[#111111] font-medium">+91 {devotee.phone}</span>
                      </>
                    ) : (
                      <span className="text-[#555555]">
                        Sign in to access your gotra records, puja videos &amp; orders
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Action Button */}
              <div className="flex items-center gap-2 self-stretch sm:self-center justify-end shrink-0">
                {isAuthenticated ? (
                  <button
                    onClick={logout}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[44px] rounded-[10px] text-[14px] font-semibold text-[#111111] bg-[#FFFFFF] hover:bg-[#FFF8DB] border border-[#111111] transition-colors whitespace-nowrap"
                    title="Sign out of Devotee Account"
                  >
                    <LogOut className="w-4 h-4 text-[#111111]" />
                    <span>Logout</span>
                  </button>
                ) : (
                  <Link
                    href="/account/login"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-[10px] text-[16px] font-semibold text-[#111111] bg-[#FFD21F] hover:bg-[#D9A441] transition-colors whitespace-nowrap"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Login</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Tab Navigation (overflow-x-auto wrapper prevents 390px overflow) */}
          <div className="w-full max-w-full border-b border-[#EAEAEA] mb-5 sm:mb-6 overflow-x-auto no-scrollbar pb-2">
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
                        : "bg-[#FFFFFF] hover:bg-[#FFF8DB] text-[#111111] border-[#EAEAEA]"
                    }`}
                  >
                    <IconComponent
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-[#111111]" : "text-[#555555]"
                      }`}
                    />
                    <span className="whitespace-nowrap">{tab.label}</span>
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
