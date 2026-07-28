import { Barcode, FlaskConical, ScanLine, Snowflake } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const peptideVialFaqs = [
  {
    q: "What is the smallest peptide or vial label you can produce?",
    a: "The workable size is confirmed from the vial diameter, usable panel, copy, barcode, die tolerance, liner and application method. A fill volume alone does not define the label dimensions. Review a final-size proof and a physical label on the intended vial before production approval.",
  },
  {
    q: "Can each vial label carry a different lot, expiry date, barcode or serial number?",
    a: "Variable data can be reviewed when the source file, field rules, sequence controls, symbology, quiet zones, verification method and exception handling are defined. Representative output should be scanned and reconciled before the production workflow is approved.",
  },
  {
    q: "Are these labels suitable for frozen or cold-chain storage?",
    a: "Suitability depends on the vial surface, application temperature, adhesive dwell time, service temperature, condensation, freeze-thaw cycles and storage duration. Define those conditions and test the complete construction on representative vials; the material name alone is not a temperature rating.",
  },
  {
    q: "Are peptide vial labels GMP compliant?",
    a: "A label supplier cannot determine compliance for the finished pharmaceutical or research product. The customer should define the applicable market, quality system, approved materials, documentation, artwork controls and release process. Available construction and production records can then be reviewed against that approved specification.",
  },
  {
    q: "How should tiny text and barcodes be approved?",
    a: "Approve them at final size using the intended print process, substrate, finish and scanner. Check character height, line weight, contrast, quiet zones, curvature, overlaminate and the viewing or scanning conditions rather than relying only on an enlarged screen proof.",
  },
  {
    q: "How are quantity, lead time and samples confirmed?",
    a: "They are confirmed after the vial geometry, construction, artwork versions, variable-data scope, inspection plan, sample type and roll specification are reviewed. Projects with many strengths, languages or serialized records require a version matrix before schedule approval.",
  },
] as const;

