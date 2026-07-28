import type { Metadata } from "next";
import LocalizedHomePage from "@/components/LocalizedHomePage";
import { getLocalizedHomeCopy, localizedHomeAlternates } from "@/lib/localized-home";

const copy = getLocalizedHomeCopy("en");

export const metadata: Metadata = {
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: "https://inkolabels.com",
    languages: localizedHomeAlternates,
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    url: "https://inkolabels.com",
    images: [{ url: "/manus-storage/hero-labels-showcase_bfe5db00.jpg", width: 1200, height: 630, alt: "Custom printed labels on packaged products" }],
  },
};

export default function HomePage() {
  return <LocalizedHomePage locale="en" />;
}
