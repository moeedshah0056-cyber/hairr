import * as React from "react";
import { cn } from "@/lib/utils";

const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "block text-[11px] font-medium uppercase tracking-[0.22em] text-[#A77B55] mb-1.5",
      className
    )}
    {...props}
  />
));
Label.displayName = "Label";

export { Label };
