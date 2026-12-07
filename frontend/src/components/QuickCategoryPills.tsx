"use client";

import React from "react";
import Link from "next/link";
import { Flame, Sparkles, Package, ArrowRight } from "lucide-react";

const SERVICE_DOORS = [
  {
    label: "Puja",
    desc: "Gotra Sankalp & 1080p video proof",
    icon: Flame,
    iconColor: "text-[#C62828]",
    href: "/all-pujas",
  },
  {
    label: "Chadhava",
    desc: "Direct Mandir offerings from ₹101",
    icon: Sparkles,
    iconColor: "text-[#D9A441]",
    href: "/chadhava",
  },
  {
    label: "Prasad",
    desc: "Vacuum-sealed temple Prasad delivery",
    icon: Package,
    iconColor: "text-[#111111]",
    href: "/prasad",
  },
];

export default function QuickCategoryPills() {
  return (
    <section className="bg-[#FFFFFF] border-b border-[#EAEAEA] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SERVICE_DOORS.map((door) => {
            const Icon = door.icon;
            return (
              <Link
                key={door.href}
                href={door.href}
                className="min-h-[60px] flex items-center justify-between gap-3 px-4 py-3.5 rounded-[12px] bg-[#FFFFFF] hover:bg-[#FFF8DB] border border-[#EAEAEA] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(17,17,17,0.03)] transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-[8px] bg-[#FFF8DB] border border-[#EAEAEA] flex items-center justify-center shrink-0">
                    <Icon className={`w-5 h-5 ${door.iconColor}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[16px] font-semibold text-[#111111]">
                      {door.label}
                    </p>
                    <p className="text-[14px] text-[#555555] truncate">
                      {door.desc}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#111111] group-hover:text-[#E65100] group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
