import { Barcode, Boxes, FileCheck2, Languages } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const multiSkuFaqs = [
  {
    q: "What does multi-SKU short-run label planning solve?",
    a: "It creates a controlled way to release multiple related versions without treating the combined label count as the only planning input. The SKU matrix, artwork identity, approval ownership, quantity per version, code rules and packing separation all need to remain aligned.",
  },
  {
    q: "Should a multi-SKU project be quoted only by total label quantity?",
    a: "No. Total quantity is one input, but version count, quantity distribution, label dimensions, construction, decoration, proofing, variable data and finished-roll separation also affect the practical production path and quote.",
  },
  {
    q: "Can different languages, shades or sizes share one label project?",
    a: "They can be reviewed as one product family when the shared and changing elements are clearly mapped. Each version still needs its own approved file identity, quantity, code rules and packing instructions.",
  },
  {
    q: "How should barcode or QR differences be controlled?",
    a: "Assign the approved code value to the correct SKU and artwork revision, confirm size and quiet-zone requirements, and define the scan or data-verification step before release. Variable or serialized data needs an additional source-data and reconciliation plan.",
  },
  {
    q: "How are repeat orders protected from version drift?",
    a: "Use a stable SKU identifier, approved artwork revision, construction record and roll or carton identity for each version. A reorder should state whether it repeats the approved record or introduces a controlled change.",
  },
  {
    q: "How are minimum quantity and production timing confirmed?",
    a: "They are confirmed after the version matrix, per-SKU quantities, artwork status, construction, decoration, proofing scope, packing rules and required approval sequence have been reviewed.",
  },
] as const;

