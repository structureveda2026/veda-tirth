import React from "react";

interface VedaLoaderProps {
  /** Optional status message shown below the loader. */
  label?: string;
  /** Subtle Devanagari or secondary line shown under the label. */
  sublabel?: string;
  /** Renders as a full-screen parchment splash when true. */
  fullPage?: boolean;
  /** Visual size of the medallion loader. */
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "w-12 h-12", inner: "inset-1.5", core: "w-6 h-6", icon: "w-3.5 h-3.5" },
  md: { box: "w-16 h-16", inner: "inset-2", core: "w-8 h-8", icon: "w-4 h-4" },
  lg: { box: "w-20 h-20", inner: "inset-2.5", core: "w-10 h-10", icon: "w-5 h-5" },
} as const;

export default function VedaLoader({
  label,
  sublabel,
  fullPage = false,
  size = "lg",
  className = "",
}: VedaLoaderProps) {
  const s = SIZE_MAP[size];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label || "Loading"}
      className={`flex flex-col items-center justify-center text-center px-4 ${
        fullPage ? "min-h-screen bg-[#FFF8EC]" : "py-10"
      } ${className}`}
    >
      <div className={`relative ${s.box} flex items-center justify-center`}>
        {/* Ambient golden glow */}
        <div
          aria-hidden="true"
          className="absolute -inset-2 rounded-full bg-[#D9A441]/15 blur-md animate-pulse motion-reduce:animate-none"
        />

        {/* Delicate dotted mandala halo */}
        <svg
          viewBox="0 0 80 80"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full text-[#D9A441]/55 animate-spin motion-reduce:animate-none"
          style={{ animationDuration: "10s" }}
        >
          <circle
            cx="40"
            cy="40"
            r="37"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="2 6"
            strokeLinecap="round"
          />
        </svg>

        {/* Outer smooth gold sweep */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-[2.5px] border-t-[#D9A441] border-r-[#E9C46A]/80 border-b-transparent border-l-transparent animate-spin motion-reduce:animate-none"
          style={{ animationDuration: "0.95s" }}
        />

        {/* Inner counter-rotating maroon arc */}
        <div
          aria-hidden="true"
          className={`absolute ${s.inner} rounded-full border-[2.5px] border-b-[#7E0F15] border-l-[#7E0F15]/60 border-t-transparent border-r-transparent animate-spin motion-reduce:animate-none`}
          style={{ animationDirection: "reverse", animationDuration: "1.35s" }}
        />

        {/* Sacred Diya medallion */}
        <div
          className={`relative ${s.core} rounded-full bg-gradient-to-b from-[#FFFDF8] to-[#FBEFD6] border border-[#E3D3B3] shadow-[0_4px_14px_rgba(126,15,21,0.12)] flex items-center justify-center text-[#7E0F15]`}
        >
          <svg viewBox="0 0 24 24" className={s.icon} fill="currentColor" aria-hidden="true">
            <path d="M12 2.5C12 2.5 15.5 6.4 15.5 9.2C15.5 11.13 13.93 12.7 12 12.7C10.07 12.7 8.5 11.13 8.5 9.2C8.5 6.4 12 2.5 12 2.5ZM3.5 15C3.5 14.45 3.95 14 4.5 14H19.5C20.05 14 20.5 14.45 20.5 15C20.5 18.6 16.7 21.5 12 21.5C7.3 21.5 3.5 18.6 3.5 15Z" />
          </svg>
        </div>
      </div>

      {label && (
        <p className="mt-4 font-veda-serif text-base sm:text-lg font-bold text-[#7E0F15]">
          {label}
        </p>
      )}
      {sublabel && (
        <p className="mt-1 text-xs sm:text-sm text-[#5A4634] max-w-xs">
          {sublabel}
        </p>
      )}
    </div>
  );
}
