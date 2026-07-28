import type { Metadata } from "next";
import WaterproofLabelsPage from "@/components/WaterproofLabelsPage";

const title = "Water- and Condensation-Resistant Labels | INKO";
const description =
  "Specify wet-use labels around condensation, splash, package state, temperature, duration and pass criteria. Start a real-package application review with INKO.";
const canonical = "https://inkolabels.com/products/waterproof-condensation-resistant-labels";
const image = "https://inkolabels.com/manus-storage/product-hero-beverage.jpg";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "waterproof labels",
    "waterproof labels for bottles",
    "condensation resistant labels",
    "moisture resistant labels",
    "wet use labels",
  ],
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    type: "website",
    images: [{ url: image, alt: "Printed labels on beverage bottles prepared for condensation review" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function Page() {
  return <WaterproofLabelsPage />;
}
