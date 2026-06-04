import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-[#1a2744]/15 bg-white px-3 py-2 text-sm text-[#1a2744] placeholder:text-[#1a2744]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]/50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };
