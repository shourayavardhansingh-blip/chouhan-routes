"use client";

import React, { useState } from "react";
import { ShieldCheck, Info, X } from "lucide-react";

export default function ComplianceBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2.5 text-xs text-emerald-900 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
        <span>
          <strong className="font-semibold">Compliance & Privacy Notice:</strong> TravelLead Finder only indexes public posts via official APIs and RSS feeds. No prohibited scraping (LinkedIn/Quora/FB). Strictly human-in-the-loop: no auto-DMing. Adheres to <strong>DPDP Act 2023</strong> &amp; <strong>GDPR</strong> principles.
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-emerald-700 hover:text-emerald-950 ml-4"
        title="Dismiss notice"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
