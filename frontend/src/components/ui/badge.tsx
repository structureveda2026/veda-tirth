import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-0.5 text-[12px] leading-[18px] font-semibold transition-colors select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#FFD21F] text-[#111111]",
        brand:
          "bg-[#FFD21F] text-[#111111]",
        premium:
          "bg-[#D9A441] text-[#111111]",
        luxury:
          "bg-[#D9A441] text-[#111111]",
        spiritual:
          "bg-[#C62828] text-white",
        kumkum:
          "bg-[#C62828] text-white",
        tulsi:
          "bg-[#ECFDF5] text-[#166534] border border-[#166534]/20",
        success:
          "bg-[#ECFDF5] text-[#166534] border border-[#166534]/20",
        sanctum:
          "bg-[#FFFFFF] text-[#111111] border border-[#E5E5E5]",
        outline:
          "border border-[#111111] text-[#111111] bg-[#FFFFFF]",
        saffron:
          "bg-[#FFD21F] text-[#111111]",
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
