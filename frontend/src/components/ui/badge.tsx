import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#D4AF37] text-[#480D0D] border border-[#B8860B] shadow-xs",
        luxury:
          "bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#3D0A0A] font-extrabold shadow-sm",
        kumkum:
          "bg-[#7A1B1B] text-amber-100 border border-[#D4AF37]/50 shadow-xs",
        tulsi:
          "bg-emerald-100 text-emerald-900 border border-emerald-300 font-semibold",
        sanctum:
          "bg-teal-50 text-teal-900 border border-teal-300 font-semibold",
        outline:
          "border border-[#D4AF37] text-[#7A1B1B] bg-white/80",
        saffron:
          "bg-orange-100 text-[#BF360C] border border-orange-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
