import type { Metadata } from "next";
import { Factory } from "lucide-react";
import CatalogHubPage from "@/components/CatalogHubPage";
import { catalogPaths } from "@/lib/label-catalog";

const path = catalogPaths.find((item) => item.key === "industry")!;

export const metadata: Metadata = {
  title: "Custom Labels by Industry",
  description: "Explore custom label constructions by packaging industry, container, environment and production requirements.",
  alternates: { canonical: "https://inkolabels.com/products/by-industry" },
};

export default function Page() {
  return <CatalogHubPage path={path} icon={Factory} />;
}
