import React from "react";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy & Discretion Guarantee | Chouhan Travels",
  description: "Privacy policy, data protection, and confidentiality standards for Chouhan Travels.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-4xl mx-auto space-y-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Privacy Policy" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl font-serif text-marble font-normal">
            Privacy Policy &amp; Discretion Guarantee
          </h1>
          <p className="text-xs sm:text-sm text-marble/80 font-sans">
            Last updated: November 2026 &bull; Strict GDPR &amp; DPDP Compliance
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="bg-marble p-8 rounded-palace border border-jali/80 shadow-palace-sm space-y-6 text-xs sm:text-sm font-sans text-charcoal leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-xl font-serif text-indigo font-medium">1. Absolute Discretion Standard</h2>
            <p>
              Given our clientele of prominent European and American travelers, discretion is central to our culture. We never disclose the identities, flight numbers, itineraries, or private residence bookings of our guests to third parties, press, or public directories.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-serif text-indigo font-medium">2. Data We Collect</h2>
            <p>
              We collect only the personal information strictly required to coordinate luxury logistics:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Full names, passport details, and dates of birth for palace hotel registration and monument clearances.</li>
              <li>Flight schedules for airport arrival and departure transfers.</li>
              <li>Dietary, health, and medical preferences to brief private dining chefs and our on-call medical network.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-serif text-indigo font-medium">3. Your Rights Under GDPR &amp; DPDP</h2>
            <p>
              You have the right to request access to, rectification of, or permanent erasure of your personal data held by Chouhan Travels at any time by contacting ChouhanTravelsraj@gmail.com.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
