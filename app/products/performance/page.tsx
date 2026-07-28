import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import CatalogHubPage from "@/components/CatalogHubPage";
import { catalogPaths } from "@/lib/label-catalog";

const path = catalogPaths.find((item) => item.key === "performance")!;

export const metadata: Metadata = {
  title: "Performance and Specialty Labels",
  description: "Define water, oil, freezer, chemical and security label requirements with explicit test conditions and application details.",
  alternates: { canonical: "https://inkolabels.com/products/performance" },
};

export default function Page() {
  return <CatalogHubPage path={path} icon={ShieldCheck} />;
}
