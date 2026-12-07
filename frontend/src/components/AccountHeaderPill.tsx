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
        title={devotee.fullName}
        aria-label="Account"
        className={`items-center justify-center w-10 h-10 rounded-[10px] border border-[#E5E5E5] bg-[#FFFFFF] hover:border-[#D9A441] hover:bg-[#FFF8DB] transition-colors text-[#111111] ${className}`}
      >
        <User className="w-5 h-5 text-[#111111]" />
      </Link>
    );
  }

  return (
    <Link
      href="/account/login"
      title="Login"
      aria-label="Login"
      className={`items-center justify-center w-10 h-10 rounded-[10px] border border-[#E5E5E5] bg-[#FFFFFF] hover:border-[#D9A441] hover:bg-[#FFF8DB] text-[#111111] transition-colors ${className}`}
    >
      <User className="w-5 h-5 text-[#111111]" />
    </Link>
  );
}
