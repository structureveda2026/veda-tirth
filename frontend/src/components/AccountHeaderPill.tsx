"use client";

import React from "react";
import Link from "next/link";
import { User, ShieldCheck, Sparkles } from "lucide-react";
import { useAccount } from "@/context/AccountContext";

interface AccountHeaderPillProps {
  className?: string;
  compact?: boolean;
}

export default function AccountHeaderPill({ className = "inline-flex", compact = false }: AccountHeaderPillProps) {
  let isAuthenticated = false;
  let devotee: ReturnType<typeof useAccount>["devotee"] = null;
  try {
    const acc = useAccount();
    isAuthenticated = acc.isAuthenticated;
    devotee = acc.devotee;
  } catch {
    // Fallback to guest state if rendered outside AccountProvider
  }

  const getInitials = (name?: string) => {
    if (!name) return "ॐ";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  };

  if (isAuthenticated && devotee) {
    return (
      <Link
        href="/account"
        title="Devotee Sacred Account & Orders"
        className={`group items-center gap-2 px-3 py-1.5 rounded-full border border-[#D4AF37]/50 bg-gradient-to-r from-[#FFFDF9] via-[#FAF4E6] to-[#FFF8E7] hover:border-[#D4AF37] hover:shadow-md transition-all whitespace-nowrap text-[#5C1D11] ${className}`}
      >
        <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#7A1B1B] to-[#B33925] text-amber-200 flex items-center justify-center text-[11px] font-bold shadow-inner font-serif">
          {getInitials(devotee.fullName)}
        </span>
        <div className="flex flex-col text-left leading-tight">
          <div className="flex items-center gap-1">
            <span className="text-xs font-semibold text-[#3D140C] group-hover:text-[#B33925] transition-colors whitespace-nowrap">
              {compact ? devotee.fullName.split(" ")[0] : devotee.fullName}
            </span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-label="Verified Devotee" />
          </div>
          {!compact && (
            <span className="text-[10px] text-amber-800/80 font-medium whitespace-nowrap">
              {devotee.primaryGotra ? `${devotee.primaryGotra} गोत्र` : "Devotee"}
            </span>
          )}
        </div>
      </Link>
    );
  }

  return (
    <Link
      href="/account/login"
      title="Devotee Login & Register"
      className={`group items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-amber-300/80 bg-white hover:bg-amber-50 hover:border-amber-400 text-[#5C1D11] hover:text-[#7A1B1B] transition-all whitespace-nowrap shadow-xs text-xs font-semibold ${className}`}
    >
      <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 group-hover:scale-105 transition-transform">
        <User className="w-3 h-3" />
      </span>
      <span className="whitespace-nowrap">{compact ? "Profile" : "Devotee Profile"}</span>
    </Link>
  );
}