function VialVerificationGuide() {
  const checks = [
    {
      title: "Vial geometry",
      icon: FlaskConical,
      copy: "Measure diameter, taper, shoulder and the uninterrupted panel instead of selecting dimensions from nominal fill volume.",
      verify: "Apply a physical sample and inspect leading and trailing edges after the defined dwell time.",
    },
    {
      title: "Microcopy",
      icon: ScanLine,
      copy: "Evaluate required copy, line weight and contrast at final printed size on the selected facestock and finish.",
      verify: "Approve an actual-size proof under the intended viewing conditions before releasing artwork.",
    },
    {
      title: "Barcode and variable data",
      icon: Barcode,
      copy: "Define symbology, data fields, quiet zones, sequence rules and scanner conditions before building the production file.",
      verify: "Scan representative labels on curved vials and reconcile variable records against the approved source.",
    },
    {
      title: "Storage journey",
      icon: Snowflake,
      copy: "Separate application temperature from service temperature, condensation, freeze-thaw cycling and chemical contact.",
      verify: "Test representative filled or equivalent vials for the required duration and agreed pass criteria.",
    },
  ] as const;

  const releaseInputs = [
    "Vial material, coating, diameter, taper and usable label panel",
    "Application temperature, surface preparation and adhesive dwell time",
    "Storage temperature range, duration, condensation and freeze-thaw cycles",
    "Required copy, minimum text, languages, strengths and artwork versions",
    "Barcode or QR symbology, data fields, quiet zones and scanner setup",
    "Lot, expiry, serial or other variable-data source and reconciliation rules",
    "Chemical, alcohol, disinfectant or handling exposure and pass criteria",
    "Manual or automatic application, core, unwind, liner, gap and roll diameter",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Verification sequence</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Approve the Vial, Print and Data Together
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              A compact label can fit the dieline and still fail in use. Geometry, legibility, machine-readable data and storage conditions need separate checks before one construction is released.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {checks.map(({ title, icon: Icon, copy, verify }) => (
              <article key={title} className="border-t-2 border-[#E8A020] bg-white p-6 shadow-sm">
                <Icon className="h-6 w-6 text-[#B8730C]" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold text-[#0F2744]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{copy}</p>
                <p className="mt-5 border-t border-gray-200 pt-5 text-sm leading-6 text-[#0F2744]"><strong>Verify:</strong> {verify}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="release-checklist" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Release inputs</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Eight Inputs Before Sample Approval
            </h2>
          </div>
          <ol className="mt-10 grid gap-x-12 gap-y-6 border-t border-white/20 pt-8 md:grid-cols-2">
            {releaseInputs.map((item, index) => (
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
  slug: "peptide-vial-labels",
  heroTitle: "Peptide and Small Vial Labels",
  heroBadge: "Vial, print and data review",
  heroDescription:
    "Small vial label performance depends on the container geometry, final-size legibility, machine-readable data, application conditions and storage journey. Define those inputs before confirming the facestock, adhesive, print protection, dimensions and inspection plan.",
  heroHighlights: [
    "Vial diameter, taper and usable panel measured before sizing",
    "Microcopy and barcodes checked at final size on the curved container",
    "Cold storage, chemical contact and variable data validated to defined criteria",
  ],
  heroImage: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
  heroImageAlt: "Compact labeled bottles used to review small-format label geometry and legibility",
  heroImageCaption: "Small-format identification · Final-size proofing · Controlled version review",
  heroBadgeIcon: FlaskConical,
  heroSecondaryLabel: "Review the Release Checklist",
  heroSecondaryHref: "#release-checklist",
  contactPreset: "peptide-vial-labels",
  contactContext: "Peptide and Small Vial Label Application Review",

  trustBarItems: [
    { label: "Vial geometry measured" },
    { label: "Final-size copy reviewed" },
    { label: "Barcode method defined" },
    { label: "Storage conditions documented" },
  ],
  detailImages: [
    {
      src: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
      alt: "Close view of compact bottle labels with detailed printed information",
      caption: "Container fit · Fine-copy hierarchy · Version and coding space",
    },
  ],

  painPointsTitle: "Four Common Small Vial Label Failures",
  painPointsIntro:
    "Small-format failures usually come from a mismatch between container curvature, information density, data verification and service conditions rather than from print resolution alone.",
  painPoints: [
    {
      problem: "Edges lift on a tight vial radius",
      consequence: "The label catches during handling, obscures copy at the overlap or detaches during storage.",
      cause: "Label width, facestock stiffness, edge position, adhesive or dwell conditions do not suit the actual vial surface.",
      fix: "Measure the usable panel, review edge placement and test the construction on representative vials after the defined dwell time.",
      accent: "#B8730C",
    },
    {
      problem: "Microcopy becomes unreadable",
      consequence: "Strength, handling information or identification details cannot be reviewed reliably at normal size.",
      cause: "Artwork was approved enlarged on screen without considering substrate, dot gain, line weight, finish and curvature.",
      fix: "Approve an actual-size printed proof and define minimum legibility criteria before artwork release.",
      accent: "#2563EB",
    },
    {
      problem: "Barcode scans flat but fails on the vial",
      consequence: "Receiving, dispensing or traceability workflows require manual intervention and create data risk.",
      cause: "Quiet zones, orientation, contrast, curvature, overlaminate or scanner conditions were not tested together.",
      fix: "Scan representative codes on labeled vials using the intended equipment and agreed acceptance method.",
      accent: "#0F766E",
    },
    {
      problem: "Storage or disinfectant exposure damages identification",
      consequence: "Adhesion, print or variable information degrades before the required storage period ends.",
      cause: "Application temperature, service temperature, condensation, cycling or chemical contact was treated as one generic durability claim.",
      fix: "Define each exposure, duration and pass criterion, then test the complete construction under representative conditions.",
      accent: "#7C3AED",
    },
  ],
  extraSection: <VialVerificationGuide />,

  segmentsTitle: "Small Vial Labels by Identification Task",
  segmentsIntro:
    "Research samples, controlled production batches and secondary identification packs place different demands on copy, coding, inspection and documentation.",
  segments: [
    {
      title: "Research and Sample Vials",
      copy: "Compact containers may require short identifiers, QR codes or manually applied labels across many versions.",
      checklist: ["Define version naming and data source", "Check manual placement on the curved vial", "Confirm storage and handling conditions"],
      color: "#B8730C",
    },
    {
      title: "Batch and Traceability Labels",
      copy: "Lot, expiry and serialized fields require controlled source data, print rules and verification records.",
      checklist: ["Map every variable field", "Define sequence and exception handling", "Approve scanner and reconciliation method"],
      color: "#2563EB",
    },
    {
      title: "Vial and Outer-Pack Sets",
      copy: "Coordinated components need an artwork matrix so identity, strength, language and coding remain aligned.",
      checklist: ["Create a component and SKU matrix", "Control shared and variable artwork", "Confirm roll packing by application point"],
      color: "#0F766E",
    },
  ],

  galleryTitle: "Small Vial Labels in the Production Context",
  gallery: [
    {
      title: "Compact container fit",
      copy: "Diameter, taper and uninterrupted panel determine label width, edge position and the space available for copy.",
      src: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
      alt: "Compact labeled containers demonstrating small-format label fit",
      position: "object-center",
    },
    {
      title: "Controlled print and coding",
      copy: "Variable fields, barcodes and final-size microcopy require representative output and a defined verification method.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll label production line used for controlled printing and inspection",
      position: "object-center",
    },
    {
      title: "Storage-condition testing",
      copy: "Application temperature, service temperature, condensation and chemical contact are documented as separate test inputs.",
      src: "/manus-storage/product-hero-food.jpg",
      alt: "Packaging used to plan representative storage-condition label testing",
      position: "object-center",
    },
  ],

  materialsTitle: "Construction Starting Points for Small Vials",
  materialsIntro:
    "These are construction starting points, not universal performance or compliance ratings. Final selection depends on the vial surface, curvature, application, storage, exposure, print and inspection requirements.",
  materials: [
    {
      material: "White BOPP Film",
      rating: "Flexible starting point",
      ratingLabel: "Selection Role",
      bestFor: "Compact glass or plastic vials requiring opaque graphics and moisture-aware handling",
      notes: "Review stiffness, adhesive, edge position, microcopy and barcode contrast on the intended vial.",
      recommended: true,
    },
    {
      material: "PET Film",
      rating: "Stable film option",
      ratingLabel: "Selection Role",
      bestFor: "Defined storage or handling projects requiring a dimensionally stable construction",
      notes: "PET can be comparatively stiff; check conformity and edge lift on the actual vial diameter.",
    },
    {
      material: "Protected Paper",
      rating: "Dry-use option",
      ratingLabel: "Selection Role",
      bestFor: "Controlled dry applications where paper appearance or writing behavior is required",
      notes: "Define moisture, chemical, scuff and edge exposure before approving paper or its protection.",
    },
    {
      material: "Condition-Specific Adhesive",
      rating: "Test-defined option",
      ratingLabel: "Selection Role",
      bestFor: "Applications with low-temperature labeling, cold service or defined chemical contact",
      notes: "Confirm surface, application temperature, dwell time, service range, cycles, duration and pass criteria through testing.",
    },
  ],

  showWhySection: false,
  whyTitle: "Small Vial Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],
  showTrustSection: false,
  trustTitle: "Small Vial Label Documentation",
  trustIntro: "Credential, compliance and performance claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Vial material, coating, diameter, taper and usable label panel",
    "Final-size copy, languages, strengths, warnings and version matrix",
    "Barcode or QR symbology, quiet zones, orientation and scanner conditions",
    "Lot, expiry, serial and other variable-data source and validation rules",
    "Application surface, temperature, method and adhesive dwell time",
    "Storage temperature, duration, condensation, cycling and handling",
    "Chemical, alcohol or disinfectant contact route, concentration and pass criteria",
    "Core, unwind, liner, gap, roll diameter, packing and application equipment",
  ],
  specItems: [
    { term: "Facestocks", detail: "White BOPP, PET and protected paper starting points" },
    { term: "Vial fit", detail: "Dimensions confirmed against diameter, taper, usable panel and application" },
    { term: "Data control", detail: "Barcode, lot, expiry and serial workflow defined before release" },
    { term: "Storage", detail: "Construction tested against documented application and service conditions" },
    { term: "MOQ", detail: "Confirmed after size, construction, quantity, coding and version review" },
    { term: "Lead time", detail: "Confirmed after artwork, data, construction and test-scope approval" },
  ],
  industriesServed: ["Research Packaging", "Biotechnology", "Laboratory Supplies", "Nutraceutical Packaging", "Sample Identification", "Controlled Batch Programs"],

  faqTitle: "Peptide and Small Vial Label Questions",
  faqIntro:
    "These answers explain what must be defined before dimensions, storage performance, machine-readable data, documentation or production timing can be confirmed.",
  faqs: peptideVialFaqs,

  ctaTitle: "Ready to Review Your Small Vial Label?",
  ctaDescription:
    "Share the vial, artwork, version matrix, coding data, storage journey and application method. We will narrow the construction and define the proof, scan or container test needed before production.",
  ctaLabel: "Review My Vial Label",

  relatedProducts: [
    {
      href: "/products/supplement-labels",
      title: "Supplement Labels",
      description: "Container and artwork review for detailed copy, controlled versions and traceability data.",
      image: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
      imageAlt: "Custom printed labels on supplement bottles",
    },
    {
      href: "/products/variable-data-labels",
      title: "Variable Data Labels",
      description: "Controlled serialization, barcode and batch-data workflows for defined traceability projects.",
      image: "/manus-storage/factory-production-line_3b0322fe.jpg",
      imageAlt: "Variable data labels in roll production",
    },
    {
      href: "/products/freezer-labels",
      title: "Freezer Labels",
      description: "Constructions tested around application temperature, frozen service and condensation conditions.",
      image: "/manus-storage/product-hero-food.jpg",
      imageAlt: "Packaging labels used for storage-condition review",
    },
    {
      href: "/products/tamper-evident-labels",
      title: "Tamper-Evident Labels",
      description: "Evidence formats reviewed around opening method, substrate, application and required indication.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Tamper-evident labels on product packaging",
    },
  ],
  relatedViewAllHref: "/products/by-industry",
  relatedViewAllLabel: "View all industry label paths",
  breadcrumb: [{ label: "By Industry", href: "/products/by-industry" }],
};

export default function PeptideVialLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
