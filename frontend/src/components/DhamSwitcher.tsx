"use client";

import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";

export type DhamId = "all" | "kashi" | "ayodhya" | "vrindavan" | "haridwar";

export interface DhamOption {
  id: Exclude<DhamId, "all">;
  label: string;
  city: string;
  image: string;
  href: string;
}

export const FOUR_DHAMS: DhamOption[] = [
  {
    id: "kashi",
    label: "Kashi",
    city: "Varanasi",
    image: "/hero_kashi_temple.jpg",
    href: "/tirthas/kashi",
  },
  {
    id: "ayodhya",
    label: "Ayodhya",
    city: "Ayodhya Dham",
    image: "/hero_ayodhya_ram_mandir_altar.jpg",
    href: "/tirthas/ayodhya",
  },
  {
    id: "vrindavan",
    label: "Vrindavan",
    city: "Mathura",
    image: "/hero_vrindavan_banke_bihari_altar.jpg",
    href: "/tirthas/vrindavan",
  },
  {
    id: "haridwar",
    label: "Haridwar",
    city: "Uttarakhand",
    image: "/hero_haridwar_ganga_aarti_altar.jpg",
    href: "/tirthas/haridwar",
  },
];

interface DhamSwitcherProps {
  selected?: string;
  onSelect?: (id: string) => void;
  includeAll?: boolean;
  allLabel?: string;
  counts?: Record<string, number>;
  mode?: "filter" | "link";
  className?: string;
}

export default function DhamSwitcher({
  selected = "all",
  onSelect,
  includeAll = true,
  allLabel = "All Dhams",
  counts,
  mode = "filter",
  className = "",
}: DhamSwitcherProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="overflow-x-auto no-scrollbar pr-8">
        <div className="flex items-center gap-2 min-w-max">
          <span className="text-[14px] font-semibold text-[#555555] mr-1 inline-flex items-center gap-1 shrink-0">
            <MapPin className="w-4 h-4 text-[#C62828]" />
            <span>Dham:</span>
          </span>

          {includeAll && mode === "filter" && (
            <button
              type="button"
              onClick={() => onSelect?.("all")}
              className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-[8px] text-[14px] font-semibold transition border whitespace-nowrap cursor-pointer ${
                selected === "all"
                  ? "bg-[#FFD21F] text-[#111111] border-[#D9A441]"
                  : "bg-[#FFFFFF] text-[#111111] hover:bg-[#FFF8DB] border-[#EAEAEA]"
              }`}
            >
              <span>
                {allLabel}
                {counts?.all !== undefined ? ` (${counts.all})` : ""}
              </span>
            </button>
          )}

          {FOUR_DHAMS.map((dham) => {
            const isActive = selected === dham.id;
            const count = counts?.[dham.id];

            if (mode === "link") {
              return (
                <Link
                  key={dham.id}
                  href={dham.href}
                  className={`inline-flex items-center gap-2 pl-2 pr-3.5 py-2 min-h-[40px] rounded-[8px] text-[14px] font-semibold transition border whitespace-nowrap ${
                    isActive
                      ? "bg-[#FFD21F] text-[#111111] border-[#D9A441]"
                      : "bg-[#FFFFFF] text-[#111111] hover:bg-[#FFF8DB] border-[#EAEAEA]"
                  }`}
                >
                  <img
                    src={dham.image}
                    alt={dham.label}
                    className="w-6 h-6 rounded-[4px] object-cover shrink-0 border border-[#EAEAEA]"
                  />
                  <span>{dham.label}</span>
                </Link>
              );
            }

            return (
              <button
                key={dham.id}
                type="button"
                onClick={() => onSelect?.(dham.id)}
                className={`inline-flex items-center gap-2 pl-2 pr-3.5 py-2 min-h-[40px] rounded-[8px] text-[14px] font-semibold transition border whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-[#FFD21F] text-[#111111] border-[#D9A441]"
                    : "bg-[#FFFFFF] text-[#111111] hover:bg-[#FFF8DB] border-[#EAEAEA]"
                }`}
              >
                <img
                  src={dham.image}
                  alt={dham.label}
                  className="w-6 h-6 rounded-[4px] object-cover shrink-0 border border-[#EAEAEA]"
                />
                <span>
                  {dham.label}
                  {count !== undefined ? ` (${count})` : ""}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#FFFFFF] to-transparent md:hidden" />
    </div>
  );
}
