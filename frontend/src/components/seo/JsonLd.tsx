import React from "react";
import { Tour, Destination } from "@/types/content";
import { siteConfig } from "@/data/siteConfig";

export function TravelAgencyJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.name,
    description:
      "Ultra-luxury private tour operator specializing in bespoke journeys across Delhi, Agra, and Rajasthan for American and European travelers.",
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Delhi" },
      { "@type": "City", name: "Agra" },
      { "@type": "State", name: "Rajasthan" },
    ],
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function TouristTripJsonLd({ tour }: { tour: Tour }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.overviewNarrative,
    touristType: ["High-Net-Worth Individuals", "Private Couples", "Families"],
    offers: {
      "@type": "Offer",
      price: tour.fromPrice.INR,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      validFrom: "2026-01-01",
    },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: tour.days.length,
      itemListElement: tour.days.map((day, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "TouristAttraction",
          name: `${day.title} (${day.location})`,
          description: day.morningNarrative || day.afternoonNarrative,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
