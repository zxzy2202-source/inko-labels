import type { Metadata } from "next";
import { Disc3 } from "lucide-react";
import CatalogHubPage from "@/components/CatalogHubPage";
import { catalogPaths } from "@/lib/label-catalog";

const path = catalogPaths.find((item) => item.key === "rolls")!;

export const metadata: Metadata = {
  title: "Custom Roll Labels and Printing Formats",
  description: "Review custom roll labels by applicator, core, roll diameter, unwind, liner, gap, sensing and packing requirements.",
  alternates: { canonical: "https://inkolabels.com/products/roll-labels" },
};

export default function Page() {
  return <CatalogHubPage path={path} icon={Disc3} />;
}
