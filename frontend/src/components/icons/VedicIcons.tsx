import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number;
}

// 1. Lord Shiva's Sacred Trishul (Trident)
export function TrishulIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* Central spike */}
      <path d="M12 2v20" />
      <path d="M10 4l2-2 2 2" />
      {/* Left prong */}
      <path d="M6 7c0 4 3 6 6 6" />
      <path d="M4 8l2-2 2 2" />
      {/* Right prong */}
      <path d="M18 7c0 4-3 6-6 6" />
      <path d="M16 8l2-2 2 2" />
      {/* Crossbar */}
      <path d="M9 14h6" />
      <circle cx="12" cy="14" r="1.5" fill="currentColor" />
    </svg>
  );
}

// 2. Prabhu Shri Ram's Sacred Bow & Arrow (Dhanush Baan)
export function BowArrowIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* Curved Bow */}
      <path d="M4 4c9 0 16 7 16 16" />
      {/* Bow string */}
      <path d="M4 4l16 16" strokeDasharray="2 2" />
      {/* Arrow shaft */}
      <path d="M7 17L19 5" />
      {/* Arrowhead */}
      <path d="M14 5h5v5" />
      {/* Fletching */}
      <path d="M6 18l2 2" />
      <path d="M5 15l4 4" />
    </svg>
  );
}

// 3. Shri Krishna / Vrindavan Peacock Feather (Mayur Pankh)
export function PeacockFeatherIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* Feather central spine */}
      <path d="M4 20C8 17 14 11 19 4" />
      {/* Outer eye oval */}
      <ellipse cx="15.5" cy="8.5" rx="4.5" ry="3.5" transform="rotate(-45 15.5 8.5)" />
      {/* Inner pupil */}
      <circle cx="15.5" cy="8.5" r="1.5" fill="currentColor" />
      {/* Soft feather barbs */}
      <path d="M10 13c-2-.5-4 0-5 1" />
      <path d="M12 11c-2-1-4-.5-5 0" />
      <path d="M14 9c-1-2-3-2-4-1" />
      <path d="M16 11c1 2 2 3 4 3" />
      <path d="M18 9c2 1 3 1 4 0" />
    </svg>
  );
}

// 4. Hanuman Garhi Sacred Flag / Dhwaja
export function BajrangFlagIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* Flag pole */}
      <path d="M5 2v20" />
      <circle cx="5" cy="2" r="1.2" fill="currentColor" />
      {/* Double triangular temple dhwaja */}
      <path d="M5 3l14 5-14 5z" fill="currentColor" fillOpacity="0.15" />
      <path d="M5 3l14 5-14 5" />
      <path d="M5 8l10 3.5-10 3.5" />
    </svg>
  );
}

// 5. Maa Annapurna Sacred Grain / Akshat
export function AnnapurnaGrainIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* Central stem */}
      <path d="M3 21c4-4 8-10 9-18" />
      {/* Grains left & right */}
      <path d="M10 5c2 0 3 2 1 3-2 1-3-1-1-3z" fill="currentColor" fillOpacity="0.2" />
      <path d="M14 6c0 2-2 3-3 1-1-2 1-3 3-1z" fill="currentColor" fillOpacity="0.2" />
      <path d="M8 9c2 0 3 2 1 3-2 1-3-1-1-3z" fill="currentColor" fillOpacity="0.2" />
      <path d="M12 10c0 2-2 3-3 1-1-2 1-3 3-1z" fill="currentColor" fillOpacity="0.2" />
      <path d="M6 13c2 0 3 2 1 3-2 1-3-1-1-3z" fill="currentColor" fillOpacity="0.2" />
      <path d="M10 14c0 2-2 3-3 1-1-2 1-3 3-1z" fill="currentColor" fillOpacity="0.2" />
    </svg>
  );
}

// 6. Sacred Diya (Oil Lamp with Flame)
export function DiyaIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* Diya Base */}
      <path d="M3 13c0 4.5 4 7 9 7s9-2.5 9-7H3z" fill="currentColor" fillOpacity="0.15" />
      <path d="M3 13h18" />
      {/* Diya Stand */}
      <path d="M8 20h8" />
      {/* Sacred Flame */}
      <path
        d="M12 2c.8 1.5 2.5 3.5 2.5 5.5a2.5 2.5 0 0 1-5 0C9.5 5.5 11.2 3.5 12 2z"
        fill="currentColor"
      />
    </svg>
  );
}

// 7. Sacred Kalash with Coconut and Mango Leaves
export function KalashIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* Pot Body */}
      <path d="M6 11c-2 2-2 5 0 7s8 3 12 0 2-5 0-7" />
      <path d="M7 11h10" />
      <path d="M8 9h8" />
      {/* Neck */}
      <path d="M8 9v2M16 9v2" />
      {/* Base */}
      <path d="M9 19h6" />
      {/* Mango leaves */}
      <path d="M8 9C7 6 5 6 4 7c1 2 3 2 4 2z" />
      <path d="M16 9c1-3 3-3 4-2-1 2-3 2-4 2z" />
      {/* Coconut on top */}
      <path d="M9.5 9C9.5 6 12 3 12 3s2.5 3 2.5 6" />
      {/* Sacred Swastik / Tilak line on pot */}
      <path d="M12 13v4M10 15h4" />
    </svg>
  );
}

// 8. Sacred Temple Lotus (Kamal)
export function LotusIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* Central Petal */}
      <path d="M12 4c-2 4-2 9 0 13 2-4 2-9 0-13z" fill="currentColor" fillOpacity="0.2" />
      {/* Left Petal */}
      <path d="M12 17C8 16 4 12 5 7c3 2 6 5 7 10z" />
      {/* Right Petal */}
      <path d="M12 17c4-1 8-5 7-10-3 2-6 5-7 10z" />
      {/* Base water ripple */}
      <path d="M4 20c4-1 12-1 16 0" />
    </svg>
  );
}

// 9. Sacred Mandir Ghanta / Bell
export function TempleBellIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      <path d="M12 2v2" />
      <circle cx="12" cy="13" r="1.5" fill="currentColor" />
    </svg>
  );
}

// 10. Sacred Shankha (Conch Shell)
export function ShankhIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      <path d="M19 12c1-4-1-8-5-9-5-1-9 2-10 6-1 5 1 9 4 11 3 2 7 1 9-2" />
      <path d="M13 3c0 4-2 7-5 9" />
      <path d="M16 6c0 3-1 6-4 8" />
      <path d="M8 19c-2 0-3-1-3-3 0-1 .5-2 1.5-2.5" />
    </svg>
  );
}

// 11. Sacred Om Symbol
export function OmIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* 3 loop */}
      <path d="M8 8c1-2 3-2 4 0 1 2 0 4-2 4 3 0 4 3 3 5s-3 3-5 2" />
      {/* Back tail */}
      <path d="M10 12c3 0 6 2 6 5s-2 4-4 4" />
      {/* Top right curve */}
      <path d="M14 7c2-1 4 0 5 2" />
      {/* Crescent & Bindu */}
      <path d="M14 4c2 0 3.5 1 4 2" />
      <circle cx="17" cy="3" r="0.8" fill="currentColor" />
    </svg>
  );
}

// 12. Sacred Temple Mandir Shikhara
export function MandirIcon({ className = "w-4 h-4", size, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width={size}
      height={size}
      {...props}
    >
      {/* Shikhara Spire */}
      <path d="M12 2l-6 8h12z" fill="currentColor" fillOpacity="0.1" />
      <path d="M12 2v2" />
      <path d="M12 2l2-1" />
      {/* Mandir Hall Pillars */}
      <path d="M6 10v10" />
      <path d="M18 10v10" />
      <path d="M10 10v10" />
      <path d="M14 10v10" />
      {/* Steps / Plinth */}
      <path d="M4 20h16" />
      <path d="M2 22h20" />
      {/* Inner Sanctum Arch */}
      <path d="M10 20v-4a2 2 0 0 1 4 0v4" />
    </svg>
  );
}
