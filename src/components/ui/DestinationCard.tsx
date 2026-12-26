"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Destination } from "@/types/content";
import { getDestinationImage } from "@/data/destinationImages";
import { Badge } from "./Badge";
import { MapPin, ArrowRight } from "lucide-react";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const [imageError, setImageError] = useState(false);
  const imageAsset = getDestinationImage(
    destination.slug,
    destination.heroImage,
    destination.name
  );
  const imageSrc = destination.heroImage && !destination.heroImage.endsWith(".svg")
    ? destination.heroImage
    : imageAsset.src;
  const isPlaceholderPath = !imageSrc || imageSrc.endsWith(".svg");
  const showImage = !isPlaceholderPath && !imageError;

  const altText = imageAsset.alt;

  return (
    <article className="group relative flex flex-col bg-marble rounded-palace-md overflow-hidden border border-jali/60 hover:border-gold/50 shadow-palace-sm hover:shadow-palace-md transition-all duration-500">
      {/* Media in 3:2 Area with Photo or Fallback Gradient */}
      <div className="relative aspect-[3/2] overflow-hidden bg-indigo">
        {showImage ? (
          <>
            <Image
              src={imageSrc}
              alt={altText}
              fill
              loading="lazy"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              onError={() => setImageError(true)}
            />
            {/* Dark gradient overlay for text readability (WCAG AA) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 z-10 pointer-events-none" />
          </>
        ) : (
          <>
            {/* Rich Sunset Indigo to Ochre Gradient Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F1720] via-[#2A1D20] to-[#99582A] group-hover:scale-105 transition-transform duration-700 ease-out" />

            {/* Vector Landscape Silhouette */}
            <svg
              className="absolute bottom-0 inset-x-0 w-full h-16 text-[#080D14]/90 opacity-80"
              viewBox="0 0 300 60"
              fill="currentColor"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0,60 L0,40 Q80,20 160,35 T300,25 L300,60 Z" opacity="0.6" />
              <path d="M0,60 L0,45 L40,45 L40,32 L45,32 L45,26 C45,22 55,22 55,26 L55,32 L60,32 L60,45 L120,45 L120,36 L125,36 L125,30 C125,26 135,26 135,30 L135,36 L140,36 L140,45 L220,45 L220,38 L225,38 L225,32 C225,28 235,28 235,32 L235,38 L240,38 L240,45 L300,45 L300,60 Z" />
            </svg>

            {/* Visual Badge / Icon */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10">
              <div className="w-10 h-10 rounded-full bg-marble/10 border border-gold/40 flex items-center justify-center backdrop-blur-xs mb-1 shadow-2xs">
                <MapPin className="w-5 h-5 text-gold" />
              </div>
            </div>
          </>
        )}

        {/* Region Tag */}
        <div className="absolute top-3 left-3 z-20">
          <Badge variant="outline" size="sm" className="bg-indigo/90 text-gold border-gold/30 backdrop-blur-xs text-[10px]">
            {destination.regionName}
          </Badge>
        </div>

        {/* Bottom Headline on Image */}
        <div className="absolute bottom-3 left-3.5 right-3.5 z-20">
          <h3 className="text-xl sm:text-2xl font-serif text-marble group-hover:text-gold transition-colors duration-300">
            {destination.name}
          </h3>
          <span className="text-xs text-marble/85 line-clamp-1 font-sans">
            {destination.tagline}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col justify-between flex-1 gap-4">
        <p className="text-xs text-charcoal line-clamp-2 leading-relaxed">
          {destination.description}
        </p>

        {destination.signatureExperiences.length > 0 && (
          <div className="text-[11px] text-indigo/90 bg-haveli/60 p-2.5 rounded-palace border border-jali/40 space-y-1">
            <span className="font-semibold text-gold-dark block uppercase tracking-wider text-[9px]">
              Signature Highlight:
            </span>
            <span className="line-clamp-1">
              {destination.signatureExperiences[0]}
            </span>
          </div>
        )}

        <div className="pt-2 border-t border-jali/50 flex items-center justify-between text-xs font-medium text-terracotta group-hover:text-terracotta-dark">
          <span>Explore Destination Guide</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </div>

      <Link
        href={`/destinations/${destination.slug}`}
        className="absolute inset-0 z-30"
        aria-label={`View ${destination.name} destination guide`}
      />
    </article>
  );
}
