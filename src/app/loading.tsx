import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFFDF8] px-4 relative overflow-hidden">
      {/* Subtle sacred golden radial glow */}
      <div className="absolute w-72 h-72 rounded-full bg-[#FFD21F]/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-5">
        {/* Layered sacred spinner */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          {/* Outer soft ring */}
          <div className="absolute inset-0 rounded-full border-2 border-[#D9A441]/25" />
          {/* Outer rotating golden arc */}
          <div
            className="absolute inset-0 rounded-full border-[3px] border-t-[#D9A441] border-r-[#FFD21F] border-b-transparent border-l-transparent animate-spin"
            style={{ animationDuration: "1.1s" }}
          />
          {/* Inner counter-rotating crimson arc */}
          <div
            className="absolute inset-2.5 rounded-full border-[2.5px] border-b-[#C62828] border-l-[#C62828]/60 border-t-transparent border-r-transparent animate-spin"
            style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
          />
          {/* Center Om medallion */}
          <div className="w-10 h-10 rounded-full bg-[#FFF8DB] border border-[#D9A441]/50 shadow-xs flex items-center justify-center">
            <span className="text-xl font-bold text-[#C62828] leading-none select-none">
              ॐ
            </span>
          </div>
        </div>

        {/* Brand & status text */}
        <div className="text-center space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C62828]">
            VedaTirth
          </p>
          <p className="text-sm font-medium text-[#555555]">
            Preparing sacred details...
          </p>
        </div>

        {/* Subtle animated progress bar */}
        <div className="w-36 h-1 rounded-full bg-[#FFF8DB] overflow-hidden border border-[#D9A441]/30">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#D9A441] via-[#FFD21F] to-[#C62828] animate-pulse" />
        </div>
      </div>
    </div>
  );
}
