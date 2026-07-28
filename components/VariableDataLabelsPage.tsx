import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Barcode,
  CheckCircle2,
  ChevronRight,
  FileText,
  Package,
  Printer,
} from "lucide-react";
import FaqItem from "@/components/FaqItem";
import RelatedProductsSection from "@/components/RelatedProductsSection";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const inquiryHref = {
  pathname: "/contact",
  query: {
    preset: "variable-data-labels",
    context: "Variable Data Labels",
    sourcePage: "/products/variable-data-labels",
  },
  hash: "project-form",
};

const variableFields = [
  {
    icon: Barcode,
    title: "Serial numbers",
    copy: "Sequential or controlled identifiers need a defined owner, range, uniqueness rule and replacement process.",
  },
  {
    icon: Printer,
    title: "Barcodes",
    copy: "Code type, size, quiet zone, contrast, target scanner and verification method should be agreed before production.",
  },
  {
    icon: FileText,
    title: "QR and Data Matrix",
    copy: "Encoded content and destination behavior should be checked from an approved data sample on the target device or scanner.",
  },
  {
    icon: Package,
    title: "Human-readable fields",
    copy: "Lot, date, SKU, language or other variable text needs frozen field rules and a controlled relationship to the artwork.",
  },
] as const;

const workflow = [
  ["01", "Define the data owner", "Confirm who supplies and approves the source, what each field means and how changes are authorized."],
  ["02", "Preflight the source", "Check file version, quantity, range, blank fields, character rules and duplicate risk before layout work."],
  ["03", "Create a controlled batch", "Assign a data batch identity so the proof, production run, waste and final reconciliation refer to the same source."],
  ["04", "Approve layout and scanning", "Review representative records, code dimensions, contrast and the required scanner or device under defined conditions."],
  ["05", "Run the test batch", "Produce an agreed quantity to evaluate print, scan, material, roll construction and downstream handling together."],
  ["06", "Control waste and replacements", "Quarantine rejected labels and define how replacement codes are generated, recorded and prevented from duplicating good output."],
  ["07", "Reconcile rolls and cartons", "Compare approved quantity, produced quantity, waste, replacements and code ranges before release."],
] as const;

const riskRows = [
  {
    risk: "Duplicate or missing codes",
    cause: "Source data, range or replacement logic is not frozen.",
    control: "Preflight, uniqueness check and a controlled replacement record.",
  },
  {
    risk: "Code does not scan",
    cause: "Size, contrast, print quality or scanner conditions are mismatched.",
    control: "Representative proof and a documented test on the target device.",
  },
  {
    risk: "Wrong data in the artwork",
    cause: "Field mapping or artwork version changed after approval.",
    control: "Freeze mapping rules and re-proof after any data or artwork change.",
  },
  {
    risk: "Rejected code enters finished stock",
    cause: "Waste is not isolated or replacement labels are uncontrolled.",
    control: "Waste segregation, replacement authorization and final reconciliation.",
  },
  {
    risk: "Roll or carton range is wrong",
    cause: "Counts and code ranges are not linked to packing identity.",
    control: "Roll/carton range labels and an agreed manual or system cross-check.",
  },
] as const;

const testInputs = [
  "Source data sample, file format, version and data owner",
  "Code type, encoded fields, serial range and uniqueness rule",
  "Label size, material, artwork and representative records",
  "Target scanner or device, scan distance and required test method",
  "Total quantity, SKUs, roll count and acceptable reconciliation method",
  "Core, maximum roll diameter, unwind, gap, liner and labels per roll",
  "Waste, rejected-code and replacement-label rules",
  "Data transfer, access, retention and deletion requirements",
] as const;

