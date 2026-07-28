import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";
import { Barlow_Condensed, DM_Sans } from "next/font/google";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-barlow",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });
const WhatsAppFloat = dynamic(() => import("@/components/WhatsAppFloat"), { ssr: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://inkolabels.com"),
  title: {
    default: "INKO Custom Labels - Application-Fit Custom Label Printing",
    template: "%s | INKO Custom Labels",
  },
  description: "Custom label printing for brands, OEM/ODM factories, contract manufacturers and packaging partners. Application-fit materials, machine-ready rolls and controlled multi-SKU production.",
  keywords: [
    "custom label printing",
    "label manufacturer China",
    "B2B custom labels",
    "cosmetic labels",
    "food packaging labels",
    "beverage labels",
    "pet food labels",
    "waterproof labels",
    "BOPP labels",
    "foil stamping labels",
    "private label printing",
    "OEM label manufacturer",
    "China label factory",
  ],
  authors: [{ name: "INKO Custom Labels", url: "https://inkolabels.com" }],
  creator: "INKO Custom Labels",
  publisher: "INKO Custom Labels",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "INKO Custom Labels - B2B Label Manufacturer China",
    description: "Custom label printing built around packaging, environment, roll specifications and controlled multi-SKU production.",
    type: "website",
    locale: "en_US",
    url: "https://inkolabels.com",
    siteName: "INKO Custom Labels",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "INKO Custom Labels - B2B Label Manufacturer China",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "INKO Custom Labels - B2B Label Manufacturer China",
    description: "Application-fit custom label printing for brands, manufacturers and packaging partners.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://inkolabels.com",
    languages: {
      "en": "https://inkolabels.com",
      "es": "https://inkolabels.com/es",
      "fr": "https://inkolabels.com/fr",
      "pt": "https://inkolabels.com/pt",
      "de": "https://inkolabels.com/de",
      "ru": "https://inkolabels.com/ru",
      "ja": "https://inkolabels.com/ja",
      "ar": "https://inkolabels.com/ar",
      "x-default": "https://inkolabels.com",
    },
  },
  // TODO: replace with real token from Google Search Console → Settings → Ownership verification
  // verification: { google: "YOUR_TOKEN_HERE" },
};

// Global JSON-LD: Organization Schema
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "INKO Custom Labels",
  url: "https://inkolabels.com",
  logo: "https://inkolabels.com/logo.png",
  description: "Custom label printing for brands, OEM/ODM factories, contract manufacturers and packaging partners.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Xi'an",
    addressRegion: "Shaanxi",
    addressCountry: "CN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+86-135-7282-1237",
      contactType: "customer service",
      email: "info@inkolabels.com",
      availableLanguage: ["English", "Chinese"],
    },
  ],
  sameAs: [
    "https://www.alibaba.com/",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${barlowCondensed.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
