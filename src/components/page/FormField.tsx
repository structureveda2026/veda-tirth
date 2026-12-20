import React from "react";

export const inputBaseClass =
  "w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] border border-[#E3D3B3] bg-white text-[15px] text-[#2A1A12] placeholder:text-[#6B5A4A]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893A] focus:border-[#B8893A] transition-colors disabled:opacity-60 disabled:bg-[#FFF9EF]";

export function FormField({
  id,
  label,
  required,
  error,
  hint,
  children,
  className = "",
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className="block text-sm font-semibold text-[#2A1A12]">
        {label}
        {required && <span className="text-[#7E0F15] ml-1" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-[#6B5A4A]">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" aria-live="polite" className="text-xs font-medium text-[#7E0F15]">
          {error}
        </p>
      )}
    </div>
  );
}
