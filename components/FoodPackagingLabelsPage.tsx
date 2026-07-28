import { Apple, Box, Droplets, Snowflake } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const foodPackagingFaqs = [
  {
    q: "Are food packaging labels automatically approved for direct food contact?",
    a: "No. Direct food contact, indirect contact and use on the outside of a closed package are different applications. The packaging structure, contact route, target market and required documentation must be defined before materials or compliance statements are confirmed. The customer remains responsible for regulatory content and final approval.",
  },
  {
    q: "Can the same label construction work for ambient, refrigerated and frozen food?",
    a: "Not automatically. Application temperature, package surface, moisture, condensation, freeze-thaw cycles, storage duration and handling all affect the construction. Define the complete temperature journey and test the selected label on the actual package.",
  },
  {
    q: "What packaging samples should be supplied for testing?",
    a: "Supply representative filled or production-equivalent packs whenever adhesion, oil, moisture, cold storage or package flexibility is critical. Include the package material, surface treatment, fill process, application conditions and expected storage cycle.",
  },
  {
    q: "How is small nutrition, ingredient or allergen copy checked?",
    a: "Legibility depends on the final label size, font, line weight, print method, material, finish and color contrast. Required copy should be reviewed on a final-size proof, while the customer or appointed regulatory adviser confirms the content and market requirements.",
  },
  {
    q: "Can multiple flavors, languages or private-label versions run together?",
    a: "SKU grouping can be reviewed after artwork readiness, shared dimensions, construction, quantity split, variable elements and version controls are defined. Every approved file should have a clear identifier to reduce mix-ups during production and packing.",
  },
  {
    q: "How are MOQ, schedule and roll format confirmed?",
    a: "They are confirmed after the package, dimensions, construction, artwork, SKU split, test scope and application method are reviewed. For roll labels, provide core, unwind, gap, liner, maximum roll diameter, sensing and packing requirements.",
  },
] as const;

