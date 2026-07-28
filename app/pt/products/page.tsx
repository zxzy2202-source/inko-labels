import type { Metadata } from "next";
import LocalizedProductCatalogPage from "@/components/LocalizedProductCatalogPage";
import { localizedProductCatalogCopy } from "@/lib/localized-product-catalog";

const copy = localizedProductCatalogCopy.pt;

export const metadata: Metadata = {
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: "https://inkolabels.com/pt/products",
    languages: { en: "https://inkolabels.com/products", pt: "https://inkolabels.com/pt/products" },
  },
};

export default function ProductsPage() {
  return <LocalizedProductCatalogPage locale="pt" />;
}
