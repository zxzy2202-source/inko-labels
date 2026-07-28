import { Beer, Droplets, Gauge, Snowflake } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const beverageFaqs = [
  {
    q: "Will a beverage label stay on in an ice bucket?",
    a: "Ice-bucket performance depends on the bottle surface, adhesive, facestock, application conditions, dwell time, water temperature and immersion duration. Define the test conditions first, then evaluate a production-representative label on the actual bottle before approval.",
  },
  {
    q: "Can labels be applied to cold or condensation-covered bottles?",
    a: "Application to a cold or wet surface creates a different bonding condition from application to a clean, dry bottle at room temperature. Share the bottle temperature and surface condition at the labeling station so the adhesive and process can be reviewed and tested appropriately.",
  },
  {
    q: "How is a wrap-around label sized for a cylindrical bottle?",
    a: "The size is confirmed from the bottle diameter, taper, usable label panel, desired gap or overlap and the position of seams, ribs and curves. A measured drawing or physical bottle is preferred because nominal fill volume does not define the label panel.",
  },
  {
    q: "Can clear film create a no-label look on beverage bottles?",
    a: "Clear film can create that appearance, but bottle color, surface texture, adhesive clarity, white-ink coverage and condensation all affect the result. Review a physical sample on the intended bottle under representative lighting and chilled conditions.",
  },
  {
    q: "What information is needed for an automatic-labeling review?",
    a: "Provide the applicator model or requirements, application speed, bottle presentation, label dimensions, core, maximum roll diameter, unwind direction, label gap, liner and sensing method. These details are confirmed before the finished roll specification is approved.",
  },
  {
    q: "How are MOQ, lead time and color requirements confirmed?",
    a: "They are confirmed after the bottle, construction, dimensions, artwork, SKU split, decoration, test scope and roll format are reviewed. Color targets should be supplied as approved references and evaluated on the selected material and finish.",
  },
] as const;

