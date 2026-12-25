"use client";

import React, { useState } from "react";
import { Destination } from "@/types/content";
import { DESTINATIONS } from "@/data/seedData";
import { cn } from "@/lib/utils";
import { MapPin, Check } from "lucide-react";

interface InteractiveRajasthanMapProps {
  selectedIds: string[];
  onToggleDestination?: (id: string) => void;
  className?: string;
}

// Bounding box for Delhi, Agra & Rajasthan
// Lat: ~24.0° N (South Mewar/Banswara) to ~29.0° N (North Delhi/Shekhawati)
// Lng: ~70.0° E (West Jaisalmer/Thar) to ~78.5° E (East Agra/Dholpur)
const MIN_LAT = 24.0;
const MAX_LAT = 29.0;
const MIN_LNG = 70.0;
const MAX_LNG = 78.5;

function projectCoords(lat: number, lng: number, width: number, height: number) {
  // Mercator-like local linear projection for regional bounds
  const x = ((lng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * width;
  // Invert Y because SVG coordinates increase downwards
  const y = (1 - (lat - MIN_LAT) / (MAX_LAT - MIN_LAT)) * height;
  return { x, y };
}

export function InteractiveRajasthanMap({
  selectedIds,
  onToggleDestination,
  className,
}: InteractiveRajasthanMapProps) {
  const [hoveredDest, setHoveredDest] = useState<Destination | null>(null);

  const MAP_WIDTH = 800;
  const MAP_HEIGHT = 560;

  // Selected destinations in ordered sequence
  const selectedDests = selectedIds
    .map((id) => DESTINATIONS.find((d) => d.id === id || d.slug === id))
    .filter((d): d is Destination => Boolean(d));

  // Build SVG polyline points for the active route
  const routePolylinePoints = selectedDests
    .map((d) => {
      const pt = projectCoords(
        d.coordinates.lat,
        d.coordinates.lng,
        MAP_WIDTH,
        MAP_HEIGHT
      );
      return `${pt.x},${pt.y}`;
    })
    .join(" ");

  return (
    <div
      className={cn(
        "relative w-full bg-[#0A111A] rounded-palace-lg border border-[#202E3F] overflow-hidden shadow-palace-lg text-marble select-none",
        className
      )}
    >
      {/* Map Header / Legend */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5 bg-[#0F1722]/85 backdrop-blur-md p-3 rounded-palace border border-gold/30 shadow-2xs max-w-[240px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
          <span className="text-xs font-serif text-marble font-semibold">
            Interactive Territory Map
          </span>
        </div>
        <p className="text-[10px] text-marble/75 font-sans leading-tight">
          Click destination pins to add or remove them from your private luxury circuit.
        </p>
      </div>

      {/* Hover Information Tooltip */}
      {hoveredDest && (
        <div className="absolute bottom-4 left-4 z-20 bg-[#0F1722]/95 backdrop-blur-md p-3 rounded-palace border border-gold/50 shadow-palace-md max-w-xs space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-serif text-gold font-medium">
              {hoveredDest.name}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-marble/70 font-sans">
              {hoveredDest.regionName}
            </span>
          </div>
          <p className="text-[11px] text-marble/85 font-sans line-clamp-1 italic">
            &ldquo;{hoveredDest.tagline}&rdquo;
          </p>
          <div className="text-[10px] text-gold-light font-sans font-medium">
            Best: {hoveredDest.bestTimeToVisit}
          </div>
        </div>
      )}

      {/* SVG Canvas */}
      <div className="w-full aspect-[4/3] sm:aspect-[16/10] relative">
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Grid Pattern */}
            <pattern
              id="map-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(197, 155, 39, 0.08)"
                strokeWidth="1"
              />
            </pattern>

            {/* Glowing route line filter */}
            <filter id="route-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Grid */}
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#map-grid)" />

          {/* Stylized Regional Territory Halos */}
          {/* 1. Thar Desert Area */}
          <ellipse
            cx="220"
            cy="270"
            rx="140"
            ry="110"
            fill="rgba(197, 155, 39, 0.04)"
          />
          {/* 2. Mewar & Lakes Area */}
          <ellipse
            cx="390"
            cy="420"
            rx="120"
            ry="90"
            fill="rgba(61, 90, 76, 0.06)"
          />
          {/* 3. Golden Triangle Axis */}
          <polygon
            points="670,120 720,220 540,240"
            fill="rgba(194, 103, 73, 0.05)"
            stroke="rgba(194, 103, 73, 0.15)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Regional Labels */}
          <text
            x="140"
            y="230"
            fill="rgba(197, 155, 39, 0.25)"
            fontSize="18"
            fontFamily="serif"
            fontStyle="italic"
            letterSpacing="4"
          >
            THAR DESERT
          </text>
          <text
            x="320"
            y="480"
            fill="rgba(255, 255, 255, 0.18)"
            fontSize="16"
            fontFamily="serif"
            fontStyle="italic"
            letterSpacing="3"
          >
            MEWAR LAKES
          </text>
          <text
            x="610"
            y="90"
            fill="rgba(194, 103, 73, 0.35)"
            fontSize="14"
            fontFamily="sans-serif"
            letterSpacing="2"
          >
            IMPERIAL AXIS
          </text>

          {/* Active Route Connecting Polyline */}
          {selectedDests.length > 1 && (
            <polyline
              points={routePolylinePoints}
              fill="none"
              stroke="#C59B27"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="8 6"
              filter="url(#route-glow)"
              className="animate-pulse"
            />
          )}

          {/* Destination Markers */}
          {DESTINATIONS.map((dest) => {
            const pt = projectCoords(
              dest.coordinates.lat,
              dest.coordinates.lng,
              MAP_WIDTH,
              MAP_HEIGHT
            );
            const isSelected = selectedIds.includes(dest.id);
            const selectionIndex = selectedDests.findIndex(
              (d) => d.id === dest.id
            );

            return (
              <g
                key={dest.id}
                transform={`translate(${pt.x}, ${pt.y})`}
                onClick={() => onToggleDestination?.(dest.id)}
                onMouseEnter={() => setHoveredDest(dest)}
                onMouseLeave={() => setHoveredDest(null)}
                className="cursor-pointer group"
              >
                {/* Outer Pulse Halo if Selected */}
                {isSelected && (
                  <circle
                    r="16"
                    fill="none"
                    stroke="#C59B27"
                    strokeWidth="1.5"
                    opacity="0.8"
                    className="animate-ping"
                  />
                )}

                {/* Pin Circle */}
                <circle
                  r={isSelected ? "11" : "7"}
                  fill={isSelected ? "#C59B27" : "#1A2636"}
                  stroke={isSelected ? "#FFFFFF" : "#C59B27"}
                  strokeWidth={isSelected ? "2" : "1.5"}
                  className="transition-all duration-300 group-hover:scale-125"
                />

                {/* Step number badge if selected in route */}
                {isSelected && (
                  <text
                    y="4"
                    textAnchor="middle"
                    fill="#0D141C"
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {selectionIndex + 1}
                  </text>
                )}

                {/* Destination Name Label */}
                <text
                  x={pt.x > MAP_WIDTH - 80 ? -12 : 12}
                  y="4"
                  textAnchor={pt.x > MAP_WIDTH - 80 ? "end" : "start"}
                  fill={isSelected ? "#FFFFFF" : "rgba(255, 255, 255, 0.75)"}
                  fontSize={isSelected ? "11" : "9.5"}
                  fontFamily="sans-serif"
                  fontWeight={isSelected ? "600" : "400"}
                  className="transition-colors group-hover:fill-gold"
                >
                  {dest.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
