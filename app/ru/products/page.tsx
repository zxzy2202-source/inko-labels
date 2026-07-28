import type { Metadata } from "next";
import LocalizedProductCatalogPage from "@/components/LocalizedProductCatalogPage";
import { localizedProductCatalogCopy } from "@/lib/localized-product-catalog";

const copy = localizedProductCatalogCopy.ru;

export const metadata: Metadata = {
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: "https://inkolabels.com/ru/products",
    languages: { en: "https://inkolabels.com/products", ru: "https://inkolabels.com/ru/products" },
  },
};

export default function ProductsPage() {
  return <LocalizedProductCatalogPage locale="ru" />;
}