function BeverageExposureGuide() {
  const conditions = [
    {
      title: "Ambient and dry",
      icon: Beer,
      copy: "Labels are applied to clean, dry containers and remain mainly at room temperature.",
      verify: "Confirm bottle surface, handling abrasion, shelf lighting and any filling-line contact.",
    },
    {
      title: "Refrigerated and condensing",
      icon: Snowflake,
      copy: "A labeled bottle cools in storage and develops repeated condensation during distribution or display.",
      verify: "Define application temperature, cooling sequence, condensation cycles and adhesive dwell before chilling.",
    },
    {
      title: "Ice bucket or immersion",
      icon: Droplets,
      copy: "The bottle may sit in ice water, exposing the label face, edges and adhesive to prolonged wet contact.",
      verify: "Agree the water temperature, immersion duration, bottle orientation and pass criteria for physical testing.",
    },
    {
      title: "High-speed application",
      icon: Gauge,
      copy: "The construction must dispense, sense and apply consistently at the intended line speed.",
      verify: "Confirm core, unwind, gap, liner, roll diameter, bottle spacing, sensing and application speed.",
    },
  ] as const;

  const inputs = [
    "Container material and finish: glass, PET, HDPE, aluminum or coated surface",
    "Bottle diameter, taper, ribs, seams and uninterrupted label panel",
    "Application surface condition and bottle temperature at the labeling station",
    "Exposure route: condensation, spray, ice bucket, immersion or repeated hand contact",
    "Fill process, storage temperature, distribution route and expected display conditions",
    "Clear-film, white-ink, metallic, foil, matte or gloss appearance requirements",
    "Artwork, color references, barcode, date-code area, SKU count and version control",
    "Manual or automatic application, line speed, core, unwind, gap, liner and roll diameter",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Service condition</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Define the Bottle Journey Before Selecting the Label
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              A bottle applied dry at room temperature, chilled after labeling and later placed in an ice bucket passes through several different conditions. The construction and test plan should follow that complete journey.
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

      <section id="bottle-inputs" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Bottle and line inputs</p>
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
  slug: "beverage-bottle-labels",
  heroTitle: "Custom Beverage Bottle Labels",
  heroBadge: "Bottle, exposure and line review",
  heroDescription:
    "Beverage label performance depends on the bottle surface, application temperature, condensation or immersion exposure and labeling method. Review the full bottle journey before selecting the facestock, adhesive, print protection and roll format, then confirm critical requirements on the actual container.",
  heroHighlights: [
    "Glass, PET, HDPE and aluminum surfaces reviewed separately",
    "Condensation, refrigeration and ice-bucket conditions defined before testing",
    "Wrap-around geometry and automatic-applicator requirements confirmed together",
  ],
  heroImage: "/manus-storage/product-hero-beverage.jpg",
  heroImageAlt: "Custom labels on chilled beverage bottles",
  heroImageCaption: "Bottle surface · Wet exposure · Labeling line reviewed together",
  heroBadgeIcon: Beer,
  heroSecondaryLabel: "Review Bottle Inputs",
  heroSecondaryHref: "#bottle-inputs",
  contactPreset: "beverage-bottle-labels",
  contactContext: "Beverage Bottle Label Application Review",

  trustBarItems: [
    { label: "Bottle surface identified" },
    { label: "Wet exposure classified" },
    { label: "Label panel measured" },
    { label: "Roll format confirmed" },
  ],
  detailImages: [
    {
      src: "/manus-storage/product-hero-beverage.jpg",
      alt: "Close view of printed labels on beverage bottles",
      caption: "Bottle geometry · Film and paper options · Physical application review",
    },
  ],

  painPointsTitle: "Four Common Beverage Label Failures",
  painPointsIntro:
    "Most beverage label failures come from treating the facestock name as a complete specification. Bottle geometry, surface condition, temperature, water contact and application settings work together.",
  painPoints: [
    {
      problem: "Labels lift after refrigeration",
      consequence: "Edges catch during packing and retail handling, and labels can shift or detach as bottles warm and condense.",
      cause: "The label was applied to a cold or contaminated surface, chilled before adequate dwell, or paired with an adhesive not evaluated for the bottle and cooling cycle.",
      fix: "Document the labeling and cooling sequence, then test the selected construction on the actual bottle through representative condensation cycles.",
      accent: "#2563EB",
    },
    {
      problem: "Labels slide or wrinkle in ice water",
      consequence: "Brand presentation fails at the point of serving, and barcodes or required copy may become unreadable.",
      cause: "Immersion duration, bottle surface, label edges and adhesive were not tested together under a defined ice-bucket condition.",
      fix: "Agree temperature, duration, bottle orientation and pass criteria, then run an ice-bucket test with a production-representative construction.",
      accent: "#0F766E",
    },
    {
      problem: "Wrap-around edges lift or misalign",
      consequence: "The seam looks inconsistent across the run and can interfere with packing, scanning or bottle presentation.",
      cause: "Nominal fill volume was used instead of the actual diameter, taper and usable panel, or the material was too stiff for the curvature.",
      fix: "Measure the physical bottle, define gap or overlap and seam position, then approve the final-size dieline and application sample.",
      accent: "#B8730C",
    },
    {
      problem: "Clear labels look cloudy or low contrast",
      consequence: "The intended no-label look becomes visible as bubbles, adhesive haze or weak graphics under condensation.",
      cause: "Bottle color, surface texture, adhesive clarity, white ink and chilled appearance were reviewed separately rather than as one system.",
      fix: "Approve clear-film and white-ink samples on the intended bottle in dry and chilled conditions under representative lighting.",
      accent: "#7C3AED",
    },
  ],
  extraSection: <BeverageExposureGuide />,

  segmentsTitle: "Beverage Labels by Container and Use",
  segmentsIntro:
    "Water, juice, functional drinks and craft beverages can share a bottle shape while requiring different exposure, appearance and production decisions.",
  segments: [
    {
      title: "Water, Juice and Soft Drinks",
      copy: "PET or glass bottles commonly move from dry application into refrigerated distribution and repeated condensation.",
      checklist: ["Confirm application and refrigeration sequence", "Review bottle ribs, taper and wrap seam", "Test condensation-cycle adhesion"],
      color: "#2563EB",
    },
    {
      title: "Energy and Functional Drinks",
      copy: "Dense artwork, small copy, variable codes and high-speed application must be coordinated with the chosen container and roll format.",
      checklist: ["Reserve barcode and date-code areas", "Approve color on final material", "Confirm applicator sensing and line speed"],
      color: "#B8730C",
    },
    {
      title: "Craft and Premium Beverages",
      copy: "Clear film, metallic effects, foil or textured paper require appearance review alongside wet exposure and bottle geometry.",
      checklist: ["Review decoration on final-size dieline", "Approve bottle show-through and white ink", "Define chilled or ice-bucket display conditions"],
      color: "#0F766E",
    },
  ],

  galleryTitle: "Beverage Labels in the Application Context",
  gallery: [
    {
      title: "Chilled bottle presentation",
      copy: "The adhesive, print protection and edges are reviewed against refrigeration, condensation and the expected serving environment.",
      src: "/manus-storage/product-hero-beverage.jpg",
      alt: "Printed labels on chilled beverage bottles",
      position: "object-center",
    },
    {
      title: "Clear film and bottle visibility",
      copy: "Clear-film appearance depends on bottle color, surface texture, adhesive clarity and white-ink coverage.",
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "Clear and printed labels on transparent bottles",
      position: "object-center",
    },
    {
      title: "Roll and application planning",
      copy: "Core, unwind, gap, liner, sensing and roll diameter are confirmed against the intended labeling process.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll-fed label production and application preparation",
      position: "object-center",
    },
  ],

  materialsTitle: "Construction Starting Points for Beverage Bottles",
  materialsIntro:
    "These are starting points rather than universal performance ratings. Final selection depends on the bottle, application surface, exposure route, appearance and labeling method.",
  materials: [
    {
      material: "White BOPP Film",
      rating: "Chilled / wet review",
      ratingLabel: "Starting Point",
      bestFor: "Opaque graphics on PET, glass or metal containers with condensation exposure",
      notes: "Review adhesive, print protection and edges through the defined refrigeration or wet-contact cycle.",
      recommended: true,
    },
    {
      material: "Clear BOPP Film + White Ink",
      rating: "No-label look",
      ratingLabel: "Starting Point",
      bestFor: "Clear or colored bottles where container visibility is part of the design",
      notes: "Approve adhesive appearance, bubbles, opacity and chilled presentation on the intended bottle.",
    },
    {
      material: "Metallic Film",
      rating: "Decorative effect",
      ratingLabel: "Starting Point",
      bestFor: "Craft and premium beverage graphics requiring a controlled metallic appearance",
      notes: "Review white layers, color interaction, scuff protection, curvature and wet exposure together.",
    },
    {
      material: "Wet-Strength Paper",
      rating: "Textured appearance",
      ratingLabel: "Starting Point",
      bestFor: "Defined chilled applications where paper character is important",
      notes: "Paper edges and faces can absorb moisture; define the exposure and test the complete protected construction.",
    },
  ],

  showWhySection: false,
  whyTitle: "Beverage Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],
  showTrustSection: false,
  trustTitle: "Beverage Label Documentation",
  trustIntro: "Credential and performance claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Bottle material, finish, diameter, taper, ribs and usable label panel",
    "Application surface condition and bottle temperature at labeling",
    "Refrigeration, condensation, spray, ice-bucket or immersion conditions",
    "Fill process, storage, distribution and serving environment",
    "Artwork, color references, barcode, coding area and SKU split",
    "Clear film, white ink, metallic, foil, matte or gloss requirements",
    "Manual or automatic application and intended line speed",
    "Core, unwind, roll diameter, gap, liner, sensing and packing requirements",
  ],
  specItems: [
    { term: "Facestocks", detail: "White BOPP, clear BOPP, metallic film and wet-strength paper starting points" },
    { term: "Wet exposure", detail: "Confirmed against condensation, spray, ice-bucket or immersion conditions" },
    { term: "Bottle fit", detail: "Dimensions confirmed against diameter, taper, ribs and usable panel" },
    { term: "Roll format", detail: "Core, unwind, gap, liner and roll diameter confirmed for the application method" },
    { term: "MOQ", detail: "Confirmed after size, construction, decoration, quantity and SKU review" },
    { term: "Lead time", detail: "Confirmed after artwork, construction and test-scope approval" },
  ],
  industriesServed: ["Bottled Water", "Juice", "Soft Drinks", "Energy Drinks", "Sports Drinks", "Tea and Coffee", "Craft Beverages"],

  faqTitle: "Beverage Bottle Label Questions",
  faqIntro:
    "These questions focus on the bottle, wet exposure and labeling process that must be defined before performance, dimensions or timing can be confirmed.",
  faqs: beverageFaqs,

  ctaTitle: "Ready to Review Your Beverage Bottle?",
  ctaDescription:
    "Share the bottle, labeling conditions, refrigeration or wet exposure, artwork and application method. We will narrow the construction and define the physical test needed before production.",
  ctaLabel: "Review My Beverage Label",

  relatedProducts: [
    {
      href: "/products/waterproof-condensation-resistant-labels",
      title: "Waterproof Labels",
      description: "Constructions reviewed for condensation, wet use, immersion and outdoor exposure.",
      image: "/manus-storage/product-hero-beverage.jpg",
      imageAlt: "Waterproof labels on chilled bottles",
    },
    {
      href: "/products/wine-spirits-labels",
      title: "Wine and Spirits Labels",
      description: "Premium bottle labels reviewed around decoration, moisture and multi-label presentation.",
      image: "/manus-storage/product-hero-beverage.jpg",
      imageAlt: "Premium labels on beverage bottles",
    },
    {
      href: "/products/food-packaging-labels",
      title: "Food Packaging Labels",
      description: "Packaging labels reviewed around surfaces, temperature, moisture and required product information.",
      image: "/manus-storage/product-hero-food.jpg",
      imageAlt: "Custom labels on food packaging",
    },
    {
      href: "/products/cosmetic-labels",
      title: "Cosmetic and Skincare Labels",
      description: "Container-led label selection for bottles, jars and tubes with formula and finish review.",
      image: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      imageAlt: "Custom labels on cosmetic bottles",
    },
  ],
  relatedViewAllHref: "/products/industries",
  relatedViewAllLabel: "View all industry label paths",
  breadcrumb: [{ label: "By Industry", href: "/products/industries" }],
};

export default function BeverageBottleLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
