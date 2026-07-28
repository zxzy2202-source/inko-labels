"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, FileCheck2, Layers3, PackageCheck } from "lucide-react";
import { useState } from "react";

type RouteMode = "label-type" | "application";

type RouteItem = {
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
};

const labelTypes: RouteItem[] = [
  {
    title: "Labels by industry",
    description: "Start with the product, package and use conditions your team already knows.",
    href: "/products/by-industry",
    image: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
    alt: "Custom labels across bottles, jars and packaged products",
  },
  {
    title: "Label materials",
    description: "Compare paper, BOPP, PET and specialty facestocks as parts of a complete construction.",
    href: "/products/materials",
    image: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
    alt: "Printed labels with varied materials and finishes on cosmetic packaging",
  },
  {
    title: "Performance labels",
    description: "Define exposure to moisture, oil, cold, chemicals or tampering before material review.",
    href: "/products/performance",
    image: "/manus-storage/product-industrial-labels_6294141b.jpg",
    alt: "Durable printed labels on industrial containers",
  },
  {
    title: "Roll and print formats",
    description: "Match core, unwind, roll diameter and packing to manual or machine application.",
    href: "/products/roll-labels",
    image: "/manus-storage/factory-production-line_3b0322fe.jpg",
    alt: "Printed roll labels moving through production equipment",
  },
];

const applications: RouteItem[] = [
  {
    title: "Beverage bottles",
    description: "Review condensation, container surface, visual finish and application speed.",
    href: "/products/beverage-bottle-labels",
    image: "/manus-storage/product-hero-beverage.jpg",
    alt: "Custom labels applied to beverage bottles",
  },
  {
    title: "Food packaging",
    description: "Plan labels around jars, bottles, pouches, handling and storage conditions.",
    href: "/products/food-packaging-labels",
    image: "/manus-storage/product-food-labels_1701c8ab.jpg",
    alt: "Custom labels on food packaging",
  },
  {
    title: "Supplements",
    description: "Organize detailed copy, SKU versions and finish requirements for bottles and jars.",
    href: "/products/supplement-labels",
    image: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
    alt: "Custom labels on supplement bottles",
  },
  {
    title: "Cosmetics and skincare",
    description: "Review small containers, curved surfaces, product contact and premium finishes.",
    href: "/products/cosmetic-labels",
    image: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
    alt: "Custom labels on cosmetic and skincare packaging",
  },
];

const projectStatuses = [
  {
    title: "Artwork is ready",
    detail: "Check dimensions, versions and roll requirements before quotation.",
    preset: "artwork-ready",
    context: "Artwork Ready Label Project",
  },
  {
    title: "I need material guidance",
    detail: "Start with the package surface, contents and use environment.",
    preset: "material-guidance",
    context: "Label Material Guidance",
  },
  {
    title: "I am comparing constructions",
    detail: "Share the options, reference sample and pass criteria being considered.",
    preset: "construction-comparison",
    context: "Label Construction Comparison",
  },
] as const;

const readinessItems = [
  "Label dimensions or dieline",
  "Package surface and use environment",
  "Artwork file or current design status",
  "Order quantity and delivery destination",
  "Required finish or reference sample",
];

const reviewSteps = [
  { title: "Project details", detail: "Confirm the package, exposure, quantity and application method." },
  { title: "Artwork and construction", detail: "Review versions, facestock, adhesive, print and protection together." },
  { title: "Sample and specification", detail: "Define what needs to be checked on the actual package before release." },
  { title: "Production release", detail: "Use the approved artwork, roll details, inspection points and packing identity." },
];

function contactHref(preset: string, context: string) {
  return `/contact?preset=${preset}&context=${encodeURIComponent(context)}&sourcePage=%2F#project-form`;
}

