import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none tracking-wide";

    const variants = {
      primary:
        "bg-terracotta text-marble hover:bg-terracotta-dark shadow-palace-sm hover:shadow-palace-md active:scale-[0.98]",
      secondary:
        "bg-indigo text-marble hover:bg-indigo-light shadow-palace-sm hover:shadow-palace-md active:scale-[0.98]",
      gold:
        "bg-gold text-indigo font-semibold hover:bg-gold-light shadow-palace-sm hover:shadow-palace-md active:scale-[0.98]",
      outline:
        "border border-gold text-indigo hover:bg-gold/10 hover:border-gold-dark active:scale-[0.98]",
      ghost:
        "text-indigo hover:bg-haveli-dark/60 active:scale-[0.98]",
    };

    const sizes = {
      sm: "text-xs px-3.5 py-1.5 rounded-palace uppercase tracking-widest",
      md: "text-sm px-5 py-2.5 rounded-palace",
      lg: "text-base px-7 py-3.5 rounded-palace font-medium",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
