import type { Metadata } from "next";
import LocalizedProductCatalogPage from "@/components/LocalizedProductCatalogPage";
import { localizedProductCatalogCopy } from "@/lib/localized-product-catalog";

const copy = localizedProductCatalogCopy.de;

export const metadata: Metadata = {
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: "https://inkolabels.com/de/products",
    languages: { en: "https://inkolabels.com/products", de: "https://inkolabels.com/de/products" },
  },
};

export default function ProductsPage() {
  return <LocalizedProductCatalogPage locale="de" />;
}
