import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-xs sm:text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:pointer-events-none disabled:opacity-50 active:scale-98 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#E65100] to-[#FF6F00] text-white hover:from-[#BF360C] hover:to-[#E65100] shadow-md shadow-orange-950/20 border border-[#D4AF37]/50",
        luxury:
          "btn-gold-luxury text-white ring-1 ring-[#D4AF37]/60 shadow-lg shadow-orange-900/25",
        maroon:
          "bg-gradient-to-r from-[#7A1B1B] via-[#8B0000] to-[#7A1B1B] text-amber-100 hover:brightness-110 border-2 border-[#D4AF37] shadow-md",
        secondary:
          "bg-amber-100/90 text-[#7A1B1B] hover:bg-amber-200 border border-amber-300 shadow-xs",
        outline:
          "border-2 border-[#D4AF37] bg-white hover:bg-amber-50/80 text-[#7A1B1B] shadow-xs",
        ghost:
          "text-stone-700 hover:text-[#7A1B1B] hover:bg-amber-100/50",
        link:
          "text-[#E65100] underline-offset-4 hover:underline p-0 h-auto font-semibold",
      },
      size: {
        default: "h-11 px-4 py-2",
        sm: "h-9 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-2xl px-6 text-sm sm:text-base",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
