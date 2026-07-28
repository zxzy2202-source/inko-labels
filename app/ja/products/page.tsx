import type { Metadata } from "next";
import LocalizedProductCatalogPage from "@/components/LocalizedProductCatalogPage";
import { localizedProductCatalogCopy } from "@/lib/localized-product-catalog";

const copy = localizedProductCatalogCopy.ja;

export const metadata: Metadata = {
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: "https://inkolabels.com/ja/products",
    languages: { en: "https://inkolabels.com/products", ja: "https://inkolabels.com/ja/products" },
  },
};

export default function ProductsPage() {
  return <LocalizedProductCatalogPage locale="ja" />;
}
