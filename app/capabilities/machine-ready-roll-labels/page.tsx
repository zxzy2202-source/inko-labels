import type { Metadata } from "next";
import { ScanLine } from "lucide-react";
import CapabilityBriefPage from "@/components/CapabilityBriefPage";

export const metadata: Metadata = {
  title: "Machine-Ready Roll Labels for Automatic Applicators",
  description: "Review label rolls against applicator, core, roll diameter, unwind, liner, gap, sensing, line speed and container requirements.",
  alternates: { canonical: "https://inkolabels.com/capabilities/machine-ready-roll-labels" },
};

const brief = {
  title: "Machine-Ready Roll Labels for Automatic Applicators",
  intro: "Roll labels should be built around the applicator and production line, not only the label artwork. Send the line specification before the first production roll.",
  answer: "Machine-ready roll labels must match the applicator, core, roll diameter, unwind, liner, gap, sensor and line speed. Those requirements are translated into die-cutting, slitting, inspection and roll-packing controls.",
  image: "/manus-storage/factory-production-line_3b0322fe.jpg",
  imageAlt: "Label printing and roll converting production line",
  reviewTitle: "Line specifications to confirm",
  reviewItems: ["Applicator make and model", "Line speed and container presentation", "Core size and maximum roll diameter", "Inside or outside unwind direction", "Label gap, web width and liner", "Photoelectric or ultrasonic sensing method", "Die shape and matrix removal requirements", "First-roll trial and change-control expectations"],
  processTitle: "From line data to the first controlled roll",
  processItems: [
    { title: "Collect line data", detail: "Confirm the applicator, container, speed, sensing and physical roll limits." },
    { title: "Convert the specification", detail: "Translate the line requirements into die, web, liner, core and unwind controls." },
    { title: "Review the first roll", detail: "Check dimensions, winding, sensing and application behavior before scale-up." },
    { title: "Control repeat orders", detail: "Keep approved roll and artwork specifications tied to the production job." },
  ],
  contactHref: {
    pathname: "/contact",
    query: {
      preset: "machine-ready-roll-labels",
      context: "Machine-Ready Roll Labels for Automatic Applicators",
      sourcePage: "/capabilities/machine-ready-roll-labels",
    },
    hash: "project-form",
  },
  ctaLabel: "Start machine-ready roll brief",
  ctaNote: "Send the applicator, core, max OD, unwind, gap, liner and sensing details so the first recommendation is tied to the real line.",
};

export default function Page() { return <CapabilityBriefPage brief={brief} icon={ScanLine} />; }
