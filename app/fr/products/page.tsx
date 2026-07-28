import type { Metadata } from "next";
import LocalizedProductCatalogPage from "@/components/LocalizedProductCatalogPage";
import { localizedProductCatalogCopy } from "@/lib/localized-product-catalog";

const copy = localizedProductCatalogCopy.fr;

export const metadata: Metadata = {
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: "https://inkolabels.com/fr/products",
    languages: { en: "https://inkolabels.com/products", fr: "https://inkolabels.com/fr/products" },
  },
};

export default function ProductsPage() {
  return <LocalizedProductCatalogPage locale="fr" />;
}