const faqs = [
  {
    q: "What is the difference between variable data and serialisation?",
    a: "Variable data means one or more fields can change from label to label. Serialisation adds a controlled uniqueness requirement and often links each identifier to an order, SKU, roll, carton or product record. The data owner and uniqueness rule should be defined before proofing.",
  },
  {
    q: "How are duplicate or missing serial numbers controlled?",
    a: "The project should define the source range, duplicate checks, expected quantity, rejected-label handling and replacement rules. The final release method should reconcile approved data, produced labels, waste and replacements. The exact control and evidence depend on the agreed project workflow.",
  },
  {
    q: "Can you guarantee every barcode or QR code will scan?",
    a: "No universal scan guarantee is appropriate. Scan performance depends on the code type, dimensions, contrast, print quality, surface, scanner, distance and environment. We recommend an agreed proof and test batch using the target device and documented acceptance conditions.",
  },
  {
    q: "What happens to rejected codes and replacement labels?",
    a: "Rejected labels should be isolated and recorded. Replacement identifiers should be generated only through the approved rule so a rejected or previously accepted code is not duplicated. The customer and supplier should agree on the record and reconciliation required.",
  },
  {
    q: "Can variable codes be linked to rolls and cartons?",
    a: "A project can define roll and carton range identification, but the method depends on the data source, sequence, packing plan and required traceability. Share the desired range format and the system or manual check used at receipt.",
  },
  {
    q: "Who is responsible for the source data and regulatory content?",
    a: "The customer owns the source data, business meaning, approvals and regulatory content. Production should follow the approved file and rules. Data security, transfer, access, retention and deletion expectations should be agreed before files are exchanged.",
  },
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Products", item: "https://inkolabels.com/products" },
        { "@type": "ListItem", position: 2, name: "Variable Data Labels", item: "https://inkolabels.com/products/variable-data-labels" },
      ],
    },
  ],
};

export function LegacyVariableDataLabelsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="overflow-hidden bg-[#0F2744] pb-16 pt-28 text-white lg:pb-24 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 pb-6 text-sm text-white/50">
            <Link href="/products" className="transition-colors hover:text-[#E8A020]">Products</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white/80">Variable Data Labels</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#E8A020]">Controlled data to finished rolls</p>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[0.98] text-white sm:text-5xl lg:text-[3.5rem]">
                Custom Variable Data Labels for Serial Numbers, Barcodes and QR Codes
              </h1>
              <p className="mt-6 max-w-[62ch] text-base leading-7 text-white/72 sm:text-lg sm:leading-8">
                Variable data labels carry a unique serial number, barcode, QR code, Data Matrix or changing field on each label. A controlled project defines the source data, print and scan method, rejected codes, replacements and roll specifications before a test batch is approved for production.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={inquiryHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-[#E8A020] px-6 py-3 text-sm font-bold uppercase text-[#0F2744] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Test a variable-data batch <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="#workflow" className="inline-flex min-h-12 items-center justify-center gap-2 rounded border border-white/35 px-6 py-3 text-sm font-bold uppercase text-white transition-colors hover:border-white hover:bg-white hover:text-[#0F2744]">
                  Review the workflow <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-5 max-w-[66ch] text-sm leading-6 text-white/50">
                For quality, operations, packaging, data and procurement teams that need controlled identifiers rather than a generic printed barcode.
              </p>
            </div>

            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/12 bg-[#18385D]">
                <Image
                  src="/manus-storage/product-industrial-labels_6294141b.jpg"
                  alt="Industrial product containers with printed identification labels and barcodes"
                  fill
                  priority
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-white/45">Application reference: dense product identification, human-readable data and linear barcodes on industrial containers.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-[#E8A020]" aria-label="Variable data project controls">
        <div className="mx-auto grid max-w-7xl gap-px bg-[#0F2744]/20 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {["Controlled source data", "Representative scan proof", "Waste and replacement rules", "Roll and carton reconciliation"].map((item) => (
            <div key={item} className="flex min-h-20 items-center gap-3 bg-[#E8A020] px-4 py-4 text-sm font-bold uppercase leading-5 text-[#0F2744]">
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" /> {item}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8730C]">What changes per label</p>
              <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">Define the variable field before choosing the process</h2>
            </div>
            <p className="max-w-[65ch] leading-7 text-gray-600">
              A static barcode repeats the same content. Variable data changes by label; serialisation adds uniqueness and traceable association. The production and validation scope depends on which of these outcomes the project actually requires.
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-7 border-t border-gray-300 pt-7 md:grid-cols-2">
            {variableFields.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="grid gap-4 border-b border-gray-200 pb-7 sm:grid-cols-[48px_1fr]">
                <Icon className="h-6 w-6 text-[#E8A020]" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-[#0F2744]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="scroll-mt-24 bg-[#0F2744] py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E8A020]">Controlled workflow</p>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight sm:text-4xl">From source file to released roll range</h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-white/68">The workflow is the product. Print clarity alone does not prevent wrong records, duplicate replacements or a mismatch between the labels and their packing identity.</p>
          </div>

          <ol className="mt-10 grid gap-x-12 gap-y-8 border-t border-white/20 pt-8 md:grid-cols-2">
            {workflow.map(([number, title, copy]) => (
              <li key={number} className="grid gap-4 border-b border-white/15 pb-8 sm:grid-cols-[56px_1fr]">
                <span className="font-display text-2xl font-black text-[#E8A020]">{number}</span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 max-w-[58ch] text-sm leading-6 text-white/62">{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8730C]">Failure modes</p>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">Control the error behind the visible code</h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">The relevant acceptance test should target the actual failure risk. The same printed code can pass one scanner and fail another, while a readable code can still belong to the wrong SKU or range.</p>
          </div>

          <div className="mt-10 hidden overflow-hidden rounded-lg border border-gray-200 bg-white md:block">
            <table className="w-full border-collapse text-left">
              <thead className="bg-[#0F2744] text-white">
                <tr>
                  <th scope="col" className="w-[24%] px-6 py-4 text-xs font-bold uppercase">Failure risk</th>
                  <th scope="col" className="w-[34%] px-6 py-4 text-xs font-bold uppercase">Typical cause</th>
                  <th scope="col" className="px-6 py-4 text-xs font-bold uppercase">Control to define</th>
                </tr>
              </thead>
              <tbody>
                {riskRows.map((row) => (
                  <tr key={row.risk} className="border-t border-gray-200 first:border-t-0">
                    <th scope="row" className="px-6 py-5 align-top font-bold text-[#0F2744]">{row.risk}</th>
                    <td className="px-6 py-5 align-top text-sm leading-6 text-gray-600">{row.cause}</td>
                    <td className="px-6 py-5 align-top text-sm leading-6 text-gray-600">{row.control}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 space-y-4 md:hidden">
            {riskRows.map((row) => (
              <article key={row.risk} className="rounded-lg border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-[#0F2744]">{row.risk}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600"><strong className="text-[#0F2744]">Cause:</strong> {row.cause}</p>
                <p className="mt-3 border-t border-gray-100 pt-3 text-sm leading-6 text-gray-600"><strong className="text-[#0F2744]">Control:</strong> {row.control}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-16 lg:px-8">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
              <Image
                src="/manus-storage/factory-production-line_3b0322fe.jpg"
                alt="Roll-fed label production line used to prepare printed label webs for finishing"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 text-xs leading-5 text-gray-500">Production reference: variable-data requirements still need to be coordinated with label construction, finishing and final roll delivery.</figcaption>
          </figure>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8730C]">Test-batch inputs</p>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">Send the facts that make verification meaningful</h2>
            <p className="mt-5 max-w-[62ch] leading-7 text-gray-600">A useful test batch links the data, code, scanner, material and roll format. Missing one of these inputs can produce a proof that looks correct but does not represent the production task.</p>
            <div className="mt-7 border-t border-gray-200">
              {testInputs.map((item) => (
                <div key={item} className="flex items-start gap-3 border-b border-gray-200 py-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E8A020]" aria-hidden="true" />
                  <span className="text-sm leading-6 text-[#0F2744]">{item}</span>
                </div>
              ))}
            </div>
            <Link href={inquiryHref} className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded bg-[#0F2744] px-6 py-3 text-sm font-bold uppercase text-white transition-colors hover:bg-[#E8A020] hover:text-[#0F2744]">
              Test a variable-data batch <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.68fr_1.32fr] lg:gap-16 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black text-[#0F2744] sm:text-4xl">Variable data label FAQ</h2>
            <p className="mt-5 max-w-[44ch] leading-7 text-gray-600">Direct answers for quality, data and operations teams defining a controlled label project.</p>
            <div className="mt-8 border-t border-gray-300 pt-6">
              <p className="flex items-center gap-2 text-sm font-bold text-[#0F2744]"><AlertTriangle className="h-4 w-4 text-[#E8A020]" aria-hidden="true" /> Evidence boundary</p>
              <p className="mt-3 max-w-[46ch] text-sm leading-6 text-gray-600">Scanning, uniqueness and data-control claims remain conditional on the approved source, code, device and verification record. The page does not promise universal compatibility or replace customer regulatory approval.</p>
            </div>
            <div className="mt-7 space-y-3 text-sm">
              <Link href="/products/multi-sku-short-run-labels" className="flex items-center gap-2 font-bold text-[#0F2744] hover:text-[#B8730C]"><ChevronRight className="h-4 w-4 text-[#E8A020]" />Multi-SKU label control</Link>
              <Link href="/capabilities/machine-ready-roll-labels" className="flex items-center gap-2 font-bold text-[#0F2744] hover:text-[#B8730C]"><ChevronRight className="h-4 w-4 text-[#E8A020]" />Machine-ready roll specifications</Link>
              <Link href="/capabilities/printing-finishing" className="flex items-center gap-2 font-bold text-[#0F2744] hover:text-[#B8730C]"><ChevronRight className="h-4 w-4 text-[#E8A020]" />Printing and finishing review</Link>
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white px-5 sm:px-7">
            {faqs.map((faq) => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      <RelatedProductsSection
        eyebrow="Related production paths"
        title="Continue the Label System Review"
        items={[
          {
            href: "/products/multi-sku-short-run-labels",
            title: "Multi-SKU Short-Run Labels",
            description: "Control artwork revisions, quantities and pack identity across multiple label versions.",
            image: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
          },
          {
            href: "/capabilities/machine-ready-roll-labels",
            title: "Machine-Ready Roll Labels",
            description: "Match core, unwind, gap, liner and roll diameter to the intended labeling operation.",
            image: "/manus-storage/factory-production-line_3b0322fe.jpg",
          },
          {
            href: "/products/pet-durable-film-labels",
            title: "PET & Durable Film Labels",
            description: "Review durable film when identification must withstand defined abrasion or chemical exposure.",
            image: "/manus-storage/product-industrial-labels_6294141b.jpg",
          },
        ]}
        viewAllHref="/products"
        viewAllLabel="View all product paths"
      />

      <section className="bg-[#E8A020] py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">Start with a controlled data sample</h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#0F2744]/78">Share the code type, data range, target scanner, validation method and roll requirements so the next step answers the real production risk.</p>
          </div>
          <Link href={inquiryHref} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded bg-[#0F2744] px-7 py-3 text-sm font-bold uppercase text-white transition-colors hover:bg-white hover:text-[#0F2744]">
            Test a variable-data batch <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

function VariableDataWorkflowGuide() {
  return (
    <>
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">What changes per label</p>
              <h2
                className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Define the Variable Field Before Choosing the Process
              </h2>
            </div>
            <p className="max-w-[65ch] leading-7 text-gray-600">
              A static barcode repeats the same content. Variable data changes by label; serialisation adds uniqueness
              and traceable association. The production and validation scope depends on the required outcome.
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-7 border-t border-gray-300 pt-7 md:grid-cols-2">
            {variableFields.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="grid gap-4 border-b border-gray-200 pb-7 sm:grid-cols-[48px_1fr]">
                <Icon className="h-6 w-6 text-[#E8A020]" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-[#0F2744]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Controlled workflow</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              From Source File to Released Roll Range
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-white/70">
              Print clarity alone does not prevent wrong records, duplicate replacements or a mismatch between labels
              and packing identity. The workflow is part of the product specification.
            </p>
          </div>

          <ol className="mt-10 grid gap-x-12 gap-y-8 border-t border-white/20 pt-8 md:grid-cols-2">
            {workflow.map(([number, title, copy]) => (
              <li key={number} className="grid gap-4 border-b border-white/15 pb-8 sm:grid-cols-[56px_1fr]">
                <span className="font-display text-2xl font-black text-[#E8A020]">{number}</span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 max-w-[58ch] text-sm leading-6 text-white/65">{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

const variableDataConfig: ProductPageConfig = {
  slug: "variable-data-labels",
  heroTitle: "Custom Variable Data Labels",
  heroBadge: "Controlled Data to Finished Rolls",
  heroDescription:
    "Variable data labels carry a unique serial number, barcode, QR code, Data Matrix or changing field on each label. Define the source data, print and scan method, rejected codes, replacements and roll specifications before approving a test batch.",
  heroHighlights: [
    "Serial numbers, barcodes, QR codes and changing text fields",
    "Representative scan proof using the agreed device and conditions",
    "Waste, replacement, roll-range and carton reconciliation rules",
  ],
  heroImage: "/manus-storage/product-industrial-labels_6294141b.jpg",
  heroImageAlt: "Industrial product containers with identification labels and barcodes",
  heroImageCaption: "Variable identification, human-readable data and barcode fields",
  heroBadgeIcon: Barcode,
  heroSecondaryLabel: "Review the Workflow",
  heroSecondaryHref: "#workflow",
  contactPreset: "variable-data-labels",
  contactContext: "Variable Data Labels",

  trustBarItems: [
    { label: "Controlled source data" },
    { label: "Representative scan proof" },
    { label: "Waste and replacement rules" },
    { label: "Roll and carton reconciliation" },
  ],

  painPointsTitle: "Control the Error Behind the Visible Code",
  painPointsIntro:
    "The acceptance test should target the actual failure risk. A readable code can still belong to the wrong SKU or range, while the same code can pass one scanner and fail another.",
  painPoints: riskRows.map((row, index) => ({
    problem: row.risk,
    consequence:
      index === 0
        ? "The released sequence can no longer be reconciled reliably to the approved source."
        : index === 1
          ? "Downstream receiving, production or consumer interaction may fail under the intended scan conditions."
          : index === 2
            ? "A technically readable label can carry the wrong approved business information."
            : index === 3
              ? "A rejected or duplicate identifier can enter finished stock and compromise traceability."
              : "Receiving teams cannot reliably match the physical roll or carton to the expected code range.",
    cause: row.cause,
    fix: row.control,
    accent: ["#E8A020", "#2563EB", "#7C3AED", "#059669", "#DC2626"][index],
  })),
  extraSection: <VariableDataWorkflowGuide />,

  segmentsTitle: "Choose the Control Level by Variable Field",
  segmentsIntro:
    "Different variable fields create different ownership, proofing and verification requirements. Define the business outcome before choosing the production process.",
  segments: [
    {
      title: "Serial & Sequence Labels",
      copy: "Controlled identifiers require an owner, approved range, uniqueness rule and replacement method.",
      checklist: [
        variableFields[0].copy,
        "Define expected quantity, start and end values, and permitted gaps.",
        "Agree how rolls and cartons identify their contained ranges.",
      ],
      color: "#B8730C",
    },
    {
      title: "Barcode & Scanner Projects",
      copy: "Code geometry and print quality must be evaluated with the intended scanner and operating conditions.",
      checklist: [
        variableFields[1].copy,
        variableFields[2].copy,
        "Document the device, distance, orientation and pass criteria used for approval.",
      ],
      color: "#2563EB",
    },
    {
      title: "Variable Text & Multi-SKU Data",
      copy: "Lot, date, language and SKU fields need frozen mapping rules and controlled artwork relationships.",
      checklist: [
        variableFields[3].copy,
        "Define blank-field, character and overflow rules before proofing.",
        "Re-proof after any artwork, mapping or source-data change.",
      ],
      color: "#7C3AED",
    },
  ],

  galleryTitle: "Variable Data in the Production Context",
  gallery: [
    {
      title: "Dense Product Identification",
      copy: "Human-readable fields and machine-readable codes must stay associated with the approved product record.",
      src: "/manus-storage/product-industrial-labels_6294141b.jpg",
      alt: "Industrial containers with printed identification labels",
      position: "object-center",
    },
    {
      title: "Roll Production & Finishing",
      copy: "Data controls must coordinate with facestock, finishing, roll direction and final packing identity.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll-fed label production line for printed label webs",
      position: "object-center",
    },
  ],

  materialsTitle: "Production Decisions That Affect Variable Data",
  materialsIntro:
    "Variable content is only one part of the construction. The source, code, scanner, label material and roll delivery format must be tested together.",
  materials: [
    {
      material: "Source Data & Field Mapping",
      rating: "Data control",
      ratingLabel: "Decision Area",
      bestFor: "Serials, lots, dates, SKUs, languages and linked fields",
      notes: "Freeze file version, field meaning, quantity, range, blanks, characters and duplicate rules.",
      recommended: true,
    },
    {
      material: "Code Geometry & Contrast",
      rating: "Scan control",
      ratingLabel: "Decision Area",
      bestFor: "Linear barcodes, QR codes and Data Matrix",
      notes: "Confirm dimensions, quiet zone, contrast, surface and representative target-device testing.",
    },
    {
      material: "Facestock, Ink & Finish",
      rating: "Print construction",
      ratingLabel: "Decision Area",
      bestFor: "The defined package, environment and service life",
      notes: "Confirm durability without reducing code contrast or scanner performance.",
    },
    {
      material: "Roll & Packing Specification",
      rating: "Delivery control",
      ratingLabel: "Decision Area",
      bestFor: "Machine application, roll ranges and carton reconciliation",
      notes: "Confirm core, diameter, unwind, gap, liner, labels per roll and range identification.",
    },
  ],

  showWhySection: false,
  whyTitle: "Variable Data Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Variable Data Control Credentials",
  trustIntro: "Credential claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: workflow.slice(0, 4).map(([, title, detail]) => ({ title, detail })),

  reviewChecklist: testInputs,
  specItems: [
    { term: "Variable fields", detail: "Serials, barcodes, QR/Data Matrix, lot, date, SKU and language" },
    { term: "Source control", detail: "Owner, version, quantity, range, mapping and uniqueness rules" },
    { term: "Scan validation", detail: "Target device, distance, conditions and agreed acceptance method" },
    { term: "Replacement control", detail: "Waste isolation, authorization and duplicate prevention" },
    { term: "Roll delivery", detail: "Core, unwind, gap, liner, roll count and range identity" },
    { term: "Data handling", detail: "Transfer, access, retention and deletion requirements" },
  ],
  industriesServed: [
    "Industrial Identification",
    "Logistics",
    "Electronics",
    "Laboratory",
    "Pharmaceutical",
    "Multi-SKU Packaging",
  ],

  faqTitle: "Variable Data Label FAQ",
  faqIntro:
    "Direct answers for quality, data and operations teams defining a controlled label project. Compatibility remains conditional on the approved source, code, device and verification record.",
  faqs,

  ctaTitle: "Start With a Controlled Data Sample",
  ctaDescription:
    "Share the code type, data range, target scanner, validation method and roll requirements so the next step answers the real production risk.",
  ctaLabel: "Test a Variable-Data Batch",

  relatedProducts: [
    {
      href: "/products/multi-sku-short-run-labels",
      title: "Multi-SKU Short-Run Labels",
      description: "Control artwork revisions, quantities and pack identity across multiple label versions.",
      image: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
      imageAlt: "Multiple printed label designs arranged for a product range",
    },
    {
      href: "/capabilities/machine-ready-roll-labels",
      title: "Machine-Ready Roll Labels",
      description: "Match core, unwind, gap, liner and roll diameter to the intended labeling operation.",
      image: "/manus-storage/factory-production-line_3b0322fe.jpg",
      imageAlt: "Roll labels on a production finishing line",
    },
    {
      href: "/products/pet-durable-film-labels",
      title: "PET & Durable Film Labels",
      description: "Review durable film for defined abrasion or chemical exposure conditions.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Durable identification labels on industrial containers",
    },
  ],
  relatedViewAllHref: "/products",
  relatedViewAllLabel: "View all product paths",
  breadcrumb: [],
};

export default function VariableDataLabelsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <ProductPageTemplate config={variableDataConfig} />
    </>
  );
}
