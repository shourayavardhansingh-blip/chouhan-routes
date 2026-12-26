import React from "react";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms & Booking Conditions | Chouhan Travels",
  description: "Terms and conditions, booking deposits, and cancellation policies for Chouhan Travels.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-4xl mx-auto space-y-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Terms & Conditions" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl font-serif text-marble font-normal">
            Terms of Service &amp; Booking Conditions
          </h1>
          <p className="text-xs sm:text-sm text-marble/80 font-sans">
            Last updated: November 2026 &bull; Chouhan Travels Private Limited
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="bg-marble p-8 rounded-palace border border-jali/80 shadow-palace-sm space-y-6 text-xs sm:text-sm font-sans text-charcoal leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-xl font-serif text-indigo font-medium">1. Principles of Contract</h2>
            <p>
              Chouhan Travels crafts custom luxury travel arrangements exclusively in Delhi, Agra, and the state of Rajasthan. A formal agreement is formed upon receipt of the initial 25% deposit and issuance of our written confirmation lookbook.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-serif text-indigo font-medium">2. Payment Schedule</h2>
            <p>
              To guarantee suite reservations at partnered palace properties (Oberoi, Taj, SUJÁN, and heritage havelis), the following schedule applies:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Deposit:</strong> 25% due upon acceptance of the bespoke proposal.</li>
              <li><strong>Final Balance:</strong> 75% due 45 days prior to your arrival in India.</li>
              <li><strong>Short-Notice Bookings:</strong> Bookings confirmed within 45 days of arrival require full payment upon confirmation.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-serif text-indigo font-medium">3. Cancellation &amp; Refund Policy</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>More than 45 days prior to arrival:</strong> 100% of deposit refunded, minus unavoidable hotel administrative penalties.</li>
              <li><strong>44 to 30 days prior:</strong> 50% refund of total journey investment.</li>
              <li><strong>Less than 30 days prior:</strong> Non-refundable due to non-recoverable palace hotel and private guide commitments.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-serif text-indigo font-medium">4. Comprehensive Travel Insurance</h2>
            <p>
              It is a strict condition of booking that every traveler holds comprehensive international travel insurance covering emergency medical evacuation, trip cancellation, and baggage loss.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
