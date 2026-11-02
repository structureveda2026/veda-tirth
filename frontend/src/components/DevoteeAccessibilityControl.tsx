"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { playTempleBell } from "@/lib/vedicAudio";

export default function DevoteeAccessibilityControl() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  useEffect(() => {
    // Ensure root zoom and font scaling are completely cleared
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      root.classList.remove("text-scale-normal", "text-scale-large", "text-scale-xlarge");
      (root.style as any).zoom = "";
      root.style.fontSize = "";
      document.body.style.zoom = "";
      localStorage.removeItem("vedatirth_font_size");
    }

    const savedSound = localStorage.getItem("vedatirth_sound");
    if (savedSound !== null) {
      setSoundEnabled(savedSound === "true");
    }
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    localStorage.setItem("vedatirth_sound", String(next));
    if (next) {
      playTempleBell();
    }
  };

  return (
    <div className="inline-flex items-center">
      {/* Temple Sound Toggle Button */}
      <button
        type="button"
        onClick={toggleSound}
        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold border transition cursor-pointer active:scale-95 ${
          soundEnabled
            ? "bg-amber-500/20 text-amber-200 border-[#D4AF37]/60 hover:bg-amber-500/30 shadow-xs"
            : "bg-black/40 text-stone-400 border-stone-600 hover:text-stone-300"
        }`}
        title={soundEnabled ? "Temple Sound Active: Click to Mute" : "Temple Sound Muted: Click to Enable"}
        aria-label="Toggle Temple Bell Sound"
      >
        {soundEnabled ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse flex-shrink-0" />
            <span>मन्दिर ध्वनि ऑन</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
            <span>मन्दिर ध्वनि मूक</span>
          </>
        )}
      </button>
    </div>
  );
}
