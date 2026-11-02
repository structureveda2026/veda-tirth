import * as React from "react";
import { cn } from "@/lib/utils";

interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
  withOm?: boolean;
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, orientation = "horizontal", decorative = true, withOm = false, ...props }, ref) => {
    if (withOm && orientation === "horizontal") {
      return (
        <div className={cn("flex items-center gap-3 my-4", className)}>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
          <span className="text-[#D4AF37] font-bold text-sm select-none">ॐ</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role={decorative ? "none" : "separator"}
        aria-orientation={orientation}
        className={cn(
          "shrink-0 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent",
          orientation === "horizontal" ? "h-[1px] w-full my-3" : "h-full w-[1px] mx-3",
          className
        )}
        {...props}
      />
    );
  }
);
Separator.displayName = "Separator";

export { Separator };
