"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { playTempleBell } from "@/lib/vedicAudio";

export default function DevoteeAccessibilityControl() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  useEffect(() => {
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
        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] text-[13px] sm:text-[13px] font-bold border transition cursor-pointer active:scale-95 ${
          soundEnabled
            ? "bg-amber-500/20 text-amber-200 border-[#D9A441]/60 hover:bg-amber-500/30 shadow-xs"
            : "bg-black/40 text-stone-400 border-stone-600 hover:text-stone-300"
        }`}
        title={soundEnabled ? "Temple Sound Active: Click to Mute" : "Temple Sound Muted: Click to Enable"}
        aria-label="Toggle Temple Bell Sound"
      >
        {soundEnabled ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-[#D9A441] animate-pulse flex-shrink-0" />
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
