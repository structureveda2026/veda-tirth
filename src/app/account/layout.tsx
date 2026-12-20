"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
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
    { href: "/account/family-gotra", label: "Family & Gotra", icon: Users, exact: false },
    { href: "/account/addresses", label: "Addresses", icon: MapPin, exact: false },
  ];

  const getCurrentViewLabel = () => {
    if (pathname === "/account") return "Overview";
    if (pathname.startsWith("/account/orders")) return "Orders & Videos";
    if (pathname.startsWith("/account/family-gotra")) return "Family & Gotra";
    if (pathname.startsWith("/account/addresses")) return "Saved Addresses";
    if (pathname.startsWith("/account/login")) return "Login";
    return "Account";
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#2A1A12]">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 w-full pb-16 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "My Account", href: "/account" },
              { label: getCurrentViewLabel() },
            ]}
            className="mb-5"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Desktop Sidebar */}
            {isAuthenticated && devotee && !pathname.startsWith("/account/login") && (
              <aside className="lg:col-span-3 space-y-4">
                <div className="rounded-[16px] border border-[#E3D3B3] bg-white p-5 space-y-3">
                  <div>
                    <p className="font-veda-serif text-lg font-bold text-[#7E0F15] truncate">
                      {devotee.fullName}
                    </p>
                    <p className="text-xs text-[#6B5A4A] truncate">{devotee.phone}</p>
                    {devotee.primaryGotra && (
                      <p className="text-xs font-semibold text-[#B8893A] mt-1">
                        Gotra: {devotee.primaryGotra}
                      </p>
                    )}
                  </div>

                  <nav aria-label="Account sections" className="hidden lg:flex flex-col gap-1 pt-2 border-t border-[#F1DDBB]">
                    {navTabs.map((tab) => {
                      const active = tab.exact
                        ? pathname === tab.href
                        : pathname.startsWith(tab.href);
                      const Icon = tab.icon;
                      return (
                        <Link
                          key={tab.href}
                          href={tab.href}
                          className={`min-h-[44px] px-3.5 rounded-[10px] flex items-center gap-2.5 text-sm font-semibold transition-colors ${
                            active
                              ? "bg-[#7E0F15] text-white"
                              : "text-[#2A1A12] hover:bg-[#FBEFD6]"
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{tab.label}</span>
                        </Link>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        router.push("/account/login");
                      }}
                      className="min-h-[44px] px-3.5 rounded-[10px] flex items-center gap-2.5 text-sm font-semibold text-[#7E0F15] hover:bg-[#FEF2F2] transition-colors mt-2 border-t border-[#F1DDBB] pt-2 text-left"
                    >
                      <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Logout</span>
                    </button>
                  </nav>
                </div>

                {/* Mobile Tabs */}
                <nav
                  aria-label="Account sections mobile"
                  className="lg:hidden flex items-center gap-2 overflow-x-auto veda-noscroll pb-1"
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
                        className={`min-h-[40px] px-3.5 rounded-full border text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                          active
                            ? "bg-[#7E0F15] text-white border-[#7E0F15]"
                            : "bg-white text-[#2A1A12] border-[#E3D3B3]"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </aside>
            )}

            <div
              className={
                isAuthenticated && devotee && !pathname.startsWith("/account/login")
                  ? "lg:col-span-9 min-w-0"
                  : "lg:col-span-12 min-w-0"
              }
            >
              {!isLoaded ? (
                <div className="rounded-[16px] border border-[#E3D3B3] bg-white p-8 animate-pulse motion-reduce:animate-none">
                  <div className="h-6 w-48 bg-[#FBEFD6] rounded mb-3" />
                  <div className="h-4 w-72 bg-[#F1DDBB] rounded" />
                </div>
              ) : !isAuthenticated && !pathname.startsWith("/account/login") ? (
                <div className="max-w-md mx-auto rounded-[16px] border border-[#E3D3B3] bg-white p-8 text-center space-y-4">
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
          </div>
        </div>
      </main>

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
