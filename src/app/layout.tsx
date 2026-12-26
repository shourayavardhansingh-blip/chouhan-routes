import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyEnquiryBar } from "@/components/layout/StickyEnquiryBar";
import { CookieConsentBanner } from "@/components/layout/CookieConsentBanner";
import { TravelAgencyJsonLd } from "@/components/seo/JsonLd";
import { CurrencyProvider } from "@/context/CurrencyContext";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Chouhan Travels | Luxury Rajasthan & Golden Triangle Tours",
  description:
    "Curated private luxury journeys across Delhi, Agra, Jaipur, and the palaces of Rajasthan for discerning American and European travelers.",
  keywords: [
    "luxury Golden Triangle tour",
    "private Rajasthan tour",
    "Udaipur luxury travel",
    "Ranthambore tiger safari package",
    "Chouhan Travels",
  ],
  icons: {
    icon: [
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico?v=2" }],
    apple: [
      { url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-haveli text-indigo antialiased font-sans">
        <CurrencyProvider>
          <TravelAgencyJsonLd />
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <StickyEnquiryBar />
          <CookieConsentBanner />
        </CurrencyProvider>
      </body>
    </html>
  );
}
