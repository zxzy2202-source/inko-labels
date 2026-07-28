import type { Metadata } from "next";
import LocalizedProductCatalogPage from "@/components/LocalizedProductCatalogPage";
import { localizedProductCatalogCopy } from "@/lib/localized-product-catalog";

const copy = localizedProductCatalogCopy.ar;

export const metadata: Metadata = {
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: "https://inkolabels.com/ar/products",
    languages: { en: "https://inkolabels.com/products", ar: "https://inkolabels.com/ar/products" },
  },
};

export default function ProductsPage() {
  return <LocalizedProductCatalogPage locale="ar" />;
}
