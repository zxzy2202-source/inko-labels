import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  FileCheck2,
  Layers3,
  Ruler,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "Label Production Capabilities | INKO Custom Labels" },
  description: "Review label printing, construction, surface protection, die cutting, inspection, slitting and machine-ready roll requirements as one controlled production route.",
  alternates: { canonical: "https://inkolabels.com/capabilities" },
};

const contactHref = {
  pathname: "/contact",
  query: {
    preset: "material-guidance",
    context: "Label Production Capability Review",
    sourcePage: "/capabilities",
  },
  hash: "project-form",
};

const projectInputs = [
  "Application and container",
  "Label construction",
  "Artwork and color targets",
  "Finish and exposure",
  "Die geometry",
  "Roll and line data",
];

const capabilities = [
  {
    icon: Layers3,
    title: "Print and color",
    answer: "Artwork, color targets, opacity and registration are reviewed together.",
    review: "Process and spot colors, white ink, fine text, barcodes and version count.",
    confirm: "Approved artwork, visual target and acceptance method.",
  },
  {
    icon: ShieldCheck,
    title: "Construction and protection",
    answer: "Facestock, adhesive, liner and surface protection are selected as one construction.",
    review: "Package surface, application state, handling, moisture, oil, abrasion and finish.",
    confirm: "Actual container, exposure route, duration and pass criteria.",
  },
  {
    icon: Ruler,
    title: "Die cutting and matrix",
    answer: "Label geometry and material behavior define the converting route.",
    review: "Finished size, corner radius, shape, gap, liner and matrix-removal needs.",
    confirm: "Dieline, tolerance needs and application constraints.",
  },
  {
    icon: ScanLine,
    title: "Inspection and roll delivery",
    answer: "Inspection, slitting and packing are tied to the finished-roll specification.",
    review: "Agreed inspection points, web width, core, outside diameter, unwind and identity.",
    confirm: "Acceptance criteria, applicator limits and packing rules.",
  },
];

const controlRows = [
  {
    label: "Print route",
    input: "Approved artwork, colors, opacity and version ownership",
    control: "Prepress setup, registration points and approved visual reference",
    output: "A defined print target for the selected construction",
  },
  {
    label: "Surface route",
    input: "Handling, exposure, appearance and application conditions",
    control: "Construction and protection options reviewed against those conditions",
    output: "A candidate route that still requires project-specific confirmation",
  },
  {
    label: "Converting route",
    input: "Dieline, material behavior, gap, liner and waste-removal needs",
    control: "Die geometry, matrix removal and finished web reviewed together",
    output: "A roll format aligned with the approved label geometry",
  },
  {
    label: "Delivery route",
    input: "Inspection criteria, applicator limits, SKU identity and packing rules",
    control: "Agreed checks, slitting, winding and roll identification",
    output: "Finished rolls reviewed against the documented order specification",
  },
];

const rollInputs = [
  ["Applicator", "Make, model and available line specification"],
  ["Core and roll", "Core size and maximum outside diameter"],
  ["Unwind", "Inside or outside winding and label orientation"],
  ["Web and gap", "Finished web width, label gap and liner construction"],
  ["Sensing", "Photoelectric, contrast or other sensing requirement"],
  ["Line conditions", "Speed, container presentation and application state"],
  ["Identity", "SKU, artwork version, roll marks and carton separation"],
  ["First-roll review", "Dimensions, winding, sensing and application checks to agree"],
];

const workflow = [
  ["Define", "Collect the package, artwork, construction, exposure and line requirements."],
  ["Review", "Translate those inputs into a candidate production and roll-delivery route."],
  ["Proof / test", "Review artwork or test the construction when project risk and agreed criteria require it."],
  ["Approve", "Record the accepted artwork, construction, roll specification and decision owner."],
  ["Produce", "Run against the approved project specification and agreed control points."],
];

const relatedCapabilities = [
  {
    href: "/capabilities/printing-finishing",
    title: "Printing and finishing",
    description: "Review artwork, color, lamination, die cutting, inspection and slitting as one route.",
  },
  {
    href: "/capabilities/machine-ready-roll-labels",
    title: "Machine-ready roll labels",
    description: "Translate applicator, core, OD, unwind, liner, gap and sensing data into roll controls.",
  },
];

