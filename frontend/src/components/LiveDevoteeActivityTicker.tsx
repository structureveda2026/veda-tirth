"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, X, Sparkles, MapPin } from "lucide-react";
import { DiyaIcon } from "@/components/icons/VedicIcons";

const RECENT_DEVOTEE_ACTIVITIES = [
  {
    devotee: "Smt. Pushpa & Rameshwar Sharma",
    city: "Jaipur, Rajasthan",
    action: "consecrated Kashi Vishwanath Mahaprasad",
    time: "2 mins ago",
    badge: "Kashi Dham",
  },
  {
    devotee: "Pandit Anand & Family",
    city: "Bengaluru, Karnataka",
    action: "booked Maha Rudrabhishek Puja with Sankalp",
    time: "Just now",
    badge: "Live Puja",
  },
  {
    devotee: "Meenakshi & Sundaram Iyer",
    city: "Chennai, Tamil Nadu",
    action: "ordered Ayodhya Ram Lalla Mahaprasad Box",
    time: "4 mins ago",
    badge: "Ram Janmabhoomi",
  },
  {
    devotee: "Suresh Chandra Aggarwal",
    city: "Delhi NCR",
    action: "dedicated Banke Bihari Chhappan Bhog Seva",
    time: "7 mins ago",
    badge: "Vrindavan Dham",
  },
  {
    devotee: "Dr. Arvind Narayan Joshi",
    city: "Pune, Maharashtra",
    action: "received Consecrated Gangajal & Raksha Sutra",
    time: "11 mins ago",
    badge: "Express Dispatch",
  },
];

export default function LiveDevoteeActivityTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    const interval = setInterval(() => {
      // Fade out, switch, fade in
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % RECENT_DEVOTEE_ACTIVITIES.length);
        setIsVisible(true);
      }, 500);
    }, 7000);

    return () => clearInterval(interval);
  }, [isDismissed]);

  if (isDismissed) return null;

  const current = RECENT_DEVOTEE_ACTIVITIES[currentIndex];

  return (
    <div
      aria-live="polite"
      className={`fixed bottom-20 sm:bottom-6 left-3 sm:left-6 z-40 max-w-[340px] sm:max-w-sm transition-all duration-500 ease-out pointer-events-auto ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      <div className="relative bg-gradient-to-br from-[#2A0606]/95 via-[#3D0A0A]/95 to-[#240505]/95 backdrop-blur-md text-white p-3.5 rounded-2xl border-2 border-[#D4AF37]/60 shadow-2xl flex items-start gap-3">
        {/* Sacred Diya / Avatar Glow */}
        <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#E65100] to-[#D4AF37] flex items-center justify-center flex-shrink-0 shadow-md ring-2 ring-[#D4AF37]/40">
          <DiyaIcon className="w-4.5 h-4.5 text-white animate-pulse" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 pr-4">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-bold text-amber-200 text-xs truncate max-w-[190px]">
              {current.devotee}
            </span>
            <span className="text-[10px] bg-[#D4AF37]/20 text-amber-300 px-1.5 py-0.2 rounded font-semibold border border-[#D4AF37]/40">
              {current.badge}
            </span>
          </div>

          <p className="text-[11px] text-stone-200 leading-snug mt-0.5">
            {current.action}
          </p>

          <div className="flex items-center gap-2 mt-1.5 text-[10px] text-amber-300/80">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5 text-[#E65100]" />
              {current.city}
            </span>
            <span>•</span>
            <span className="text-stone-300">{current.time}</span>
            <span className="inline-flex items-center gap-0.5 text-emerald-400 font-semibold ml-auto">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Mandir Verified
            </span>
          </div>
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          className="absolute top-2 right-2 text-stone-400 hover:text-white p-1 rounded-full transition cursor-pointer"
          title="Dismiss activity ticker"
          aria-label="Dismiss activity notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
