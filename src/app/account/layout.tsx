"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Headphones,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPin,
  Package,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import VedicFooter from "@/components/VedicFooter";
import CartDrawer from "@/components/CartDrawer";
import { HelpBand } from "@/components/home/HomeSections";
import { AccountProvider, useAccount } from "@/context/AccountContext";
import { Breadcrumbs } from "@/components/page";

function AccountLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, isLoaded, devotee, logout } = useAccount();

  useEffect(() => {
    if (isLoaded && !isAuthenticated && !pathname.startsWith("/account/login")) {
      router.replace("/account/login");
    }
  }, [isLoaded, isAuthenticated, pathname, router]);

  const navTabs = [
    { href: "/account", label: "Overview", icon: LayoutDashboard, exact: true },
    { href: "/account/orders", label: "Orders & Videos", icon: Package, exact: false },
    { href: "/account/addresses", label: "Address Book", icon: MapPin, exact: false },
    { href: "/account/family-gotra", label: "Family & Gotra", icon: Users, exact: false },
    { href: "/account/support", label: "Support", icon: Headphones, exact: false },
  ];

  const getCurrentViewLabel = () => {
    if (pathname === "/account") return "Overview";
    if (pathname.startsWith("/account/orders")) return "Orders & Videos";
    if (pathname.startsWith("/account/family-gotra")) return "Family & Gotra";
    if (pathname.startsWith("/account/addresses")) return "Address Book";
    if (pathname.startsWith("/account/support")) return "Support";
    if (pathname.startsWith("/account/login")) return "Login";
    return "Account";
  };

  const isAuthDashboard = isAuthenticated && devotee && !pathname.startsWith("/account/login");

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF6E8] text-[#2A1A12]">
      <Navbar />
      <CartDrawer />

      {/* Reference-style Account Hero + Tab Bar */}
      {isAuthDashboard && (
        <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#FBEBD3] via-[#FCEFDB] to-[#F8E2C2] border-b border-[#EBD7B0]">
          <div className="hidden md:block absolute inset-0 -z-10" aria-hidden="true">
            <img
              src="/hero_kashi_ghat_sunset.jpg"
              alt=""
              className="absolute inset-y-0 right-0 h-full w-[60%] object-cover object-center [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.55)_25%,black_55%)]"
            />
          </div>

          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-5 pb-6 sm:pt-7 sm:pb-7">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "My Account", href: "/account" },
                ...(pathname !== "/account" ? [{ label: getCurrentViewLabel() }] : []),
              ]}
              className="mb-3"
            />

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-veda-serif text-[30px] sm:text-[40px] font-bold text-[#7E0F15] leading-tight">
                  My Account
                </h1>
                <p className="mt-1 text-base sm:text-lg font-semibold text-[#2A1A12]">
                  Welcome back, {devotee.fullName}!
                </p>
                <p className="text-sm text-[#5A4634]">
                  Manage your pujas, orders and profile all in one place.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  logout();
                  router.push("/account/login");
                }}
                className="self-start sm:self-auto min-h-[40px] px-4 rounded-full border border-[#7E0F15]/30 bg-[#FFFBF3]/90 hover:bg-white text-[#7E0F15] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>

            {/* Horizontal Navigation Tabs */}
            <nav
              aria-label="Account sections"
              className="mt-5 flex items-center gap-2 overflow-x-auto veda-noscroll pb-1"
            >
              {navTabs.map((tab) => {
                const active = tab.exact
                  ? pathname === tab.href
                  : pathname.startsWith(tab.href);
                const Icon = tab.icon;
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className={`min-h-[42px] px-4 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-all ${
                      active
                        ? "bg-[#7E0F15] text-white border-[#7E0F15] shadow-[0_4px_12px_rgba(126,15,21,0.22)]"
                        : "bg-[#FFFBF3]/95 text-[#2A1A12] border-[#E7CCA0] hover:border-[#D9A441] hover:bg-white"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </section>
      )}

      <main className="flex-1 w-full pb-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-6 md:py-8">
          {!isAuthDashboard && (
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "My Account", href: "/account" },
                { label: getCurrentViewLabel() },
              ]}
              className="mb-5"
            />
          )}

          {!isLoaded ? (
            <div className="rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-8 animate-pulse motion-reduce:animate-none">
              <div className="h-6 w-48 bg-[#FBEFD6] rounded mb-3" />
              <div className="h-4 w-72 bg-[#F1DDBB] rounded" />
            </div>
          ) : !isAuthenticated && !pathname.startsWith("/account/login") ? (
            <div className="max-w-md mx-auto rounded-xl border border-[#EBD7B0] bg-[#FFFBF3] p-8 text-center space-y-4">
              <h1 className="font-veda-serif text-2xl font-bold text-[#7E0F15]">
                Sign in to Your Account
              </h1>
              <p className="text-sm text-[#6B5A4A]">
                Redirecting to the devotee login page...
              </p>
              <Link
                href="/account/login"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#7E0F15] text-white text-sm font-semibold"
              >
                <LogIn className="w-4 h-4" />
                <span>Go to Login</span>
              </Link>
            </div>
          ) : (
            children
          )}
        </div>
      </main>

      <HelpBand
        title="Need Assistance? We are here to help!"
        subtitle="Chat with us on WhatsApp for any queries or support."
      />

      <VedicFooter />
    </div>
  );
}

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <AccountProvider>
      <AccountLayoutInner>{children}</AccountLayoutInner>
    </AccountProvider>
  );
}
