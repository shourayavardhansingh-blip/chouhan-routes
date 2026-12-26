import { NextRequest, NextResponse } from "next/server";
import { TOURS } from "@/data/seedData";
import { getPriceForCurrency } from "@/data/tourPricing";
import { siteConfig } from "@/data/siteConfig";
import { formatPrice, TravelCurrency } from "@/lib/currency";

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const tour = TOURS.find((t) => t.slug === params.slug);

  if (!tour) {
    return new NextResponse("Tour not found", { status: 404 });
  }

  const currencyParam = request.nextUrl.searchParams.get("currency") as TravelCurrency | null;
  const currency: TravelCurrency =
    currencyParam && ["USD", "EUR", "GBP", "INR"].includes(currencyParam)
      ? currencyParam
      : "INR";

  const exactAmount = getPriceForCurrency(tour.fromPrice, currency);
  const formattedPrice = formatPrice(exactAmount, currency);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${tour.title} — Chouhan Travels Lookbook</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
    
    @page {
      size: A4;
      margin: 15mm;
    }
    
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
      color: #141E28;
      background-color: #FFFFFF;
      margin: 0;
      padding: 0;
      line-height: 1.6;
    }

    .cover-page {
      page-break-after: always;
      break-after: page;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 90vh;
      border: 2px solid #C59B27;
      padding: 40px;
      text-align: center;
      background: #0D141C;
      color: #FAF7F2;
    }

    .brand-logo {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 32px;
      letter-spacing: 1px;
      color: #FAF7F2;
      margin-bottom: 5px;
    }

    .brand-sub {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #C59B27;
      font-weight: 600;
    }

    .cover-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 40px;
      line-height: 1.15;
      color: #FAF7F2;
      margin: 20px 0 10px;
    }

    .cover-tagline {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 19px;
      color: #C59B27;
      margin-bottom: 25px;
    }

    .cover-meta {
      display: inline-block;
      border-top: 1px solid rgba(197, 155, 39, 0.4);
      border-bottom: 1px solid rgba(197, 155, 39, 0.4);
      padding: 15px 30px;
      margin-top: 20px;
      font-size: 13px;
      letter-spacing: 0.5px;
    }

    .content-page {
      padding: 10px 0;
      page-break-after: always;
      break-after: page;
    }

    .content-page:last-of-type {
      page-break-after: auto;
      break-after: auto;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #E5E0D5;
      padding-bottom: 10px;
      margin-bottom: 25px;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #6B7280;
    }

    .page-footer-note {
      font-size: 8pt;
      color: #9CA3AF;
      border-top: 1px solid #E5E0D5;
      padding-top: 8px;
      margin-top: 30px;
      display: flex;
      justify-content: space-between;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    h2 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 26px;
      color: #141E28;
      border-bottom: 2px solid #C59B27;
      padding-bottom: 6px;
      margin-top: 0;
      margin-bottom: 16px;
    }

    .day-item {
      margin-bottom: 24px;
      padding-bottom: 18px;
      border-bottom: 1px solid #F0ECE1;
      page-break-inside: avoid;
    }

    .day-badge {
      display: inline-block;
      background: #141E28;
      color: #C59B27;
      font-weight: bold;
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 4px;
      margin-right: 8px;
    }

    .day-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 18px;
      font-weight: 600;
      color: #141E28;
      display: inline;
    }

    .day-location {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #C26749;
      font-weight: 600;
      margin-top: 4px;
    }

    .narrative {
      font-size: 12px;
      color: #374151;
      margin: 8px 0;
      line-height: 1.5;
    }

    .day-meta {
      font-size: 11px;
      color: #4B5563;
      background: #FAF7F2;
      padding: 6px 12px;
      border-radius: 4px;
      margin-top: 8px;
    }

    .guarantee-box {
      background: #FAF7F2;
      border: 1px solid #C59B27;
      border-radius: 8px;
      padding: 16px;
      margin-top: 20px;
      page-break-inside: avoid;
    }

    .guarantee-box h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 18px;
      margin: 0 0 10px;
      color: #141E28;
    }

    .print-actions {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #141E28;
      color: #FFFFFF;
      padding: 12px 20px;
      border-radius: 30px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
      cursor: pointer;
      font-size: 12px;
      font-weight: 600;
      z-index: 1000;
    }

    @media print {
      .print-actions {
        display: none;
      }
    }
  </style>
