import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-[16px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#E65100] text-white hover:bg-[#BF360C]",
        primary:
          "bg-[#E65100] text-white hover:bg-[#BF360C]",
        brand:
          "bg-[#FFD21F] text-[#111111] hover:bg-[#D9A441]",
        yellow:
          "bg-[#FFD21F] text-[#111111] hover:bg-[#D9A441]",
        dark:
          "bg-[#111111] text-[#FFD21F] hover:bg-[#262626]",
        spiritual:
          "bg-[#C62828] text-white hover:bg-[#A51F1F]",
        premium:
          "bg-[#D9A441] text-[#111111] hover:bg-[#C49032]",
        luxury:
          "bg-[#E65100] text-white hover:bg-[#BF360C]",
        maroon:
          "bg-[#C62828] text-white hover:bg-[#A51F1F]",
        secondary:
          "bg-[#FFD21F] text-[#111111] hover:bg-[#D9A441]",
        outline:
          "border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] hover:border-[#D9A441] hover:bg-[#FAF5EB]",
        ghost:
          "text-[#111111] hover:bg-[#F5F5F5]",
        link:
          "text-[#E65100] underline-offset-4 hover:underline p-0 h-auto font-semibold",
      },
      size: {
        default: "min-h-11 px-5 py-2.5 text-[16px]",
        sm: "min-h-10 rounded-[8px] px-4 py-2 text-[14px]",
        lg: "min-h-12 rounded-[10px] px-6 py-3 text-[16px]",
        icon: "h-11 w-11 rounded-[10px] p-0",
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
