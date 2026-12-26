"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Hotel } from "@/types/content";
import { getStayImage } from "@/data/stayImages";
import { Badge } from "./Badge";
import { Castle, Sparkles } from "lucide-react";

interface HotelCardProps {
  hotel: Hotel;
}

export function HotelCard({ hotel }: HotelCardProps) {
  const [imageError, setImageError] = useState(false);
  const mappedImage = getStayImage(hotel.slug);
  const imageSrc =
    hotel.heroImage && !hotel.heroImage.endsWith(".svg")
      ? hotel.heroImage
      : mappedImage?.src;
  const showImage = Boolean(imageSrc && !imageSrc.endsWith(".svg") && !imageError);
  const altText =
    mappedImage?.alt || `${hotel.name} in ${hotel.destinationName}`;

  return (
    <article className="group flex flex-col bg-marble rounded-palace-md overflow-hidden border border-jali/60 hover:border-gold/50 shadow-palace-sm hover:shadow-palace-md transition-all duration-500">
      {/* Media in 16:9 ratio with real property photo or heritage fallback */}
      <div className="relative aspect-[16/9] overflow-hidden bg-indigo">
        {showImage && imageSrc ? (
          <>
            <Image
              src={imageSrc}
              alt={altText}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              onError={() => setImageError(true)}
            />
            {/* Subtle dark gradient overlay for badge and location readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30 z-10 pointer-events-none" />
          </>
        ) : (
          <>
            {/* Rich Palace Sunset Gradient Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#101923] via-[#2D1B22] to-[#7D3F27] group-hover:scale-105 transition-transform duration-700 ease-out" />

            {/* Vector Palace Silhouette */}
            <svg
              className="absolute bottom-0 inset-x-0 w-full h-16 text-[#080D14]/90 opacity-80"
              viewBox="0 0 300 60"
              fill="currentColor"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0,60 L0,38 L30,38 L30,28 L35,28 L35,22 C35,18 45,18 45,22 L45,28 L50,28 L50,38 L120,38 L120,24 L125,24 L125,18 C125,14 135,14 135,18 L135,24 L140,24 L140,38 L210,38 L210,26 L215,26 L215,20 C215,16 225,16 225,20 L225,26 L230,26 L230,38 L300,38 L300,60 Z" />
            </svg>

            {/* Center Emblem & Labeled Tag */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10">
              <div className="w-10 h-10 rounded-full bg-marble/10 border border-gold/40 flex items-center justify-center backdrop-blur-xs mb-1.5 shadow-2xs">
                <Castle className="w-5 h-5 text-gold" />
              </div>
              <span className="text-[9px] uppercase tracking-wider font-sans font-medium text-gold/90 bg-indigo/80 px-2 py-0.5 rounded-full border border-gold/30">
                Heritage Palace Residence
              </span>
              <span className="text-xs font-serif font-medium text-marble/95 mt-1 tracking-wide line-clamp-1">
                {hotel.name}
              </span>
            </div>
          </>
        )}

        {/* Category Badge */}
        <div className="absolute top-3 left-3 z-20">
          <Badge variant="gold" size="sm" className="bg-indigo/90 text-gold border-gold/40 backdrop-blur-xs text-[10px]">
            {hotel.category}
          </Badge>
        </div>

        {/* Destination Location */}
        <div className="absolute bottom-2.5 left-3.5 text-xs font-sans text-marble/95 font-medium z-20 drop-shadow-sm">
          {hotel.destinationName}, Rajasthan
        </div>
      </div>

      {/* Hotel Info */}
      <div className="p-5 flex flex-col justify-between flex-1 gap-4">
        <div className="space-y-1.5">
          <h3 className="text-xl font-serif text-indigo group-hover:text-terracotta transition-colors duration-300">
            {hotel.name}
          </h3>
          <p className="text-xs text-charcoal line-clamp-2 leading-relaxed">
            {hotel.tagline}
          </p>
        </div>

        {/* Room Tier Specs */}
        {hotel.roomTiers.length > 0 && (
          <div className="text-xs text-indigo/90 bg-haveli/60 p-2.5 rounded-palace border border-jali/40 space-y-1">
            <span className="text-[10px] font-semibold text-charcoal uppercase tracking-wider block">
              Featured Suite Tier:
            </span>
            <span className="font-serif font-medium text-indigo">
              {hotel.roomTiers[0]?.name} ({hotel.roomTiers[0]?.sqMeters} m²)
            </span>
            <span className="block text-[11px] text-charcoal">
              {hotel.roomTiers[0]?.view}
            </span>
          </div>
        )}

        {/* Partner Privileges (Placeholder) */}
        {hotel.partnerPrivileges.length > 0 && (
          <div className="flex items-center gap-1.5 text-[11px] text-sage font-medium">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{hotel.partnerPrivileges[0]}</span>
          </div>
        )}

        <div className="pt-2 border-t border-jali/50">
          <span className="text-[10px] text-charcoal font-medium">
            Verified Heritage Partner
          </span>
        </div>
      </div>
    </article>
  );
}