</head>
<body>

  <div class="print-actions" onclick="window.print()">
    🖨️ Print / Save as PDF
  </div>

  <!-- COVER PAGE -->
  <div class="cover-page">
    <div>
      <div class="brand-sub">Private Luxury Tour Operator</div>
      <div class="brand-logo">CHOUHAN TRAVELS</div>
      <div style="font-size: 10px; letter-spacing: 1.5px; color: #E5E0D5;">DELHI &bull; AGRA &bull; RAJASTHAN</div>
    </div>

    <div>
      <div style="font-size: 12px; letter-spacing: 1px; text-transform: uppercase; color: #C59B27;">Private Curated Itinerary</div>
      <h1 class="cover-title">${tour.title}</h1>
      <div class="cover-tagline">&ldquo;${tour.tagline}&rdquo;</div>
      <div class="cover-meta">
        ${tour.durationDays} DAYS &bull; ${tour.durationNights} NIGHTS &bull; ${tour.startCity} TO ${tour.endCity}
      </div>
      <div style="margin-top: 14px; font-size: 15px; color: #C59B27; font-weight: 600;">
        Starting from ${formattedPrice} per person (${currency})
      </div>
      <div style="font-size: 10px; color: #A0AEC0; font-style: italic; margin-top: 4px;">
        Price based on twin-sharing occupancy. International airfare excluded unless specified.
      </div>
    </div>

    <div>
      <div style="font-size: 11px; color: #A0AEC0;">
        Prepared exclusively for discerning international guests &bull; Support by phone and WhatsApp during your trip
      </div>
    </div>
  </div>

  <!-- OVERVIEW & ITINERARY PAGE -->
  <div class="content-page">
    <div class="page-header">
      <span>Chouhan Travels &bull; ${tour.title}</span>
      <span>Itinerary Lookbook</span>
    </div>

    <h2>Executive Circuit Overview</h2>
    <p style="font-size: 13px; color: #374151; line-height: 1.6; margin-bottom: 20px;">
      ${tour.overviewNarrative}
    </p>

    <div class="guarantee-box">
      <h3>What's Included</h3>
      <ul style="font-size: 11px; padding-left: 18px; margin: 0; color: #374151;">
        <li><strong>Vehicle &amp; Refreshments:</strong> Private air-conditioned vehicle with dedicated driver and bottled drinking water in the vehicle.</li>
        <li><strong>Experienced Guides:</strong> Experienced local guides at the main monuments and cultural landmarks.</li>
        <li><strong>Trip Support:</strong> Support via phone and WhatsApp during your trip from our on-ground team.</li>
      </ul>
    </div>

    ${tour.wildlifeDisclaimer ? `
    <div style="font-size: 11px; color: #78350F; background: #FEF3C7; border-left: 3px solid #D97706; padding: 10px 14px; border-radius: 4px; margin-top: 16px; page-break-inside: avoid; break-inside: avoid;">
      <strong>Wildlife Notice:</strong> ${tour.wildlifeDisclaimer}
    </div>` : ""}

    ${tour.monumentNotes && tour.monumentNotes.length > 0 ? tour.monumentNotes.map((note) => `
    <div style="font-size: 11px; color: #1E3A8A; background: #DBEAFE; border-left: 3px solid #2563EB; padding: 10px 14px; border-radius: 4px; margin-top: 12px; page-break-inside: avoid; break-inside: avoid;">
      <strong>Monument Notice:</strong> ${note}
    </div>`).join("") : ""}

    <div class="page-footer-note">
      <span>Chouhan Travels &bull; chouhantravels.com</span>
      <span>Phone / WhatsApp: +91 99282 22239</span>
    </div>
  </div>

  <!-- ITINERARY DAYS PAGE -->
  <div class="content-page">
    <div class="page-header">
      <span>Chouhan Travels &bull; ${tour.title}</span>
      <span>Day-by-Day Journey Schedule</span>
    </div>

    <h2>Day-by-Day Journey Schedule</h2>

    ${tour.days
      .map(
        (day) => `
      <div class="day-item">
        <div>
          <span class="day-badge">DAY ${day.dayNumber}</span>
          <span class="day-title">${day.title}</span>
        </div>
        <div class="day-location">${day.location}</div>
        
        ${day.morningNarrative ? `<div class="narrative"><strong>Morning:</strong> ${day.morningNarrative}</div>` : ""}
        ${day.afternoonNarrative ? `<div class="narrative"><strong>Afternoon:</strong> ${day.afternoonNarrative}</div>` : ""}
        ${day.eveningNarrative ? `<div class="narrative"><strong>Evening:</strong> ${day.eveningNarrative}</div>` : ""}

        <div class="day-meta">
          <strong>Hotel:</strong> ${day.hotelName} (${day.hotelRoomTier}) &bull; 
          <strong>Meals:</strong> ${day.includedMeals.join(", ") || "At leisure"}
          ${day.transferDetails ? ` &bull; <strong>Transfer:</strong> ${day.transferDetails.from} &rarr; ${day.transferDetails.to} (~${day.transferDetails.durationHours} hrs)` : ""}
        </div>
      </div>
    `
      )
      .join("")}

    <div class="page-footer-note">
      <span>Chouhan Travels &bull; chouhantravels.com</span>
      <span>Phone / WhatsApp: +91 99282 22239</span>
    </div>
  </div>

  <!-- INCLUSIONS, TERMS & RESERVATION PAGE -->
  <div class="content-page">
    <div class="page-header">
      <span>Chouhan Travels &bull; ${tour.title}</span>
      <span>Terms &amp; Reservations</span>
    </div>

    <h2>Inclusions, Exclusions &amp; Booking Terms</h2>
    <p style="font-size: 13px; color: #374151; line-height: 1.6;">
      Every itinerary at Chouhan Travels is fully customizable. You may adjust the duration, select preferred room categories, or add custom excursions across Rajasthan.
    </p>

    <!-- Inclusions & Exclusions Breakdown -->
    <div style="margin-top: 18px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; page-break-inside: avoid; break-inside: avoid;">
      <div style="background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 6px; padding: 14px;">
        <h4 style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #065F46; margin: 0 0 8px;">Key Inclusions</h4>
        <ul style="font-size: 10px; padding-left: 16px; margin: 0; color: #374151; line-height: 1.6;">
          ${tour.signatureInclusions.map((inc) => `<li>${inc}</li>`).join("")}
        </ul>
      </div>
      <div style="background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 6px; padding: 14px;">
        <h4 style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #991B1B; margin: 0 0 8px;">Standard Exclusions</h4>
        <ul style="font-size: 10px; padding-left: 16px; margin: 0; color: #374151; line-height: 1.6;">
          ${tour.standardExclusions.map((exc) => `<li>${exc}</li>`).join("")}
        </ul>
      </div>
    </div>

    <!-- Booking Terms Placeholders -->
    <div style="margin-top: 18px; font-size: 10px; color: #6B7280; line-height: 1.6; background: #FAF7F2; border: 1px solid #E5E0D5; border-radius: 6px; padding: 12px; page-break-inside: avoid; break-inside: avoid;">
      <div style="font-weight: 600; color: #141E28; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px;">Standard Booking Information</div>
      <div><strong>Occupancy Basis:</strong> ${tour.bookingTerms?.occupancy || "Starting rates based on double / twin-share occupancy in verified heritage rooms."}</div>
      <div><strong>Price Validity:</strong> ${tour.bookingTerms?.validity || "Rates valid for the travel dates quoted in your proposal."}</div>
      <div><strong>Taxes &amp; Levies:</strong> ${tour.bookingTerms?.taxes || "Applicable taxes as per prevailing government rules, confirmed in your proposal."}</div>
      <div><strong>Deposit &amp; Cancellation:</strong> ${tour.bookingTerms?.cancellationPolicy || "Booking deposit required to secure palace allocations; balance due prior to arrival. Full cancellation schedule provided in proposal."}</div>
    </div>

    <div style="background: #0D141C; color: #FAF7F2; padding: 22px; border-radius: 8px; margin-top: 24px; page-break-inside: avoid; break-inside: avoid;">
      <h3 style="font-family: 'Cormorant Garamond', serif; font-size: 20px; color: #C59B27; margin: 0 0 8px;">
        To Reserve or Customize This Journey
      </h3>
      <p style="font-size: 11px; color: #E5E0D5; margin-bottom: 12px;">
        Quote Itinerary Reference: <strong>CT-${tour.id.toUpperCase()}</strong> &bull; Starting from <strong>${formattedPrice} per person (${currency})</strong>
      </p>
      <p style="font-size: 10px; color: #A0AEC0; margin-top: -6px; margin-bottom: 12px;">
        Price based on twin-sharing occupancy. International airfare excluded unless specified.
      </p>
      <div style="font-size: 12px; line-height: 1.8;">
        <div><strong>Phone / WhatsApp:</strong> +91 99282 22239</div>
        <div><strong>Email:</strong> ${siteConfig.email}</div>
        <div><strong>Direct Planner:</strong> https://chouhantravels.com/bespoke-planner</div>
      </div>
    </div>

    <div class="page-footer-note">
      <span>Chouhan Travels &bull; chouhantravels.com</span>
      <span>Phone / WhatsApp: +91 99282 22239</span>
    </div>
  </div>

</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
