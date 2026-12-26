"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { HERO_SLIDES, HeroSlide } from "@/data/heroSlides";
import { HeroCinematicVisual } from "./HeroCinematicVisual";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeroSlideshowProps {
  slides?: HeroSlide[];
}

export function HeroSlideshow({ slides = HERO_SLIDES }: HeroSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const totalSlides = slides.length;

  const goToSlide = useCallback(
    (index: number) => {
      if (totalSlides === 0) return;
      setCurrentIndex((index + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const goNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const goPrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // Tab visibility listener
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Parent section hover and touch listeners to pause and swipe across the whole hero
  useEffect(() => {
    const el = containerRef.current?.parentElement;
    if (!el) return;

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);
    const handleMouseOver = () => setIsHovered(true);
    const handleMouseOut = (e: MouseEvent) => {
      if (!el.contains(e.relatedTarget as Node)) {
        setIsHovered(false);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartXRef.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartXRef.current === null) return;
      const diff = touchStartXRef.current - e.changedTouches[0].clientX;
      touchStartXRef.current = null;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    };

    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mouseleave", handleMouseLeave);
    el.addEventListener("mouseover", handleMouseOver);
    el.addEventListener("mouseout", handleMouseOut);
    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mouseleave", handleMouseLeave);
      el.removeEventListener("mouseover", handleMouseOver);
      el.removeEventListener("mouseout", handleMouseOut);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goNext, goPrev]);

  // Autoplay 3-second loop. Clears and resets on any index change, pause condition, or user action.
  useEffect(() => {
    if (
      totalSlides <= 1 ||
      shouldReduceMotion ||
      isHovered ||
      isFocused ||
      isTabHidden
    ) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 3000);

    return () => clearInterval(timer);
  }, [totalSlides, shouldReduceMotion, isHovered, isFocused, isTabHidden, currentIndex]);

  // Fallback to static royal artwork if no slides configured
  if (totalSlides === 0) {
    return <HeroCinematicVisual />;
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden select-none"
      data-testid="hero-slideshow"
      data-current-index={currentIndex}
      data-is-hovered={isHovered ? "true" : "false"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Underlying fallback royal artwork (visible while images load or if missing) */}
      <HeroCinematicVisual />

      {/* 2. Photo Slideshow Layer with 800ms smooth crossfade */}
      <div className="absolute inset-0 z-[1]" aria-hidden="true">
        {slides.map((slide, index) => {
          const isActive = index === currentIndex;
          const isFailed = failedImages[slide.src];

          if (isFailed) return null;

          return (
            <div
              key={slide.src}
              data-testid={`hero-slide-${index}`}
              data-active={isActive ? "true" : "false"}
              className={cn(
                "absolute inset-0 transition-opacity ease-in-out",
                shouldReduceMotion ? "duration-0" : "duration-800",
                isActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
              )}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
                onError={() => {
                  setFailedImages((prev) => ({ ...prev, [slide.src]: true }));
                }}
              />
            </div>
          );
        })}
      </div>

      {/* 3. Dark Editorial Overlays to ensure WCAG AA 4.5:1 text readability */}
      <div
        className="absolute inset-0 z-[2] bg-gradient-to-b from-[#0A111A]/85 via-[#0A111A]/75 to-[#0A111A]/90 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[2] bg-radial-[circle_at_center,transparent_0%,rgba(6,10,15,0.7)_100%] pointer-events-none"
        aria-hidden="true"
      />

      {/* 4. Left Arrow Control (vertically centered, keyboard and touch accessible) */}
      {totalSlides > 1 && (
        <button
          type="button"
          onClick={goPrev}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-label="Previous photograph slide"
          data-testid="hero-prev-arrow"
          className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-indigo/70 hover:bg-indigo text-marble border border-gold/40 hover:border-gold shadow-palace-md transition-all duration-300 backdrop-blur-xs flex items-center justify-center cursor-pointer pointer-events-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A111A] active:scale-95"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
        </button>
      )}

      {/* 5. Right Arrow Control (vertically centered, keyboard and touch accessible) */}
      {totalSlides > 1 && (
        <button
          type="button"
          onClick={goNext}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-label="Next photograph slide"
          data-testid="hero-next-arrow"
          className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-indigo/70 hover:bg-indigo text-marble border border-gold/40 hover:border-gold shadow-palace-md transition-all duration-300 backdrop-blur-xs flex items-center justify-center cursor-pointer pointer-events-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A111A] active:scale-95"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
        </button>
      )}
    </div>
  );
}
