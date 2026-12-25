"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselContainerProps {
  children: React.ReactNode;
  className?: string;
  itemClassName?: string;
  gridColsClass?: string;
  showDesktopNav?: boolean;
}

export function CarouselContainer({
  children,
  className,
  gridColsClass = "sm:grid-cols-2 lg:grid-cols-4",
  showDesktopNav = false,
}: CarouselContainerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative group/carousel">
      {/* Optional Desktop Arrow Navigation */}
      {showDesktopNav && (
        <div className="hidden lg:flex items-center gap-2 absolute -top-16 right-0">
          <button
            onClick={() => scroll("left")}
            className="w-9 h-9 rounded-full border border-jali/80 bg-marble hover:border-gold hover:text-gold flex items-center justify-center transition-colors shadow-2xs"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-9 h-9 rounded-full border border-jali/80 bg-marble hover:border-gold hover:text-gold flex items-center justify-center transition-colors shadow-2xs"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Mobile Horizontal Snap Carousel / Desktop Grid */}
      <div
        ref={scrollRef}
        className={cn(
          // Mobile: touch horizontal scroll-snap with edge bleed & card peek
          "flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0",
          // Desktop: standard grid
          "sm:grid sm:overflow-visible sm:gap-6",
          gridColsClass,
          className
        )}
      >
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child;
          return (
            <div className="w-[84vw] max-w-[340px] shrink-0 snap-center sm:w-auto sm:max-w-none flex flex-col h-full">
              {child}
            </div>
          );
        })}
      </div>

      {/* Mobile Swipe Indicator Dots / Peek Hint */}
      <div className="flex sm:hidden items-center justify-center gap-1.5 pt-2 text-[10px] uppercase tracking-wider text-charcoal font-semibold font-sans">
        <span>&larr; Swipe to explore &rarr;</span>
      </div>
    </div>
  );
}
