import type { Metadata } from "next";
import { Factory } from "lucide-react";
import CapabilityBriefPage from "@/components/CapabilityBriefPage";

export const metadata: Metadata = {
  title: "Label Printing and Finishing for Pressure-Sensitive Rolls",
  description: "Review flexographic printing, lamination, die cutting, inspection and slitting around artwork, material, durability and roll delivery requirements.",
  alternates: { canonical: "https://inkolabels.com/capabilities/printing-finishing" },
};

const brief = {
  title: "Label Printing & Finishing for Custom Pressure-Sensitive Rolls",
  intro: "Printing and finishing are selected from the artwork, material, durability, die-cut and final roll requirements. The process is reviewed as one production route.",
  answer: "Current production routes include seven-color flexographic printing, inline lamination and die cutting, construction-dependent adhesive-side printing, separate thermal lamination, and inspection-slitting lines.",
  image: "/factory.jpg",
  imageAlt: "Custom label printing and finishing equipment",
  reviewTitle: "Production inputs to confirm",
  reviewItems: ["Facestock, adhesive and liner construction", "Artwork, process colors and spot-color targets", "White ink, opacity and adhesive-side content where applicable", "Gloss, matte or protective lamination requirements", "Die shape, corner radius, gap and waste removal", "Inspection criteria and acceptable defect standard", "Finished width, core, roll diameter and unwind", "SKU identity, packing marks and change control"],
  processTitle: "One route from approved artwork to finished rolls",
  processItems: [
    { title: "Prepress review", detail: "Check artwork, color, opacity, die and version requirements." },
    { title: "Print and protect", detail: "Select the print and lamination route around the approved construction." },
    { title: "Die cut and inspect", detail: "Control label geometry, matrix removal and agreed inspection points." },
    { title: "Slit and pack", detail: "Finish rolls to the confirmed web, core, diameter, unwind and identity requirements." },
  ],
};

export default function Page() { return <CapabilityBriefPage brief={brief} icon={Factory} />; }
