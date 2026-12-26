"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function AccordionItem({
  title,
  subtitle,
  badge,
  defaultOpen = false,
  children,
  className,
}: AccordionItemProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  return (
    <div
      className={cn(
        "border border-jali rounded-palace-md bg-marble overflow-hidden transition-all duration-300",
        isOpen ? "shadow-palace-sm border-gold/40" : "hover:border-jali/80",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full text-left p-4 md:p-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:bg-haveli/50"
      >
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            {badge}
            <h4 className="text-lg md:text-xl font-serif text-indigo">
              {title}
            </h4>
          </div>
          {subtitle && (
            <p className="text-xs text-charcoal font-sans">{subtitle}</p>
          )}
        </div>
        <div
          className={cn(
            "w-8 h-8 rounded-full border border-jali/60 flex items-center justify-center shrink-0 text-charcoal transition-transform duration-300",
            isOpen && "rotate-180 text-gold border-gold"
          )}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      {isOpen && (
        <div className="px-4 pb-5 md:px-5 md:pb-6 pt-2 border-t border-jali/40 font-sans text-sm text-indigo/90 animate-fadeIn">
          {children}
        </div>
      )}
    </div>
  );
}

export function Accordion({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("space-y-3", className)}>{children}</div>;
}
