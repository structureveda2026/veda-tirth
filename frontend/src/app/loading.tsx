import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFFFFF] px-4">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-[#FFF8DB]" />
          <div className="absolute inset-0 rounded-full border-4 border-t-[#C62828] border-r-[#D9A441] border-b-transparent border-l-transparent animate-spin" />
          <span className="text-lg font-bold text-[#C62828] select-none">ॐ</span>
        </div>
        <p className="text-sm font-semibold text-[#555555] tracking-wide">
          Loading sacred details...
        </p>
      </div>
    </div>
  );
}
