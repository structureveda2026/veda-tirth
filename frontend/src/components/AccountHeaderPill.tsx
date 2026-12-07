"use client";

import React from "react";
import Link from "next/link";
import { User, ShieldCheck } from "lucide-react";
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
        className={`group items-center gap-2 px-3 py-1.5 min-h-[42px] sm:min-h-[44px] rounded-[10px] border border-[#EAEAEA] bg-[#FFFFFF] hover:border-[#D9A441] hover:bg-[#FFF8DB] transition-colors whitespace-nowrap text-[#111111] ${className}`}
      >
        <span className="w-7 h-7 rounded-[8px] bg-[#FFD21F] text-[#111111] flex items-center justify-center text-[14px] font-bold">
          {getInitials(devotee.fullName)}
        </span>
        <div className="flex flex-col text-left leading-tight">
          <div className="flex items-center gap-1">
            <span className="text-[14px] font-semibold text-[#111111] whitespace-nowrap">
              {compact ? devotee.fullName.split(" ")[0] : devotee.fullName}
            </span>
            <ShieldCheck className="w-4 h-4 text-[#166534] shrink-0" aria-label="Verified Devotee" />
          </div>
          {!compact && (
            <span className="text-[12px] leading-[18px] text-[#555555] font-medium whitespace-nowrap font-devanagari">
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
      className={`group items-center gap-2 px-3 py-1.5 min-h-[42px] sm:min-h-[44px] rounded-[10px] border border-[#EAEAEA] bg-[#FFFFFF] hover:border-[#D9A441] hover:bg-[#FFF8DB] text-[#111111] transition-colors whitespace-nowrap text-[14px] font-semibold ${className}`}
    >
      <span className="w-6 h-6 rounded-[6px] bg-[#FFD21F] flex items-center justify-center text-[#111111]">
        <User className="w-3.5 h-3.5" />
      </span>
      <span className="whitespace-nowrap">{compact ? "Profile" : "Devotee Profile"}</span>
    </Link>
  );
}
