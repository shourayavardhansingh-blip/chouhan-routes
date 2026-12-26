import React from "react";
import { Check, X, ShieldCheck } from "lucide-react";
import { showPlaceholders } from "@/env";

interface InclusionsExclusionsProps {
  signatureInclusions: string[];
  standardExclusions: string[];
  wildlifeDisclaimer?: string;
  monumentNotes?: string[];
  bookingTerms?: {
    occupancy?: string;
    validity?: string;
    taxes?: string;
    cancellationPolicy?: string;
  };
}

export function InclusionsExclusions({
  signatureInclusions,
  standardExclusions,
  wildlifeDisclaimer,
  monumentNotes,
  bookingTerms,
}: InclusionsExclusionsProps) {
  // Guaranteed operational standards
  const coreGuarantees = [
    {
      title: "Vehicle & Bottled Water",
      desc: "Private air-conditioned vehicle with dedicated driver, including bottled drinking water in the vehicle throughout your trip.",
      placeholder: false,
    },
    {
      title: "Experienced Local Guides",
      desc: "Experienced local guides at the main monuments and cultural landmarks.",
      placeholder: false,
    },
    {
      title: "Trip Assistance",
      desc: "Support via phone and WhatsApp during your trip from our dedicated ground team.",
      placeholder: false,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* INCLUSIONS COLUMN */}
        <div className="p-6 rounded-palace-lg bg-marble border-2 border-gold/40 shadow-palace-sm space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans">
              What&apos;s Included
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-indigo">
              What Is Included
            </h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              Every detail is pre-arranged to ensure unhurried peace of mind and zero on-ground friction.
            </p>
          </div>

          {/* Operational Guarantees */}
          <div className="space-y-3 pt-2 border-t border-jali/60">
            <span className="text-[11px] font-semibold text-indigo uppercase tracking-wider font-sans block">
              Standard Inclusions:
            </span>
            <ul className="space-y-2.5">
              {coreGuarantees.map((g, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs font-sans">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="font-semibold text-indigo">
                      {g.title}:
                    </span>{" "}
                    <span className="text-charcoal leading-relaxed">{g.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Itinerary Specific Inclusions */}
          {signatureInclusions.length > 0 && (
            <div className="space-y-2.5 pt-3 border-t border-jali/40">
              <span className="text-[11px] font-semibold text-indigo uppercase tracking-wider font-sans block">
                Itinerary-Specific Inclusions:
              </span>
              <ul className="space-y-2">
                {signatureInclusions.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs font-sans text-charcoal">
                    <Check className="w-3.5 h-3.5 text-gold-dark shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* EXCLUSIONS COLUMN */}
        <div className="p-6 rounded-palace-lg bg-white border border-jali/80 shadow-palace-sm space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-charcoal font-semibold font-sans">
              Clarity &amp; Transparency
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-indigo">
              What Is Not Included
            </h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              We operate with total pricing transparency. There are never unexpected fees or mandatory tourist bazaar stops.
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-jali/60">
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-xs font-sans">
                <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold text-indigo">International Flights:</span>{" "}
                  <span className="text-charcoal">
                    Transatlantic / Transpacific flights to and from New Delhi. Our team coordinates arrival seamlessly once your flight numbers are provided.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5 text-xs font-sans">
                <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold text-indigo">Comprehensive Travel Insurance:</span>{" "}
                  <span className="text-charcoal">
                    Mandatory for all travelers. Must cover trip cancellation, medical evacuation, and baggage protection.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5 text-xs font-sans">
                <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold text-indigo">India e-Visa Fees:</span>{" "}
                  <span className="text-charcoal">
                    Guests apply directly through the official Government of India portal; we provide an application walkthrough guide and invitation documentation.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5 text-xs font-sans">
                <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold text-indigo">Discretionary Driver &amp; Guide Gratuities:</span>{" "}
                  <span className="text-charcoal">
                    Tips are at your full discretion. A comprehensive tipping envelope guide is included in your private welcome pack.
                  </span>
                </div>
              </li>

              {standardExclusions.map((exc, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs font-sans">
                  <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3" />
                  </div>
                  <span className="text-charcoal">{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimers & Important Notices */}
      {(wildlifeDisclaimer || (monumentNotes && monumentNotes.length > 0)) && (
        <div className="space-y-3 pt-2">
          {wildlifeDisclaimer && (
            <div className="p-4 rounded-palace bg-amber-50/80 border border-amber-200 text-xs font-sans text-amber-900 leading-relaxed flex items-start gap-2.5">
              <span className="font-bold shrink-0">Wildlife Notice:</span>
              <span>{wildlifeDisclaimer}</span>
            </div>
          )}

          {monumentNotes && monumentNotes.map((note, idx) => (
            <div key={idx} className="p-4 rounded-palace bg-blue-50/80 border border-blue-200 text-xs font-sans text-blue-900 leading-relaxed flex items-start gap-2.5">
              <span className="font-bold shrink-0">Monument Notice:</span>
              <span>{note}</span>
            </div>
          ))}
        </div>
      )}

      {/* Booking Terms & Information */}
      <div className="p-5 rounded-palace bg-haveli border border-jali/60 space-y-2 text-xs font-sans text-charcoal">
        <h4 className="text-[11px] font-semibold text-indigo uppercase tracking-wider font-sans">
          Standard Booking Information:
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div>
            <span className="font-semibold text-indigo">Occupancy Basis:</span>{" "}
            <span>{bookingTerms?.occupancy || "Starting rates based on double / twin-share occupancy."}</span>
          </div>
          <div>
            <span className="font-semibold text-indigo">Price Validity:</span>{" "}
            <span>{bookingTerms?.validity || "Rates valid for the travel dates quoted in your proposal."}</span>
          </div>
          <div>
            <span className="font-semibold text-indigo">Taxes &amp; Levies:</span>{" "}
            <span>{bookingTerms?.taxes || "Applicable taxes as per prevailing government rules, confirmed in your proposal."}</span>
          </div>
          <div>
            <span className="font-semibold text-indigo">Deposit &amp; Cancellation:</span>{" "}
            <span>{bookingTerms?.cancellationPolicy || "Deposit required to confirm bookings; balance due prior to arrival. Full cancellation terms provided in official proposal."}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
