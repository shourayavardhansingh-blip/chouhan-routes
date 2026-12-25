# Changelog

All notable changes to the Chouhan Travels luxury tour operator platform are documented in this file.

---

## [Fix Pass: Header, Card Layout & Currency Switching] - 2026-11-05

### Summary of Completed Fixes

#### A. Header Layout (`src/components/layout/Header.tsx`, `MegaMenu.tsx`)
1. **Identical Nav Item Styling:** Standardized all desktop navigation items (`Destinations`, `Tours`, `Route Builder`, `Stays`, `Experiences`, `Guides`, `About`) to share the exact same typography: `font-sans text-xs font-medium uppercase tracking-wider text-indigo hover:text-terracotta transition-colors py-2 whitespace-nowrap`. The "Destinations" dropdown button now shares the identical uppercase nav font style as all other links.
2. **Whitespace & Flex Layout:** Added `whitespace-nowrap` to every nav item and the CTA. Designed a resilient flex layout: brand logo fixed left (`shrink-0`), nav items with consistent `gap-6 2xl:gap-7`, and the primary CTA pinned right (`shrink-0`).
3. **Shortened Labels:** Shortened desktop navigation labels to concise, luxury-standard terms:
   - "Tours & Circuits" $\rightarrow$ **"Tours"**
   - "Route Builder Helper" $\rightarrow$ **"Route Builder"**
   - "Palaces & Stays" $\rightarrow$ **"Stays"**
   - "Experiences", "Guides", and "About" retained as concise single words.
4. **CTA Single-Line & Guaranteed Spacing:** Ensured the "Plan Your Journey" CTA is strictly a single line (`whitespace-nowrap px-5`), never wraps, and includes an explicit `ml-6` boundary guaranteeing $\ge 24\text{px}$ clearance between "About" and the CTA across all desktop viewport widths.
5. **Responsive Nav Breakpoint & Global Viewport Optimization:**
   - Designed navigation to suit the most widely used PC, laptop, and mobile viewports globally (e.g. 1920x1080, 1536x864, 1366x768, 1280x800, and 1024x768):
     - **All PCs and Laptops ($\ge 1024\text{px}$, `lg` breakpoint):** The full desktop navigation (`Destinations`, `Tours`, `Route Builder`, `Stays`, `Experiences`, `Guides`, `About`) and the **"Plan Your Journey"** button remain visible on the header with zero hamburger menu collapse, single-line labels, and $\ge 24\text{px}$ clearance.
     - **Mobile Viewports ($< 1024\text{px}$ down to 375px):** Kept the top utility strip visible with direct WhatsApp link, phone call link, and currency selector (`USD`, `EUR`, `GBP`, `INR`), plus added a direct WhatsApp action icon on the header row right alongside the hamburger button so users never need to open the drawer just to reach direct concierge contacts.
6. **Logo Tagline Ellipsis Fix:** Removed `truncate` from the brand sub-header (`"Royal Rajasthan Journeys"`), ensuring the full title renders crisply without truncated ellipsis (`"ROYAL RAJASTHAN JOURNEY…"`) at any viewport.
7. **Consistent Utility Bar Icons:** Harmonized icon dimensions in the top desktop utility strip so both WhatsApp (`MessageCircle`) and Phone (`Phone`) icons render with matching `w-3.5 h-3.5` geometry.

---

#### B. Tour Cards (`src/components/ui/TourCard.tsx`, `CarouselContainer.tsx`)
8. **Stacked Pricing & Single-Line CTA:** Replaced side-by-side action row with a structured vertical stack inside the card footer:
   - Row 1: `PriceBadge` and occupancy label (`From $X,XXX pp`) with room for multi-digit amounts.
   - Row 2: Prominent indicative rate disclaimer (*"Approximate, based on indicative rates. Final price confirmed in your proposal."*).
   - Row 3: Full-width `"View Itinerary"` button (`w-full whitespace-nowrap justify-center`). Guarantees zero right-edge overflow across any viewport or grid column width.