export default function HomeProjectRouter() {
  const [mode, setMode] = useState<RouteMode>("label-type");
  const routes = mode === "label-type" ? labelTypes : applications;

  return (
    <>
      <section id="project-router" className="scroll-mt-24 bg-[#F4F6F8] py-16 sm:py-20" aria-labelledby="project-router-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Start with what you know</p>
              <h2 id="project-router-title" className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">Find the right route into your label project</h2>
            </div>
            <p className="max-w-2xl leading-7 text-gray-600 lg:justify-self-end">Choose by label requirement or packaging application. The next review connects the package, adhesive, printed surface, protection and delivery format.</p>
          </div>

          <div className="mt-10 grid grid-cols-2 border border-[#0F2744]/20 bg-white p-1 sm:w-[430px]" aria-label="Choose a label browsing route">
            <button type="button" aria-pressed={mode === "label-type"} onClick={() => setMode("label-type")} className={`min-h-11 px-4 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A020] ${mode === "label-type" ? "bg-[#0F2744] text-white" : "text-[#0F2744] hover:bg-[#0F2744]/5"}`}>By label need</button>
            <button type="button" aria-pressed={mode === "application"} onClick={() => setMode("application")} className={`min-h-11 px-4 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A020] ${mode === "application" ? "bg-[#0F2744] text-white" : "text-[#0F2744] hover:bg-[#0F2744]/5"}`}>By application</button>
          </div>

          <div className="mt-6 grid gap-px overflow-hidden border border-[#0F2744]/15 bg-[#0F2744]/15 sm:grid-cols-2 lg:grid-cols-4">
            {routes.map((route) => (
              <Link key={route.href} href={route.href} className="group min-w-0 bg-white focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8A020]">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                  <Image src={route.image} alt={route.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                </div>
                <div className="min-h-[180px] p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-[#0F2744] group-hover:text-[#B8730C]">{route.title}</h3>
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[#B8730C] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{route.description}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 border-t border-[#0F2744]/20 pt-8">
            <p className="text-sm font-bold text-[#0F2744]">Where is your project now?</p>
            <div className="mt-4 grid gap-px overflow-hidden border border-[#0F2744]/15 bg-[#0F2744]/15 md:grid-cols-3">
              {projectStatuses.map((status) => (
                <Link key={status.preset} href={contactHref(status.preset, status.context)} className="group flex min-h-[150px] min-w-0 flex-col bg-white p-5 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8A020]">
                  <span className="flex items-start justify-between gap-4 font-bold text-[#0F2744] group-hover:text-[#B8730C]">{status.title}<ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-[#B8730C] transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                  <span className="mt-3 text-sm leading-6 text-gray-600">{status.detail}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="project-readiness-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <ClipboardCheck className="h-9 w-9 text-[#B8730C]" aria-hidden="true" />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Prepare your brief</p>
            <h2 id="project-readiness-title" className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">Bring the details you already have</h2>
            <p className="mt-5 max-w-xl leading-7 text-gray-600">This checklist helps organize a useful first review. Missing information can be identified during the project discussion.</p>
            <fieldset className="mt-8 grid gap-3">
              <legend className="sr-only">Project information checklist</legend>
              {readinessItems.map((item) => (
                <label key={item} className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-[#0F2744]/15 py-3 text-sm font-medium text-[#0F2744]">
                  <input type="checkbox" className="h-5 w-5 accent-[#0F2744]" />
                  {item}
                </label>
              ))}
            </fieldset>
          </div>

          <div className="border border-[#0F2744]/15 bg-[#F4F6F8] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <FileCheck2 className="h-7 w-7 text-[#B8730C]" aria-hidden="true" />
              <h3 className="font-display text-3xl font-black text-[#0F2744]">How the project is reviewed</h3>
            </div>
            <ol className="mt-8 grid gap-0">
              {reviewSteps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[44px_1fr] gap-4 border-t border-[#0F2744]/15 py-5 first:border-t-0 first:pt-0">
                  <span className="flex h-9 w-9 items-center justify-center bg-[#0F2744] font-display text-lg font-black text-white">{String(index + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[#0F2744]">{step.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 grid gap-3 border-t border-[#0F2744]/15 pt-6 sm:grid-cols-3">
              {[{ icon: Layers3, label: "Construction reviewed" }, { icon: PackageCheck, label: "Roll details confirmed" }, { icon: CheckCircle2, label: "Release points recorded" }].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-xs font-bold text-[#0F2744]"><Icon className="h-4 w-4 shrink-0 text-[#B8730C]" aria-hidden="true" />{label}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
