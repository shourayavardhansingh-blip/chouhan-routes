import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "sage" | "terracotta" | "crimson" | "charcoal" | "outline";
  size?: "sm" | "md";
}

export function Badge({
  className,
  variant = "gold",
  size = "sm",
  children,
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center font-medium uppercase tracking-wider rounded-palace border";

  const variants = {
    gold: "bg-gold/10 text-gold-dark border-gold/30",
    sage: "bg-sage/10 text-sage border-sage/30",
    terracotta: "bg-terracotta/10 text-terracotta-dark border-terracotta/30",
    crimson: "bg-crimson/10 text-crimson border-crimson/30",
    charcoal: "bg-charcoal/10 text-charcoal border-charcoal/30",
    outline: "border-jali text-charcoal bg-marble/60",
  };

  const sizes = {
    sm: "text-[10px] px-2 py-0.5 tracking-widest",
    md: "text-xs px-2.5 py-1 tracking-wider",
  };

  return (
    <span
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </span>
  );
}
