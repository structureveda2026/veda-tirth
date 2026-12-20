"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LogIn, LogOut, Package, User } from "lucide-react";
import { useAccount } from "@/context/AccountContext";

interface AccountHeaderPillProps {
  className?: string;
  compact?: boolean;
}

export default function AccountHeaderPill({
  className = "inline-flex",
  compact = false,
}: AccountHeaderPillProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  let isAuthenticated = false;
  let devotee: ReturnType<typeof useAccount>["devotee"] = null;
  let logout: (() => void) | undefined;
  try {
    const acc = useAccount();
    isAuthenticated = acc.isAuthenticated;
    devotee = acc.devotee;
    logout = acc.logout;
  } catch {
    // Fallback to guest state if rendered outside AccountProvider
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getFirstName = (name?: string) => {
    if (!name) return "Profile";
    return name.trim().split(/\s+/)[0] || "Profile";
  };

  if (isAuthenticated && devotee) {
    return (
      <div ref={menuRef} className={`relative ${className}`}>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Profile menu"
          className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          <User className="w-4 h-4 text-[#7E0F15] shrink-0" />
          {!compact ? (
            <span>{getFirstName(devotee.fullName)}</span>
          ) : (
            <span className="hidden sm:inline">{getFirstName(devotee.fullName)}</span>
          )}
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#7E0F15]/70 transition-transform ${
              menuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-12 w-52 bg-white rounded-xl border border-[#EAEAEA] shadow-lg py-1.5 z-50">
            <div className="px-3.5 py-2 border-b border-[#F2F2F2]">
              <p className="text-xs font-bold text-[#111111] truncate">{devotee.fullName}</p>
              <p className="text-[11px] text-[#555555] truncate">{devotee.phone}</p>
            </div>
            <Link
              href="/account"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-3.5 py-2 text-[13px] font-medium text-[#111111] hover:bg-[#FFF9EF] transition-colors"
            >
              <User className="w-4 h-4 text-[#7E0F15]" />
              <span>My Profile</span>
            </Link>
            <Link
              href="/account/orders"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-3.5 py-2 text-[13px] font-medium text-[#111111] hover:bg-[#FFF9EF] transition-colors"
            >
              <Package className="w-4 h-4 text-[#7E0F15]" />
              <span>My Orders</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                logout?.();
                router.push("/account/login");
              }}
              className="w-full flex items-center gap-2 px-3.5 py-2 text-[13px] font-semibold text-[#C62828] hover:bg-red-50 transition-colors border-t border-[#F2F2F2] mt-1 cursor-pointer text-left"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href="/account/login"
      title="Login"
      aria-label="Login"
      className={`inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] hover:bg-[#FBEFD6] text-[#7E0F15] text-[13px] font-semibold transition-colors whitespace-nowrap ${className}`}
    >
      <LogIn className="w-4 h-4 text-[#7E0F15] shrink-0" />
      <span>Login</span>
    </Link>
  );
}
