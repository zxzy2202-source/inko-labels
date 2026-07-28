import type { Metadata } from "next";
import OilResistantLabelsPage from "@/components/OilResistantLabelsPage";

const title = "Oil-Resistant Labels for Defined Product Contact | INKO Labels";
const description =
  "Review oil-resistant labels around the actual formula, contact route, duration, package surface, print protection and pass criteria before approving the construction.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "oil resistant labels",
    "essential oil labels",
    "skincare oil labels",
    "lubricant labels",
    "custom cosmetic labels",
  ],
  alternates: {
    canonical: "https://inkolabels.com/products/oil-resistant-labels",
  },
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://inkolabels.com/products/oil-resistant-labels",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function Page() {
  return <OilResistantLabelsPage />;
}
