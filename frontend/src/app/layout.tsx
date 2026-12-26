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
  metadataBase: new URL("https://www.chouhanroutes.in"),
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
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Chouhan Travels | Luxury Rajasthan & Golden Triangle Tours",
    description:
      "Curated private luxury journeys across Delhi, Agra, Jaipur, and the palaces of Rajasthan for discerning American and European travelers.",
    url: "https://www.chouhanroutes.in/",
    siteName: "Chouhan Travels",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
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
