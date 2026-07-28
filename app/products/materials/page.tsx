import type { Metadata } from "next";
import { Layers3 } from "lucide-react";
import CatalogHubPage from "@/components/CatalogHubPage";
import { catalogPaths } from "@/lib/label-catalog";

const path = catalogPaths.find((item) => item.key === "materials")!;

export const metadata: Metadata = {
  title: "Label Materials for Product Packaging",
  description: "Compare paper, BOPP, PET and specialty label materials around the actual container, environment and finish requirements.",
  alternates: { canonical: "https://inkolabels.com/products/materials" },
};

export default function Page() {
  return <CatalogHubPage path={path} icon={Layers3} />;
}
