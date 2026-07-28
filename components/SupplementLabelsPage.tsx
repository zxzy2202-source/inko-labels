import { Barcode, FileCheck2, Layers3, Pill } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const supplementFaqs = [
  {
    q: "Are supplement labels automatically GMP compliant?",
    a: "No. GMP obligations apply to the complete manufacturing, packaging, labeling and quality system, not to a pressure-sensitive label by itself. Define the target market, packaging role and required documentation before any material or compliance statement is confirmed. The customer remains responsible for regulatory content and final approval.",
  },
  {
    q: "How should Supplement Facts, ingredients and directions be reviewed?",
    a: "Required content should be organized before decoration, then checked on a final-size proof for font size, line weight, contrast, panel boundaries and readability. The customer or appointed regulatory adviser must approve the wording, hierarchy and target-market requirements.",
  },
  {
    q: "Can lot numbers and expiry dates be printed on the labels?",
    a: "Static, preprinted or variable data can be reviewed after the data source, format, sequence, barcode rules, verification method and production ownership are defined. If codes are added later, reserve a compatible coding area and test the intended ribbon, ink or laser process on the selected construction.",
  },
  {
    q: "What adhesive should be used on HDPE or PP supplement bottles?",
    a: "HDPE and PP can present low-surface-energy, molded or contaminated surfaces, so there is no universal adhesive choice. Identify the resin, finish, bottle geometry, application conditions and storage journey, then test the candidate construction on production-representative containers.",
  },
  {
    q: "Can a tamper-evident or extended-content feature be added?",
    a: "Tamper-evident and extended-content formats require a separate structural review. Define the opening method, evidence expected, label panel, copy volume, application process and applicable packaging rules before the format and test plan are confirmed.",
  },
  {
    q: "How are MOQ, lead time and roll specifications confirmed?",
    a: "They are confirmed after container, dimensions, construction, artwork, SKU split, coding, test scope and application method are reviewed. For automatic application, provide core, unwind, gap, liner, maximum roll diameter, sensing and line-speed requirements.",
  },
] as const;