function FoodPackagingApplicationGuide() {
  const conditions = [
    {
      title: "Ambient and dry packs",
      icon: Box,
      copy: "Labels are applied to clean cartons, jars, rigid tubs or dry flexible packs and remain mainly at room temperature.",
      verify: "Confirm package coating, surface energy, abrasion, shelf lighting and any migration or contact boundary.",
    },
    {
      title: "Refrigerated and moist",
      icon: Droplets,
      copy: "The package is chilled after labeling or develops condensation during distribution, display or consumer handling.",
      verify: "Define application temperature, cooling sequence, moisture cycles, dwell time and wet handling conditions.",
    },
    {
      title: "Frozen and freeze-thaw",
      icon: Snowflake,
      copy: "The pack enters frozen storage, flexes at low temperature or passes through repeated warming and refreezing cycles.",
      verify: "Record the surface condition at application, storage range, cycle count, duration and pass criteria for testing.",
    },
    {
      title: "Oil, sauce and flexible packs",
      icon: Apple,
      copy: "Oils, sauces, powders or package flexing can reach label faces and edges or change the bond to the package.",
      verify: "Identify the product, leak or splash route, package flex, sealing process, wiping and representative contact duration.",
    },
  ] as const;

  const inputs = [
    "Package format and material: pouch, tray, carton, jar, bottle, tub, film or coated board",
    "Label position, available panel, seams, ribs, curves and package flex during filling or use",
    "Direct, indirect or no-food-contact boundary and the target sales market",
    "Application surface condition, package temperature and timing within the filling process",
    "Ambient, refrigerated, frozen, condensation, wash, oil or sauce exposure conditions",
    "Required nutrition, ingredient, allergen, origin, barcode and date or lot-code areas",
    "Artwork ownership, language versions, flavor or SKU split and file-approval controls",
    "Manual or automatic application, line speed, core, unwind, gap, liner and roll diameter",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Application matrix</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Match the Construction to the Package and Food Journey
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              A dry carton, a refrigerated sauce jar, a frozen pouch and an oily flexible pack create different adhesion, print and regulatory review needs. Define the package and service conditions before selecting materials.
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

      <section id="package-inputs" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Package, content and line inputs</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Eight Inputs Before Construction Approval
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
  slug: "food-packaging-labels",
  heroTitle: "Custom Food Packaging Labels",
  heroBadge: "Package, environment and copy review",
  heroDescription:
    "Food packaging label selection starts with the actual package, contact boundary, application conditions, storage journey and required copy. Review the facestock, adhesive, print protection, version control and roll format together, then confirm critical adhesion and legibility requirements on production-representative packs.",
  heroHighlights: [
    "Rigid, flexible, coated and low-energy packaging surfaces reviewed separately",
    "Ambient, refrigerated, frozen, wet and oily conditions defined before testing",
    "Nutrition, ingredient, allergen, barcode and date-code areas checked at final size",
  ],
  heroImage: "/manus-storage/product-hero-food.jpg",
  heroImageAlt: "Custom printed labels on food jars and packaging",
  heroImageCaption: "Package surface · Storage journey · Required copy reviewed together",
  heroBadgeIcon: Apple,
  heroSecondaryLabel: "Review Package Inputs",
  heroSecondaryHref: "#package-inputs",
  contactPreset: "food-packaging-labels",
  contactContext: "Food Packaging Label Application Review",

  trustBarItems: [
    { label: "Package surface identified" },
    { label: "Contact boundary defined" },
    { label: "Storage journey mapped" },
    { label: "Copy and versions checked" },
  ],
  detailImages: [
    {
      src: "/manus-storage/product-food-labels_1701c8ab.jpg",
      alt: "Close view of printed labels on food containers",
      caption: "Packaging geometry · Information hierarchy · Physical sample review",
    },
  ],

  painPointsTitle: "Four Common Food Packaging Label Failures",
  painPointsIntro:
    "Most failures are caused by a mismatch between the package, filling process, storage conditions, information density and label construction rather than by the facestock name alone.",
  painPoints: [
    {
      problem: "Labels lift from pouches, tubs or coated packs",
      consequence: "Edges catch during packing and distribution, while important product information can detach from the package.",
      cause: "The adhesive, label stiffness or application settings were not evaluated against the real surface treatment, package flex and available panel.",
      fix: "Identify the package structure and flex points, measure the label panel, then test the candidate construction after representative filling and handling.",
      accent: "#B8730C",
    },
    {
      problem: "Cold storage creates edge lift or wrinkles",
      consequence: "Labels become distorted or unreadable as refrigerated and frozen packs move through storage, display and thawing.",
      cause: "Application temperature, moisture, dwell before chilling and freeze-thaw cycles were not defined as one test journey.",
      fix: "Map the labeling and storage sequence, then test production-representative labels through the agreed temperature and moisture cycle.",
      accent: "#2563EB",
    },
    {
      problem: "Required copy is difficult to read",
      consequence: "Nutrition, ingredient, allergen, barcode or preparation information may fail internal or market review and require artwork rework.",
      cause: "Copy volume, final label size, font, contrast, material and decoration were not reviewed together at production scale.",
      fix: "Reserve the required information zones first, review final-size proofs and let the customer or regulatory adviser approve content for the target market.",
      accent: "#0F766E",
    },
    {
      problem: "Flavor or language versions are mixed",
      consequence: "The wrong label can be packed with a product, creating rework, traceability issues and launch delays.",
      cause: "SKU identifiers, shared and variable artwork, approval status and packing separation were not controlled in one version plan.",
      fix: "Use explicit file and SKU identifiers, approve a version matrix and confirm roll or pack separation before production release.",
      accent: "#7C3AED",
    },
  ],
  extraSection: <FoodPackagingApplicationGuide />,

  segmentsTitle: "Food Labels by Package Format",
  segmentsIntro:
    "Rigid containers, flexible packs and frozen-food packaging create different label panels, surface behavior and information-density constraints.",
  segments: [
    {
      title: "Jars, Bottles and Rigid Tubs",
      copy: "Glass and plastic containers may combine curves, surface treatments, refrigeration, oily handling and dense back-panel copy.",
      checklist: ["Measure the usable label panel", "Define fill and cooling sequence", "Review closure leakage and wipe exposure"],
      color: "#B8730C",
    },
    {
      title: "Pouches, Trays and Flexible Packs",
      copy: "Flexible films and coated trays can move, flex or present low-energy surfaces during filling, sealing and distribution.",
      checklist: ["Identify film or coating structure", "Keep edges away from flex and seals", "Test after filling and package handling"],
      color: "#0F766E",
    },
    {
      title: "Frozen and Chilled Foods",
      copy: "Application temperature, condensation, freeze-thaw movement and storage duration must be defined before performance is confirmed.",
      checklist: ["Map application-to-freezer timing", "Define storage and thaw cycles", "Agree test duration and pass criteria"],
      color: "#2563EB",
    },
  ],

  galleryTitle: "Food Labels in the Packaging Context",
  gallery: [
    {
      title: "Food container presentation",
      copy: "Label dimensions, material and information hierarchy are reviewed against the actual package rather than a flat artwork view alone.",
      src: "/manus-storage/product-hero-food.jpg",
      alt: "Custom labels on food jars and retail packaging",
      position: "object-center",
    },
    {
      title: "Final-size copy and finish",
      copy: "Nutrition, ingredients, allergens, barcodes and decoration should be checked together at production size.",
      src: "/manus-storage/product-food-labels_1701c8ab.jpg",
      alt: "Detailed printed information on food package labels",
      position: "object-center",
    },
    {
      title: "Version and roll planning",
      copy: "SKU identifiers, core, unwind, gap, liner and roll packing are confirmed against the labeling and packing workflow.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll label converting and packing preparation",
      position: "object-center",
    },
  ],

  materialsTitle: "Construction Starting Points for Food Packaging",
  materialsIntro:
    "These materials are starting points, not universal food-contact or environmental ratings. Final selection depends on the package, contact boundary, application, storage, appearance and target-market documentation needs.",
  materials: [
    {
      material: "White BOPP Film",
      rating: "Moisture / oil review",
      ratingLabel: "Starting Point",
      bestFor: "Rigid or flexible packages needing opaque graphics and defined moisture or handling exposure",
      notes: "Review adhesive, print protection, package flex and edge exposure on the actual pack.",
      recommended: true,
    },
    {
      material: "Clear BOPP Film + White Ink",
      rating: "Pack visibility",
      ratingLabel: "Starting Point",
      bestFor: "Transparent jars, tubs or pouches where the product or package should remain visible",
      notes: "Approve white-ink opacity, adhesive appearance, contrast and barcode readability on the intended package.",
    },
    {
      material: "Coated Paper",
      rating: "Retail graphics",
      ratingLabel: "Starting Point",
      bestFor: "Dry or controlled applications where paper appearance and print detail are priorities",
      notes: "Define moisture, oil, abrasion and edge exposure before selecting coating or laminate protection.",
    },
    {
      material: "Kraft or Textured Paper",
      rating: "Natural appearance",
      ratingLabel: "Starting Point",
      bestFor: "Artisan and specialty-food packaging with a dry, controlled service environment",
      notes: "Texture affects fine copy and barcodes; paper can absorb moisture or oil and should be tested under actual conditions.",
    },
  ],

  showWhySection: false,
  whyTitle: "Food Packaging Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],
  showTrustSection: false,
  trustTitle: "Food Packaging Label Documentation",
  trustIntro: "Credential, regulatory and performance claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Package format, material, coating, dimensions, seams and flex points",
    "Direct, indirect or no-food-contact boundary and target sales market",
    "Application timing, surface cleanliness, package temperature and filling process",
    "Ambient, refrigerated, frozen, condensation, oil, sauce or wash exposure",
    "Required nutrition, ingredient, allergen, origin, barcode and coding areas",
    "Artwork owner, language versions, flavor or SKU split and approval controls",
    "Manual or automatic application and intended line conditions",
    "Core, unwind, roll diameter, gap, liner, sensing and packing requirements",
  ],
  specItems: [
    { term: "Facestocks", detail: "White BOPP, clear BOPP, coated paper and textured-paper starting points" },
    { term: "Contact boundary", detail: "Direct, indirect or no-food-contact application defined before material review" },
    { term: "Storage journey", detail: "Ambient, refrigerated, frozen and moisture conditions confirmed for testing" },
    { term: "Version control", detail: "SKU, language, flavor and variable-code plan confirmed before release" },
    { term: "MOQ", detail: "Confirmed after size, construction, quantity, decoration and SKU review" },
    { term: "Lead time", detail: "Confirmed after artwork, construction and test-scope approval" },
  ],
  industriesServed: ["Sauces and Condiments", "Snacks", "Frozen Food", "Specialty Food", "Private Label", "Organic Products", "Meal Preparation"],

  faqTitle: "Food Packaging Label Questions",
  faqIntro:
    "These answers explain what must be defined before regulatory documentation, adhesion, legibility, dimensions or production timing can be confirmed.",
  faqs: foodPackagingFaqs,

  ctaTitle: "Ready to Test Labels on Your Food Packaging?",
  ctaDescription:
    "Share the package, contact boundary, application and storage conditions, required copy, artwork versions and labeling method. We will narrow the construction and define the sample or application test needed before production.",
  ctaLabel: "Test Labels on My Packaging",

  relatedProducts: [
    {
      href: "/products/freezer-labels",
      title: "Freezer Labels",
      description: "Low-temperature constructions reviewed around application, storage and freeze-thaw conditions.",
      image: "/manus-storage/product-food-labels_1701c8ab.jpg",
      imageAlt: "Labels on frozen food packaging",
    },
    {
      href: "/products/beverage-bottle-labels",
      title: "Beverage Bottle Labels",
      description: "Bottle labels reviewed around surface, condensation, immersion and application-line requirements.",
      image: "/manus-storage/product-hero-beverage.jpg",
      imageAlt: "Custom labels on beverage bottles",
    },
    {
      href: "/products/supplement-labels",
      title: "Supplement Labels",
      description: "Bottle and jar labels reviewed around dense copy, versions, finishes and application requirements.",
      image: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
      imageAlt: "Custom labels on supplement bottles",
    },
    {
      href: "/products/pet-food-labels",
      title: "Pet Food Labels",
      description: "Pet-food packaging labels reviewed around pouch surfaces, oils, handling and information hierarchy.",
      image: "/manus-storage/product-petfood-labels_ecc6466e.jpg",
      imageAlt: "Printed labels on pet food packaging",
    },
  ],
  relatedViewAllHref: "/products/industries",
  relatedViewAllLabel: "View all industry label paths",
  breadcrumb: [{ label: "By Industry", href: "/products/industries" }],
};

export default function FoodPackagingLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
