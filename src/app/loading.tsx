import React from "react";

export default function Loading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#FFF9EF] px-4"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Soft parchment ring */}
        <div className="absolute inset-0 rounded-full border-2 border-[#F1DDBB]" />

        {/* Outer rotating gold arc */}
        <div
          className="absolute inset-0 rounded-full border-[3px] border-t-[#D9A441] border-r-[#E9C46A] border-b-transparent border-l-transparent animate-spin motion-reduce:animate-none"
          style={{ animationDuration: "1.1s" }}
        />

        {/* Inner counter-rotating maroon arc */}
        <div
          className="absolute inset-2.5 rounded-full border-[2.5px] border-b-[#7E0F15] border-l-[#7E0F15]/60 border-t-transparent border-r-transparent animate-spin motion-reduce:animate-none"
          style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
        />

        {/* Center diya medallion */}
        <div className="w-10 h-10 rounded-full bg-[#FBEFD6] border border-[#E3D3B3] shadow-sm flex items-center justify-center text-[#7E0F15]">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
            <path d="M12 2.5C12 2.5 15.5 6.4 15.5 9.2C15.5 11.13 13.93 12.7 12 12.7C10.07 12.7 8.5 11.13 8.5 9.2C8.5 6.4 12 2.5 12 2.5ZM3.5 15C3.5 14.45 3.95 14 4.5 14H19.5C20.05 14 20.5 14.45 20.5 15C20.5 18.6 16.7 21.5 12 21.5C7.3 21.5 3.5 18.6 3.5 15Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