function VersionControlGuide() {
  const matrixFields = [
    {
      title: "SKU and version identity",
      icon: Boxes,
      copy: "Give every shade, size, language, region or seasonal version a stable identifier.",
      verify: "List the SKU name, version code, market and the exact elements that change or remain shared.",
    },
    {
      title: "Artwork and approval ownership",
      icon: FileCheck2,
      copy: "Connect each production file to a revision, proof status and named approval owner.",
      verify: "Record the file name, revision, approval date, approver and whether copy, color or codes are still open.",
    },
    {
      title: "Barcode and language rules",
      icon: Barcode,
      copy: "Keep product codes, QR destinations and language copy attached to the correct version.",
      verify: "Map each value to its SKU, define validation requirements and prevent copied codes from moving between files.",
    },
    {
      title: "Roll, carton and reorder identity",
      icon: Languages,
      copy: "Separate finished versions so receiving, packing and replenishment do not recreate mix-ups.",
      verify: "Define roll labels, carton marks, packing sequence, allowed mixing and the identity required on a repeat order.",
    },
  ] as const;

  const releaseGates = [
    "One matrix lists every SKU, version code and reason for variation",
    "Quantity is confirmed per version, including any approved overrun or shortage rule",
    "Every production file has a unique revision and named approval owner",
    "Barcode, QR, lot, expiry or variable fields are mapped to the correct SKU",
    "Shared size, material, adhesive, print and finish are identified with all exceptions",
    "Proofing scope states whether approval is digital, physical or package-based",
    "Roll separation, core, unwind, gap, carton marks and packing order are defined",
    "The reorder rule distinguishes an unchanged repeat from a controlled revision",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Version matrix</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Control What Changes Across Every SKU
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              A product family may share its construction and visual system while changing shade, size, language, claims, ingredients or codes. The matrix makes those differences explicit before files are released.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {matrixFields.map(({ title, icon: Icon, copy, verify }) => (
              <article key={title} className="border-t-2 border-[#2563EB] bg-white p-6 shadow-sm">
                <Icon className="h-6 w-6 text-[#2563EB]" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold text-[#0F2744]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{copy}</p>
                <p className="mt-5 border-t border-gray-200 pt-5 text-sm leading-6 text-[#0F2744]"><strong>Verify:</strong> {verify}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sku-release-gates" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Release control</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Eight Gates Before a Multi-Version Batch Is Released
            </h2>
          </div>
          <ol className="mt-10 grid gap-x-12 gap-y-6 border-t border-white/20 pt-8 md:grid-cols-2">
            {releaseGates.map((item, index) => (
              <li key={item} className="flex items-start gap-4 border-b border-white/15 pb-6">
                <span className="w-8 shrink-0 font-display text-xl font-black text-[#E8A020]">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-sm leading-6 text-white/75">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

const config: ProductPageConfig = {
  slug: "multi-sku-short-run-labels",
  heroTitle: "Multi-SKU Short-Run Labels with Controlled Version Release",
  heroBadge: "SKU and artwork control",
  heroDescription:
    "Short-run planning for a product family starts with version accuracy, not a generic minimum quantity. Map every SKU, per-version quantity, artwork revision, approval owner, code rule and packing identity before selecting the production path.",
  heroHighlights: [
    "Shade, size, language, region, claim and seasonal differences mapped by SKU",
    "Artwork revision, approval owner and barcode or variable-data rules controlled before release",
    "Roll separation, carton identity and repeat-order logic defined for each version",
  ],
  heroImage: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  heroImageAlt: "Printed cosmetic labels representing multiple product versions",
  heroImageCaption: "Product family, version matrix and finished-roll identity reviewed as one supply program",
  heroBadgeIcon: Boxes,
  heroSecondaryLabel: "Review the Release Gates",
  heroSecondaryHref: "#sku-release-gates",
  contactPreset: "multi-sku-short-run-labels",
  contactContext: "Multi-SKU Short-Run Labels",

  trustBarItems: [
    { label: "SKU matrix defined" },
    { label: "Quantity split confirmed" },
    { label: "Artwork revisions controlled" },
    { label: "Packing identity agreed" },
  ],

  detailImages: [
    {
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "Printed labels for cosmetic and skincare product variants",
      caption: "Shade and size families · Artwork revisions · Per-SKU quantity planning",
    },
    {
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll label production prepared for controlled version separation",
      caption: "Roll identity · Carton marks · Replenishment record",
    },
  ],

  painPointsTitle: "Four Common Multi-SKU Release Failures",
  painPointsIntro:
    "Short batches do not remove operational risk. Similar files, uneven quantities and incomplete packing rules can make version errors more expensive than the labels themselves.",
  painPoints: [
    {
      problem: "The total quantity hides the SKU split",
      consequence: "One version can be overproduced while another cannot support the launch or replenishment plan.",
      cause: "The brief states only a combined quantity and omits the required quantity, priority and approval status of each version.",
      fix: "Confirm a line-by-line quantity matrix before quoting and release, including how changes to one version affect the rest of the set.",
      accent: "#2563EB",
    },
    {
      problem: "Near-identical artwork is released incorrectly",
      consequence: "Language, claim, ingredient, shade or size information can appear on the wrong package.",
      cause: "File names, revision identity and approval ownership are not tied to a stable SKU record.",
      fix: "Assign one approved revision and owner to every SKU, then freeze the release matrix before production files move forward.",
      accent: "#B8730C",
    },
    {
      problem: "Codes move between versions",
      consequence: "A barcode, QR destination, lot field or other identifier may no longer match the labeled product.",
      cause: "Code values are copied visually without a controlled mapping and defined validation step.",
      fix: "Map each code to the SKU and artwork revision, then document the required scan, data or human-readable verification before release.",
      accent: "#0F766E",
    },
    {
      problem: "Finished rolls lose their identity",
      consequence: "Correctly printed labels can still be mixed during receiving, packing, application or repeat ordering.",
      cause: "Roll labels, carton marks, packing sequence and replenishment references were not agreed before finishing.",
      fix: "Define separation and identification rules for every version, and carry the approved SKU and revision into the reorder record.",
      accent: "#7C3AED",
    },
  ],
  extraSection: <VersionControlGuide />,

  segmentsTitle: "Multi-Version Labels by Program Type",
  segmentsIntro:
    "The same control model supports launches, regional packs and repeat replenishment, but each program needs its own version logic and release sequence.",
  segments: [
    {
      title: "Shade, Scent and Size Families",
      copy: "Closely related cosmetic, personal-care and specialty-product versions often share layout and construction while changing identifiers, color cues or net contents.",
      checklist: ["Map every shade, scent or size code", "Confirm quantity and artwork status by version", "Separate rolls and cartons for downstream use"],
      color: "#2563EB",
    },
    {
      title: "Language and Regional Versions",
      copy: "Regional copy, ingredients, claims and codes can change without altering the core package, making controlled file ownership essential.",
      checklist: ["Assign language and market to each SKU", "Lock approved copy and code values", "Keep regional versions identifiable after printing"],
      color: "#B8730C",
    },
    {
      title: "Trials, Seasons and Replenishment",
      copy: "Market tests and seasonal programs need change control that can distinguish a one-time release from a repeatable approved version.",
      checklist: ["State whether the run is trial or repeat", "Record approved construction and decoration", "Define the change path for the next order"],
      color: "#0F766E",
    },
  ],

  galleryTitle: "Multi-SKU Labels Across the Supply Workflow",
  gallery: [
    {
      title: "Related product versions",
      copy: "Shared brand architecture is separated from the shade, size, language, code and quantity fields that vary by SKU.",
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "A family of printed cosmetic and skincare labels",
      position: "object-center",
    },
    {
      title: "Controlled roll production",
      copy: "Production and finishing requirements are connected to the approved version matrix rather than a combined label count alone.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll label production equipment for controlled multi-version output",
      position: "object-center",
    },
    {
      title: "Pack and application context",
      copy: "Container geometry, label panel and application method stay part of the review even when the main challenge is version control.",
      src: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
      alt: "Printed labels shown across several package formats",
      position: "object-center",
    },
  ],

  materialsTitle: "Production Decisions for Multi-SKU Short Runs",
  materialsIntro:
    "Production method and construction are selected after the version matrix is known. Quantity distribution, label size, shared materials, decoration, data variation, repeat pattern and approval scope all affect the decision.",
  materials: [
    {
      material: "Digitally Printed Construction",
      rating: "Version flexibility",
      ratingLabel: "Decision Factor",
      bestFor: "Projects with several versions, changing quantities or artwork that requires a flexible release structure",
      notes: "Review the actual construction, decoration, color expectations and repeat requirements; digital production is not an automatic fit for every short run.",
      recommended: true,
    },
    {
      material: "Flexographic Construction",
      rating: "Repeat program review",
      ratingLabel: "Decision Factor",
      bestFor: "Version sets with stable construction and quantity patterns where tooling and repeat requirements can be evaluated together",
      notes: "Confirm version count, quantity per SKU, decoration, setup and reorder pattern before selecting this route.",
    },
    {
      material: "Shared Film or Paper Family",
      rating: "Common construction",
      ratingLabel: "Decision Factor",
      bestFor: "Related SKUs that can use the same facestock, adhesive, liner and finish",
      notes: "List every material or finish exception; similar artwork does not prove that all packages share the same application conditions.",
    },
    {
      material: "Variable-Data Workflow",
      rating: "Controlled data fields",
      ratingLabel: "Decision Factor",
      bestFor: "Projects where codes, lots, expiry dates, serials or other fields change within or between SKUs",
      notes: "Define source-data ownership, field mapping, validation, range identity, reconciliation and replacement rules before production.",
    },
  ],

  showWhySection: false,
  whyTitle: "Multi-SKU Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Multi-SKU Supply Documentation",
  trustIntro: "Performance and credential claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Product family, SKU count and the reason each version differs",
    "Quantity required for every SKU instead of only the combined total",
    "Artwork file name, revision, proof status and approval owner for each version",
    "Barcode, QR, lot, expiry, serial or other variable-data rules",
    "Label dimensions, package material, curvature and application method",
    "Shared facestock, adhesive, liner, print and finish plus every exception",
    "Roll separation, core, unwind, gap, roll diameter, carton marks and packing sequence",
    "Reorder identity and the process for introducing a controlled change",
  ],
  specItems: [
    { term: "Version matrix", detail: "SKU, market, language, size, shade, code and artwork revision mapped line by line" },
    { term: "Quantity", detail: "Confirmed per SKU with project-specific production and packing review" },
    { term: "Production path", detail: "Selected after construction, version count, quantity distribution, decoration and repeat pattern review" },
    { term: "Release control", detail: "Approval owner, proof scope, code validation and file freeze defined before production" },
    { term: "MOQ", detail: "Confirmed after the complete SKU matrix and construction are reviewed" },
    { term: "Lead time", detail: "Confirmed after artwork, approval sequence, production path and packing scope are agreed" },
  ],
  industriesServed: ["Cosmetics", "Skincare", "Personal Care", "Specialty Food", "Beverage", "Private Label Programs"],

  faqTitle: "Multi-SKU Short-Run Label Questions",
  faqIntro:
    "These answers focus on version accuracy, release ownership and replenishment control. Project quantities and timing are confirmed only after the full matrix is reviewed.",
  faqs: multiSkuFaqs,

  ctaTitle: "Build the SKU Matrix Before Releasing the Labels",
  ctaDescription:
    "Share the product family, version count, quantity per SKU, artwork status, code rules, construction and packing requirements. The first review can then address version risk and the practical production path.",
  ctaLabel: "Start a Multi-SKU Brief",

  relatedProducts: [
    {
      href: "/products/variable-data-labels",
      title: "Variable Data Labels",
      description: "Controlled source data, barcode or serial fields, verification and finished-range reconciliation.",
      image: "/manus-storage/factory-production-line_3b0322fe.jpg",
      imageAlt: "Variable-data roll label production",
    },
    {
      href: "/products/cosmetic-labels",
      title: "Cosmetic and Skincare Labels",
      description: "Container-led label selection for bottles, jars and tubes with formula and finish review.",
      image: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      imageAlt: "Printed labels on cosmetic and skincare packaging",
    },
    {
      href: "/products/roll-labels",
      title: "Custom Roll Labels",
      description: "Roll construction reviewed around application method, winding, core, gap, liner and finished-roll format.",
      image: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
      imageAlt: "Custom labels supplied in roll format",
    },
    {
      href: "/capabilities/machine-ready-roll-labels",
      title: "Machine-Ready Roll Labels",
      description: "Applicator inputs translated into controlled core, unwind, gap, liner and roll-diameter requirements.",
      image: "/manus-storage/factory-production-line_3b0322fe.jpg",
      imageAlt: "Machine-ready roll label production",
    },
  ],
  relatedViewAllHref: "/products",
  relatedViewAllLabel: "View all label products",

  breadcrumb: [],
};

export default function MultiSkuShortRunLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