function SupplementApplicationGuide() {
  const conditions = [
    {
      title: "Rigid HDPE and PP bottles",
      icon: Pill,
      copy: "Molded supplement bottles can combine low-surface-energy resin, curves, seams and variable surface treatment.",
      verify: "Confirm resin, finish, diameter, taper, label panel, application pressure and representative container testing.",
    },
    {
      title: "Glass jars and premium packs",
      icon: Layers3,
      copy: "Clear films, metallic effects and textured papers interact with container color, contents and lighting.",
      verify: "Approve white ink, show-through, color, decoration and adhesive appearance on the actual filled or representative pack.",
    },
    {
      title: "Dense regulatory copy",
      icon: FileCheck2,
      copy: "Supplement Facts, ingredients, warnings, directions and multilingual content compete for a limited label panel.",
      verify: "Lock required copy first, then review final-size legibility, contrast, panel boundaries and customer approval status.",
    },
    {
      title: "Lot, expiry and barcode data",
      icon: Barcode,
      copy: "Static or variable codes must remain readable and traceable through printing, application, packing and distribution.",
      verify: "Define data ownership, format, coding method, verification, quiet zones, grade requirements and exception handling.",
    },
  ] as const;

  const inputs = [
    "Container format, resin or glass type, finish, dimensions, taper, seams and usable label panel",
    "Target sales market, packaging role and customer-approved regulatory content",
    "Supplement Facts, ingredients, warnings, directions, claims and required information hierarchy",
    "Bottle surface condition, application temperature, dwell time and storage journey",
    "SKU, strength, flavor, language and private-label version matrix with file identifiers",
    "Lot, expiry, barcode or QR data source, coding method and verification requirements",
    "Clear film, white ink, metallic, foil, matte, gloss or textured appearance requirements",
    "Manual or automatic application, line speed, core, unwind, gap, liner and roll diameter",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Packaging and information matrix</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Review the Container, Copy and Data as One System
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              A supplement label must fit the physical container while carrying controlled regulatory copy, SKU differences and traceability data. Those decisions should be resolved together before construction approval.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {conditions.map(({ title, icon: Icon, copy, verify }) => (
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

      <section id="supplement-inputs" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Container, copy and production inputs</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Eight Inputs Before Label Approval
            </h2>
          </div>
          <ol className="mt-10 grid gap-x-12 gap-y-6 border-t border-white/20 pt-8 md:grid-cols-2">
            {inputs.map((item, index) => (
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
  slug: "supplement-labels",
  heroTitle: "Custom Supplement Labels",
  heroBadge: "Container, copy and data review",
  heroDescription:
    "Supplement label planning starts with the actual container, target market, required copy, SKU structure, coding method and application process. Review facestock, adhesive, print protection, information hierarchy and roll format together, then confirm critical fit and legibility requirements on production-representative packaging.",
  heroHighlights: [
    "HDPE, PP, PET and glass container surfaces reviewed separately",
    "Supplement Facts, warnings and directions checked at final label size",
    "SKU versions, lot or expiry coding and roll requirements controlled together",
  ],
  heroImage: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
  heroImageAlt: "Custom printed labels on supplement bottles",
  heroImageCaption: "Container fit · Required copy · Traceability data reviewed together",
  heroBadgeIcon: Pill,
  heroSecondaryLabel: "Review Supplement Inputs",
  heroSecondaryHref: "#supplement-inputs",
  contactPreset: "supplement-labels",
  contactContext: "Supplement Label Packaging Review",

  trustBarItems: [
    { label: "Container surface identified" },
    { label: "Required copy organized" },
    { label: "Versions and data mapped" },
    { label: "Application format confirmed" },
  ],
  detailImages: [
    {
      src: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
      alt: "Detailed printed labels on supplement containers",
      caption: "Bottle geometry · Information hierarchy · Final-size proof review",
    },
  ],

  painPointsTitle: "Four Common Supplement Label Failures",
  painPointsIntro:
    "Most failures come from separating the container, regulatory copy, artwork versions, coding and application process instead of treating them as one controlled packaging system.",
  painPoints: [
    {
      problem: "Labels lift from molded plastic bottles",
      consequence: "Edges catch during filling, packing or consumer handling, and required information can detach from the container.",
      cause: "The bottle resin, surface treatment, taper, application condition and adhesive were not evaluated on the actual package.",
      fix: "Identify the bottle and labeling sequence, then test the candidate construction on production-representative containers after realistic dwell and storage.",
      accent: "#B8730C",
    },
    {
      problem: "Required copy becomes difficult to read",
      consequence: "Supplement Facts, warnings, directions or barcodes may require artwork rework or fail customer and market review.",
      cause: "Copy volume, final size, font, contrast, material and decoration were not reviewed together at production scale.",
      fix: "Reserve required information zones first, review final-size proofs and obtain customer or regulatory-adviser approval before release.",
      accent: "#0F766E",
    },
    {
      problem: "Strength, flavor or language versions are mixed",
      consequence: "The wrong label can be packed with a product, creating rework, traceability risk and launch delays.",
      cause: "Shared and variable artwork, file identifiers, approval status and packing separation were not controlled in one version matrix.",
      fix: "Approve a SKU matrix with explicit identifiers, quantity splits and roll or pack separation before production release.",
      accent: "#7C3AED",
    },
    {
      problem: "Lot, expiry or barcode data fails verification",
      consequence: "Products may need relabeling or quarantine when codes are missing, duplicated, unreadable or linked to the wrong SKU.",
      cause: "Data ownership, coding method, sequence checks, barcode rules and exception handling were not defined before production.",
      fix: "Document the data workflow and verification method, test the code at final size and agree how exceptions are isolated and reported.",
      accent: "#2563EB",
    },
  ],
  extraSection: <SupplementApplicationGuide />,

  segmentsTitle: "Supplement Labels by Packaging Need",
  segmentsIntro:
    "Vitamin bottles, sports-nutrition packs and multi-market product lines create different container, copy-density and version-control requirements.",
  segments: [
    {
      title: "Vitamins and Daily Supplements",
      copy: "Rigid bottles often combine dense facts panels, directions, warnings, barcodes and multiple strengths on a curved label panel.",
      checklist: ["Measure the usable bottle panel", "Lock required copy before decoration", "Control strength and count versions"],
      color: "#B8730C",
    },
    {
      title: "Sports Nutrition and Powders",
      copy: "Large jars and pouches can flex, scuff and carry flavor-specific artwork alongside preparation and nutrition information.",
      checklist: ["Identify jar or pouch surface", "Map flavor and size variants", "Review abrasion and handling exposure"],
      color: "#2563EB",
    },
    {
      title: "Herbal, Probiotic and Private Label",
      copy: "Multi-language and private-label programs require disciplined file ownership, customer approval and production separation.",
      checklist: ["Define target market and content owner", "Approve a version matrix", "Confirm coding and packing controls"],
      color: "#0F766E",
    },
  ],

  galleryTitle: "Supplement Labels in the Packaging Context",
  gallery: [
    {
      title: "Bottle and panel fit",
      copy: "Label dimensions and stiffness are reviewed against the bottle diameter, taper, seams and available information panel.",
      src: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
      alt: "Custom labels fitted to supplement bottles",
      position: "object-center",
    },
    {
      title: "Dense copy and version planning",
      copy: "Required panels, SKU differences, barcodes and coding areas should be resolved on final-size artwork before decoration is approved.",
      src: "/manus-storage/product-food-labels_1701c8ab.jpg",
      alt: "Detailed information printed on package labels",
      position: "object-center",
    },
    {
      title: "Roll and coding workflow",
      copy: "Core, unwind, gap, liner, sensing, data verification and roll packing are matched to the intended production process.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll label production and coding preparation",
      position: "object-center",
    },
  ],

  materialsTitle: "Construction Starting Points for Supplement Packaging",
  materialsIntro:
    "These materials are starting points, not universal compliance or performance ratings. Final selection depends on the container, application, storage, copy, appearance and required documentation.",
  materials: [
    {
      material: "White BOPP Film",
      rating: "Rigid bottle review",
      ratingLabel: "Starting Point",
      bestFor: "Opaque graphics on HDPE, PP, PET or glass bottles with defined handling exposure",
      notes: "Review adhesive, bottle surface, curvature, print protection and edge behavior on the actual container.",
      recommended: true,
    },
    {
      material: "Clear BOPP Film + White Ink",
      rating: "Container visibility",
      ratingLabel: "Starting Point",
      bestFor: "Clear or colored bottles where the container or contents remain part of the design",
      notes: "Approve white-ink opacity, adhesive appearance, contrast and barcode readability on the intended pack.",
    },
    {
      material: "PET Film",
      rating: "Dimensional review",
      ratingLabel: "Starting Point",
      bestFor: "Applications requiring a controlled, stable film with defined abrasion or handling conditions",
      notes: "Confirm stiffness, curvature, adhesive, print protection and application behavior before approval.",
    },
    {
      material: "Coated or Textured Paper",
      rating: "Premium appearance",
      ratingLabel: "Starting Point",
      bestFor: "Dry, controlled applications where tactile appearance is prioritized",
      notes: "Texture affects fine copy and barcodes; define moisture, scuff and edge exposure before selection.",
    },
  ],

  showWhySection: false,
  whyTitle: "Supplement Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],
  showTrustSection: false,
  trustTitle: "Supplement Label Documentation",
  trustIntro: "Credential, regulatory and performance claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Container material, finish, dimensions, taper, seams and usable label panel",
    "Target market, packaging role and customer-approved regulatory content",
    "Supplement Facts, ingredients, warnings, directions, claims and information hierarchy",
    "Application surface condition, temperature, dwell time and storage journey",
    "SKU, strength, flavor, language and private-label version matrix",
    "Lot, expiry, barcode or QR coding and verification requirements",
    "Clear film, white ink, metallic, foil, matte, gloss or texture requirements",
    "Core, unwind, roll diameter, gap, liner, sensing and line-speed requirements",
  ],
  specItems: [
    { term: "Facestocks", detail: "White BOPP, clear BOPP, PET and paper starting points" },
    { term: "Container fit", detail: "Construction confirmed against resin, finish, geometry and application" },
    { term: "Copy approval", detail: "Customer owns regulatory content and target-market approval" },
    { term: "Data control", detail: "SKU, lot, expiry, barcode and verification workflow defined before release" },
    { term: "MOQ", detail: "Confirmed after size, construction, quantity, decoration and SKU review" },
    { term: "Lead time", detail: "Confirmed after artwork, construction, coding and test-scope approval" },
  ],
  industriesServed: ["Vitamins", "Sports Nutrition", "Protein Supplements", "Herbal Products", "Probiotics", "Private Label", "Nutraceutical Packaging"],

  faqTitle: "Supplement Label Questions",
  faqIntro:
    "These answers explain what must be defined before regulatory documentation, adhesion, legibility, coding, dimensions or production timing can be confirmed.",
  faqs: supplementFaqs,

  ctaTitle: "Ready to Test Labels on Your Supplement Packaging?",
  ctaDescription:
    "Share the container, target market, required copy, artwork versions, coding method and labeling process. We will narrow the construction and define the proof or container test needed before production.",
  ctaLabel: "Test Labels on My Packaging",

  relatedProducts: [
    {
      href: "/products/peptide-vial-labels",
      title: "Peptide and Small Vial Labels",
      description: "Compact labels reviewed around vial geometry, small copy, traceability and storage requirements.",
      image: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
      imageAlt: "Small labels on compact bottles and vials",
    },
    {
      href: "/products/food-packaging-labels",
      title: "Food Packaging Labels",
      description: "Packaging labels reviewed around contact boundary, storage journey, required copy and versions.",
      image: "/manus-storage/product-hero-food.jpg",
      imageAlt: "Custom labels on food packaging",
    },
    {
      href: "/products/tamper-evident-labels",
      title: "Tamper-Evident Labels",
      description: "Evidence formats reviewed around the opening method, substrate, application and required indication.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Tamper-evident labels on product packaging",
    },
    {
      href: "/products/variable-data-labels",
      title: "Variable Data Labels",
      description: "Controlled serialization, barcode and batch-data workflows for defined traceability projects.",
      image: "/manus-storage/factory-production-line_3b0322fe.jpg",
      imageAlt: "Variable data labels in roll production",
    },
  ],
  relatedViewAllHref: "/products/industries",
  relatedViewAllLabel: "View all industry label paths",
  breadcrumb: [{ label: "By Industry", href: "/products/industries" }],
};

export default function SupplementLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
