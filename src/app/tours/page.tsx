import React, { Suspense } from "react";
import { Metadata } from "next";
import ToursClient from "./ToursClient";

export const metadata: Metadata = {
  title: "Curated Tours & Circuits | Chouhan Travels | Delhi, Agra & Rajasthan",
  description:
    "Discover private, hand-crafted itineraries across Delhi, Agra, and Rajasthan. Bespoke palace stays, comfortable private transport, and unhurried pacing.",
};

export default function ToursPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-haveli flex items-center justify-center p-8">
          <div className="text-center space-y-3 font-serif text-indigo">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-sans uppercase tracking-widest text-gold-dark">
              Loading Curated Circuits...
            </p>
          </div>
        </div>
      }
    >
      <ToursClient />
    </Suspense>
  );
}
