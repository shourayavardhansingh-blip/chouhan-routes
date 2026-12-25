"use client";

import React from "react";
import { showPlaceholders } from "@/env";

export function HeroCinematicVisual() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Deep Indigo Dusk to Warm Sandstone Sunset Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A111A] via-[#121E2C] to-[#1C1619]" />

      {/* 2. Warm Sunset Horizon Glow Layer (Sandstone & Saffron Amber) */}
      <div className="absolute inset-x-0 bottom-0 h-[480px] bg-gradient-to-t from-[#B86B36]/25 via-[#C59B27]/15 to-transparent mix-blend-screen" />

      {/* 3. Layered Architectural Fort & Palace Skyline Vector Artwork */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-[260px] sm:h-[360px] md:h-[420px] text-[#080D14]"
        viewBox="0 0 1440 380"
        fill="currentColor"
        preserveAspectRatio="none"
      >
        {/* Distant Aravali Mountain Ridgeline */}
        <path
          d="M0,240 Q180,170 380,215 T800,190 T1180,225 T1440,185 L1440,380 L0,380 Z"
          fill="#1A2636"
          opacity="0.5"
        />

        {/* Midground Bastions & Mewar Palace Chhatris */}
        <g fill="#141E2C" opacity="0.85">
          {/* Amer Fort Rampart Watchtowers */}
          <path d="M0,300 L60,300 L60,260 L80,260 L80,245 C80,235 95,235 95,245 L95,260 L115,260 L115,300 L260,300 L260,270 L275,270 L275,255 C275,245 290,245 290,255 L290,270 L305,270 L305,300 L440,300 L440,240 L455,240 L455,225 C455,210 480,210 480,225 L480,240 L495,240 L495,300 L680,300 L680,265 L695,265 L695,250 C695,240 710,240 710,250 L710,265 L725,265 L725,300 L880,300 L880,245 L895,245 L895,230 C895,215 920,215 920,230 L920,245 L935,245 L935,300 L1100,300 L1100,260 L1115,260 L1115,245 C1115,235 1130,235 1130,245 L1130,260 L1145,260 L1145,300 L1300,300 L1300,270 L1315,270 L1315,255 C1315,245 1330,245 1330,255 L1330,270 L1345,270 L1345,300 L1440,300 L1440,380 L0,380 Z" />
        </g>

        {/* Foreground Grand Fort Fortifications with Cupolas & Jharokhas */}
        <g fill="#0A111A">
          {/* Left Tower */}
          <rect x="120" y="270" width="40" height="110" />
          <path d="M115,270 C115,255 140,245 140,245 C140,245 165,255 165,270 Z" />
          {/* Main Palace Dome & Chhatri */}
          <rect x="520" y="250" width="70" height="130" />
          <path d="M510,250 C510,225 555,210 555,210 C555,210 600,225 600,250 Z" />
          {/* Right Fortress Rampart */}
          <rect x="960" y="260" width="55" height="120" />
          <path d="M950,260 C950,238 987,225 987,225 C987,225 1025,238 1025,260 Z" />
          {/* Continuous crenellated base */}
          <path d="M0,320 L1440,320 L1440,380 L0,380 Z" />
        </g>
      </svg>

      {/* 4. Heritage Jali Lattice Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#F7F4EE_1px,transparent_1px)] [background-size:28px_28px]"
      />

      {/* 5. Subtle Vignette for Text Contrast Focus */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_0%,rgba(6,10,15,0.65)_100%]" />

      {/* 6. Dev-Only Placeholder Pill (Only rendered when SHOW_PLACEHOLDERS is explicitly active) */}
      {showPlaceholders && (
        <div className="absolute top-4 right-4 z-10 hidden sm:block">
          <span className="text-[10px] uppercase tracking-widest font-sans font-medium text-gold/80 bg-black/60 border border-gold/30 px-2.5 py-1 rounded-full shadow-2xs backdrop-blur-xs">
            [PLACEHOLDER IMAGERY: Amber Fort & Pichola Skyline]
          </span>
        </div>
      )}
    </div>
  );
}
