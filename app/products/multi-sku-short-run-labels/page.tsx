import type { Metadata } from "next";
import MultiSkuShortRunLabelsPage from "@/components/MultiSkuShortRunLabelsPage";

const title = "Multi-SKU Short-Run Labels with Version Control | INKO Labels";
const description =
  "Plan multi-SKU short-run labels around per-version quantities, artwork revisions, approval owners, barcode rules, roll separation and controlled repeat orders.";
const canonical = "https://inkolabels.com/products/multi-sku-short-run-labels";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "multi SKU labels",
    "short run labels",
    "version controlled labels",
    "multi language labels",
    "cosmetic launch labels",
  ],
  alternates: {
    canonical,
  },
  openGraph: {
    title,
    description,
    type: "website",
    url: canonical,
    images: [
      {
        url: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
        alt: "Printed labels for a multi-SKU cosmetic product family",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/manus-storage/product-cosmetic-labels_3696937e.jpg"],
  },
};

export default function Page() {
  return <MultiSkuShortRunLabelsPage />;
}