export default function CapabilitiesPage() {
  return (
    <>
      <section className="relative isolate min-h-[660px] overflow-hidden bg-[#0F2744] pt-28 sm:min-h-[620px] lg:min-h-[680px]">
        <Image
          src="/manus-storage/factory-production-line_3b0322fe.jpg"
          alt="Label printing and roll converting production line"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0F2744]/80" />
        <div className="relative mx-auto flex min-h-[532px] max-w-7xl items-end px-4 pb-14 sm:min-h-[492px] sm:px-6 sm:pb-16 lg:min-h-[552px] lg:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F]">Production control and project fit</p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl font-black leading-[0.96] text-white sm:text-6xl lg:text-[4.25rem]">
              Label production capabilities
            </h1>
            <p className="mt-6 max-w-[760px] text-lg leading-8 text-white/80">
              Printing, protection, converting and roll delivery are reviewed as one production route, based on your artwork, label construction, package and line requirements.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={contactHref} className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#E8A020] px-6 font-display text-sm font-bold text-[#0F2744] transition-colors hover:bg-[#F1B94F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Start a specification review <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="#required-inputs" className="inline-flex min-h-12 items-center justify-center border border-white/35 px-6 font-display text-sm font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A020]">
                See the required inputs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="required-inputs" className="scroll-mt-24 border-b border-[#0F2744]/15 bg-[#E8A020]" aria-labelledby="required-inputs-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="required-inputs-title" className="sr-only">Required project inputs</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-6">
            {projectInputs.map((item, index) => (
              <div key={item} className="flex min-h-20 items-center gap-3 border-b border-[#0F2744]/20 py-4 sm:border-e sm:px-4 lg:border-b-0 lg:first:ps-0 lg:last:border-e-0">
                <span className="font-display text-sm font-black text-[#0F2744]/55">0{index + 1}</span>
                <p className="text-sm font-bold leading-5 text-[#0F2744]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="capability-map-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-[#0F2744]/15 pb-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Capability map</p>
              <h2 id="capability-map-title" className="mt-3 font-display text-4xl font-black leading-tight text-[#0F2744] sm:text-5xl">One route, four control areas</h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-gray-600 lg:justify-self-end">
              Equipment is only one part of the decision. The usable route depends on the approved artwork, complete label construction, conversion requirements and the finished roll expected by your operation.
            </p>
          </div>

          <div className="mt-10 grid border-s border-t border-[#0F2744]/15 md:grid-cols-2 xl:grid-cols-4">
            {capabilities.map(({ icon: Icon, title, answer, review, confirm }) => (
              <article key={title} className="border-b border-e border-[#0F2744]/15 p-6 sm:p-7">
                <Icon className="h-7 w-7 text-[#B8730C]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl font-black text-[#0F2744]">{title}</h3>
                <p className="mt-4 min-h-0 text-sm leading-6 text-gray-700 xl:min-h-24">{answer}</p>
                <dl className="mt-6 space-y-5 border-t border-[#0F2744]/12 pt-5">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#0F2744]/60">Review</dt>
                    <dd className="mt-1 text-sm leading-6 text-gray-600">{review}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#0F2744]/60">Confirm</dt>
                    <dd className="mt-1 text-sm leading-6 text-gray-600">{confirm}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7F9] py-16 sm:py-20" aria-labelledby="control-route-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#0F2744]">
              <Image src="/factory.jpg" alt="Printed label rolls being reviewed on a production line" fill sizes="(min-width: 1024px) 43vw, 100vw" className="object-cover" />
            </div>
            <div className="border-x border-b border-[#0F2744]/15 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#B8730C]">Production reference</p>
              <p className="mt-2 text-sm leading-6 text-gray-600">The production image provides process context. It does not establish throughput, defect rate or application performance.</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Control route</p>
            <h2 id="control-route-title" className="mt-3 font-display text-4xl font-black leading-tight text-[#0F2744] sm:text-5xl">Turn project inputs into recorded controls</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600">Each stage starts with buyer or application data and ends with a project-specific output to review. Missing inputs remain open questions rather than assumed specifications.</p>

            <div className="mt-8 border-t border-[#0F2744]/20">
              {controlRows.map((row, index) => (
                <article key={row.label} className="grid gap-4 border-b border-[#0F2744]/15 py-6 sm:grid-cols-[140px_1fr]">
                  <div>
                    <span className="font-display text-sm font-black text-[#B8730C]">0{index + 1}</span>
                    <h3 className="mt-1 font-display text-xl font-black text-[#0F2744]">{row.label}</h3>
                  </div>
                  <dl className="grid gap-4 text-sm leading-6">
                    <div className="grid gap-1 sm:grid-cols-[84px_1fr]"><dt className="font-bold text-[#0F2744]">Input</dt><dd className="text-gray-600">{row.input}</dd></div>
                    <div className="grid gap-1 sm:grid-cols-[84px_1fr]"><dt className="font-bold text-[#0F2744]">Control</dt><dd className="text-gray-600">{row.control}</dd></div>
                    <div className="grid gap-1 sm:grid-cols-[84px_1fr]"><dt className="font-bold text-[#0F2744]">Output</dt><dd className="text-gray-600">{row.output}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="roll-inputs-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Machine-ready delivery</p>
              <h2 id="roll-inputs-title" className="mt-3 font-display text-4xl font-black leading-tight text-[#0F2744] sm:text-5xl">The roll is part of the specification</h2>
              <p className="mt-5 text-base leading-7 text-gray-600">A printable label is not automatically ready for an applicator. Provide the physical roll, sensing and line data before the first production recommendation.</p>
              <Link href="/capabilities/machine-ready-roll-labels" className="mt-7 inline-flex min-h-11 items-center gap-2 font-display text-sm font-bold text-[#0F2744] underline decoration-[#E8A020] decoration-2 underline-offset-4 hover:text-[#B8730C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8A020]">
                Review machine-ready roll requirements <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <dl className="border-s border-t border-[#0F2744]/15 sm:grid sm:grid-cols-2">
              {rollInputs.map(([term, detail]) => (
                <div key={term} className="border-b border-e border-[#0F2744]/15 p-5 sm:p-6">
                  <dt className="flex items-center gap-2 font-display text-lg font-black text-[#0F2744]"><CircleDot className="h-4 w-4 text-[#B8730C]" aria-hidden="true" />{term}</dt>
                  <dd className="mt-2 text-sm leading-6 text-gray-600">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-[#0F2744]/15 bg-[#F5F7F9] py-16 sm:py-20" aria-labelledby="workflow-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Project workflow</p>
            <h2 id="workflow-title" className="mt-3 font-display text-4xl font-black leading-tight text-[#0F2744] sm:text-5xl">Define before production</h2>
            <p className="mt-5 text-base leading-7 text-gray-600">The exact proof, sample or test path depends on project risk, available specifications and the acceptance criteria agreed for the application.</p>
          </div>

          <ol className="mt-10 grid border-s border-t border-[#0F2744]/15 md:grid-cols-5">
            {workflow.map(([title, detail], index) => (
              <li key={title} className="border-b border-e border-[#0F2744]/15 bg-white p-6">
                <span className="flex h-9 w-9 items-center justify-center bg-[#E8A020] font-display text-sm font-black text-[#0F2744]">{index + 1}</span>
                <h3 className="mt-5 font-display text-xl font-black text-[#0F2744]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#0F2744] py-14" aria-labelledby="evidence-title">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F]">Evidence boundary</p>
            <h2 id="evidence-title" className="mt-3 font-display text-3xl font-black text-white sm:text-4xl">Capability supports a defined specification</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              ["Construction-specific", "Material names and finishing options do not guarantee the behavior of the complete label construction."],
              ["Application-specific", "Suitability depends on the actual package, application state, handling and service environment."],
              ["Criteria-agreed", "Inspection coverage, test method and acceptance conditions must be defined for the project."],
            ].map(([title, detail]) => (
              <div key={title} className="border-s border-white/25 ps-5">
                <CheckCircle2 className="h-5 w-5 text-[#F1B94F]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-black text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="related-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Capability details</p>
              <h2 id="related-title" className="mt-3 font-display text-4xl font-black text-[#0F2744]">Review the next specification layer</h2>
            </div>
            <div className="border-t border-[#0F2744]/20">
              {relatedCapabilities.map((item) => (
                <Link key={item.href} href={item.href} className="group grid min-h-28 gap-4 border-b border-[#0F2744]/15 py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A020] sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <h3 className="font-display text-2xl font-black text-[#0F2744] group-hover:text-[#B8730C]">{item.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600">{item.description}</p>
                  </div>
                  <ArrowRight className="h-6 w-6 text-[#B8730C] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E8A020] py-16" aria-labelledby="capability-cta-title">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F2744]/65">Specification review</p>
            <h2 id="capability-cta-title" className="mt-3 max-w-4xl font-display text-4xl font-black leading-tight text-[#0F2744] sm:text-5xl">Bring the package, artwork and production requirements together</h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-[#0F2744]/75">Share what is already known. Open items can be identified during review, and any performance-critical construction should be confirmed under defined project conditions.</p>
          </div>
          <Link href={contactHref} className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#0F2744] px-6 font-display text-sm font-bold text-white transition-colors hover:bg-[#173B62] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Start a specification review <FileCheck2 className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
