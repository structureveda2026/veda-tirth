import React from "react";

export default function Loading() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-[#FFF9EF] px-4"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-[3px] border-[#E3D3B3] border-t-[#7E0F15] animate-spin motion-reduce:animate-none" />
        <div className="text-center space-y-1">
          <p className="font-veda-serif text-lg font-bold text-[#7E0F15]">VedaTirth</p>
          <p className="text-sm text-[#6B5A4A]">Loading sacred details...</p>
        </div>
      </div>
    </div>
  );
}