9. **Equal Height Cards & Footer Alignment:** Applied `flex flex-col h-full` on `<article>`, added `flex flex-col h-full` to carousel item wrappers, and placed `mt-auto` on the card action footer. All tour cards in any row maintain equal height, and their price rows and action buttons line up across the entire grid.
10. **Removed Feature Text Truncation:** Replaced truncated feature strings (`"Sanitized Chauffeur Cruiser & VIP …"`) with concise luxury phrasing (`"Private Chauffeur & VIP Meet"` and `"Premier Palace Suites"`) with `leading-tight` and no trailing ellipsis.

---

#### C. Currency Switcher System (`src/lib/currency.ts`, `src/context/CurrencyContext.tsx`)
11. **Central CurrencyContext & Provider:** Created `CurrencyProvider` wrapped around the entire application in `src/app/layout.tsx`. Supports `USD` (default), `EUR`, `GBP`, and `INR`. Safely synchronizes with `localStorage` inside `useEffect` post-hydration to eliminate React hydration mismatch warnings.
12. **Currency Conversion & Formatting Library:** Implemented `src/lib/currency.ts` containing:
   - Static indicative exchange rates relative to USD (`USD: 1.0`, `EUR: 0.92`, `GBP: 0.79`, `INR: 83.5`).
   - `convertPrice(usdAmount, targetCurrency)` with sensible luxury rounding (nearest 10 for USD, nearest 50 for EUR/GBP, nearest 500 for INR).
   - `formatPrice(amount, currency, includeSymbol)` using `Intl.NumberFormat` with Indian numbering system grouping for INR (`en-IN`, e.g. ₹4,05,000) and standard grouping for Western currencies (`en-US`, 0 decimals).
13. **Header & MobileNav Switcher Integration:** Wired both the desktop top utility bar switcher and the `MobileNav` drawer switcher directly to `useCurrency()`. Added `aria-pressed` states and active pill styling for keyboard accessibility.
14. **Universal Component Consumption:**
   - `PriceBadge.tsx`: Automatically converts and formats prices from the active currency context.
   - `TourCard.tsx`: Displays converted prices on the homepage carousel and tours index.
   - `StickyBookingCard.tsx`: Removed local currency state; now consumes the shared global currency context.
   - Lookbook PDF Route (`/api/tours/[slug]/pdf`): Supports `?currency=` query parameter, displaying converted rates and indicative disclaimers on both cover and reservation pages.
   - `PdfDownloadButton.tsx`: Passes active selected currency to lookbook download links.
15. **Price Disclaimer & Claims Registry Update:** Added disclaimer note (*"Approximate, based on indicative rates. Final price confirmed in your proposal."*) near prices across cards, booking widgets, and PDF lookbooks. Updated `docs/claims-to-verify.md` under `CLM-013` documenting static exchange rates as placeholders to be replaced by live feeds prior to production.

---

### Verification & Testing Report

1. **Pre-Fix Failure Proof:**
   - Ran `frontend/tests/fix-pass.spec.ts` against the pre-fixed codebase.
   - Confirmed 5/5 test failures: header layout overlapping/wrapping at 1024px, 1280px, 1440px, and 1920px, plus failed currency switching.
2. **Post-Fix Test Execution:**
   - Ran `npm run typecheck`: **0 errors**.
   - Ran `npm run lint`: **0 warnings, 0 errors**.
   - Executed full Playwright test suite (**25/25 passed**):
     - `tests/content.spec.ts`: 8/8 tests passed (data integrity, 20 destinations, 20 tours, multi-currency contracts, routing engine).
     - `tests/fix-pass.spec.ts`: 5/5 tests passed (1024px, 1280px, 1440px, 1920px desktop layout tests, card button boundaries, currency switching & reload persistence).
     - `tests/overflow.spec.ts`: 12/12 tests passed (mobile 375px/390px, tablet 768px, desktop 1280px/1920px, hero single-line CTAs, 44px touch targets, zero WCAG AA color-contrast violations via Axe-Core).

### Limitations / Environmental Notes
- **Concurrent `next build` File Locking:** When the Next.js dev server (`next dev`) is active on port 3001, running a standalone `next build` against the same `.next` folder in a Windows OneDrive synced directory triggers transient file lock (`EPERM`) errors. This is an expected Windows OS file-locking constraint when two separate Next processes access the same build target simultaneously. TypeScript compilation (`tsc --noEmit`), linting (`next lint`), and full Playwright end-to-end tests against the active server run cleanly and pass 100%.
