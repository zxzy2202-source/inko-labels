import type { Metadata } from "next";
import LocalizedProductCatalogPage from "@/components/LocalizedProductCatalogPage";
import { localizedProductCatalogCopy } from "@/lib/localized-product-catalog";

const copy = localizedProductCatalogCopy.es;

export const metadata: Metadata = {
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: "https://inkolabels.com/es/products",
    languages: { en: "https://inkolabels.com/products", es: "https://inkolabels.com/es/products" },
  },
};

export default function ProductsPage() {
  return <LocalizedProductCatalogPage locale="es" />;
}
