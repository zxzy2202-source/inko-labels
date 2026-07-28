import { Layers, Package, RotateCcw, Zap } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const wipesFaqs = [
  {
    q: "How many times can a resealable label be opened and resealed?",
    a: "Cycle count depends on the adhesive, label geometry, flap design, package material, contents and user behaviour. A construction should be tested under representative conditions with the actual product before a cycle specification is confirmed.",
  },
  {
    q: "Does a resealable label provide a hermetic or moisture-proof seal?",
    a: "A resealable label reduces moisture loss between uses. It is not a hermetic seal. For highly moisture-sensitive products, the entire packaging system — including the primary seal — should be defined and validated.",
  },
  {
    q: "What label materials are used for wet wipes packs?",
    a: "White BOPP, clear BOPP and PE film constructions can be reviewed. Material selection depends on the pack film, product contents, reseal performance requirements and converting method.",
  },
  {
    q: "Can you print on both the base label and the resealable flap?",
    a: "Yes. Full-colour graphics can be printed on the base, the flap or both. Registration, adhesive-free zones and converting tolerances must be defined before artwork approval.",
  },
  {
    q: "Are resealable labels suitable for baby care or personal care products?",
    a: "They can be evaluated for baby care and personal care applications. Safety and regulatory suitability depend on the market, product contents and closure system. The responsible brand or regulatory team should confirm the final approved construction.",
  },
  {
    q: "What information is needed to quote a resealable label project?",
    a: "Provide the pack film material, pack dimensions, required flap size and position, target open-reseal cycle count, product contents, packaging line and any applicator method. A physical pack sample or existing label sample is useful.",
  },
] as const;

function ResealableSelectionGuide() {
  const decisions = [
    {
      title: "Flap Geometry",
      icon: Layers,
      copy: "Define flap size, position, shape and opening direction relative to the pack orientation and dispensing action.",
      verify: "Confirm flap clearance, fingertip access and dispensing-path alignment.",
    },
    {
      title: "Adhesive Performance",
      icon: RotateCcw,
      copy: "Peel-open force, reseal tack and cycle count must be matched to the pack film, product contents and consumer expectation.",
      verify: "Test open-reseal cycles with the actual pack, product and expected dispensing frequency.",
    },
    {
      title: "Print Registration",
      icon: Zap,
      copy: "Base, flap and adhesive-free zones must remain in registration across the converting, application and dispensing lifecycle.",
      verify: "Confirm artwork fit within die-cut tolerances and that registration holds through production and use.",
    },
    {
      title: "Pack Compatibility",
      icon: Package,
      copy: "Label material, adhesive and flap stiffness must cooperate with the pack film during filling, sealing, transport and daily consumer handling.",
      verify: "Test the complete labelled pack under filling-line conditions and representative transport and shelf handling.",
    },
  ] as const;

  return (
    <section className="bg-[#F4F6F8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Construction decisions</p>
          <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
            Four Interconnected Flap-Label Decisions
          </h2>
          <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
            A resealable label is a packaging component, not a standalone item. Flap geometry, adhesive, print registration and pack compatibility must work together.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {decisions.map(({ title, icon: Icon, copy, verify }) => (
            <article key={title} className="border-t-2 border-[#E8A020] bg-white p-6 shadow-sm">
              <Icon className="h-6 w-6 text-[#B8730C]" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-bold text-[#0F2744]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">{copy}</p>
              <p className="mt-5 border-t border-gray-200 pt-5 text-sm leading-6 text-[#0F2744]"><strong>Verify:</strong> {verify}</p>
            </article>
          ))}
        </div>

        <aside className="mt-8 border-l-4 border-[#E8A020] bg-white px-6 py-5 text-sm leading-6 text-gray-600">
          Resealable labels manage moisture, not create hermetic seals. For highly moisture-sensitive products, the complete packaging system — including the primary seal and closure — should be defined, tested and validated.
        </aside>
      </div>
    </section>
  );
}

const config: ProductPageConfig = {
  slug: "resealable-wet-wipes-labels",
  heroTitle: "Custom Resealable Wet Wipes Labels",
  heroBadge: "Flap Geometry & Adhesive Review",
  heroDescription:
    "A resealable label is a packaging component defined by the pack film, flap geometry, adhesive, print registration and dispensing behaviour. A construction that seals on one pack film may fail on another. Review the complete labelled pack before production.",
  heroHighlights: [
    "Custom flap size, position, shape and opening direction",
    "Adhesive peel, reseal and cycle performance on the actual pack film",
    "Base and flap print registration across converting, filling and consumer use",
  ],
  heroImage: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
  heroImageAlt: "Printed resealable flap labels on wet wipes and personal care packs",
  heroImageCaption: "Flap, adhesive and print performance reviewed on the actual pack and filling line",
  heroBadgeIcon: Package,
  heroSecondaryLabel: "Review the Decisions",
  heroSecondaryHref: "#reseal-guide",
  contactPreset: "resealable-wipes-labels",
  contactContext: "Resealable Wet Wipes Label Review",

  trustBarItems: [
    { label: "Pack film reviewed" },
    { label: "Adhesive cycle tested" },
    { label: "Flap registration confirmed" },
    { label: "Filling-line compatible" },
  ],

  painPointsTitle: "Four Ways a Flap Label Can Underperform",
  painPointsIntro:
    "Peel-open force, reseal tack, flap alignment and moisture retention are four linked variables. A change to one can affect the others.",
  painPoints: [
    {
      problem: "Flap loses reseal tack after repeated use",
      consequence: "The pack cannot maintain moisture between uses and may dry out before the product is consumed.",
      cause: "Adhesive was not tested for the required cycle count on the actual pack film with the real product contents.",
      fix: "Define the target open-reseal cycle count and test with the actual pack, product and dispensing frequency.",
      accent: "#E8A020",
    },
    {
      problem: "Tack is so strong the flap tears the pack film",
      consequence: "The pack is damaged during opening and cannot be reclosed effectively.",
      cause: "Adhesive release force exceeds pack film strength or the adhesive-free zone geometry is insufficient.",
      fix: "Balance adhesive tack, pack film strength, flap geometry and adhesive-free-zone design.",
      accent: "#2563EB",
    },
    {
      problem: "Base and flap print are misaligned after converting or filling",
      consequence: "Branding and regulatory text may be cut off, obscured or appear on the wrong label section.",
      cause: "Print registration, die-cut tolerance, adhesive-free zones or filling-line handling shifts alignment.",
      fix: "Set converting and registraton tolerances against the actual pack dimensions and filling-line behaviour.",
      accent: "#7C3AED",
    },
    {
      problem: "Flap blocks dispensing or requires awkward hand movement",
      consequence: "Consumer frustration and reduced pack usability.",
      cause: "Flap position, opening direction or geometry was not reviewed against the dispensing orientation and consumer grip.",
      fix: "Design flap opening to follow the dispensing direction and test with representative users.",
      accent: "#059669",
    },
  ],
  extraSection: <ResealableSelectionGuide />,

  segmentsTitle: "Resealable Labels by Pack Format",
  segmentsIntro:
    "Flat packs, stand-up pouches and tub formats have different dispensing directions, film stiffness and consumer handling patterns.",
  segments: [
    {
      title: "Flat Wet Wipes Packs",
      copy: "Front-panel or top-flap opening where the label works as a repeated moisture-management closure.",
      checklist: ["Confirm flap position relative to dispensing slot", "Test adhesive on the actual pack film", "Define open-reseal cycle target"],
      color: "#B8730C",
    },
    {
      title: "Stand-Up Pouches",
      copy: "The label must cooperate with the pouch gusset, film stiffness and dispensing orientation.",
      checklist: ["Review pouch film, gusset and seam position", "Confirm flap does not interfere with pouch stand or shelf display", "Test under transport and retail handling"],
      color: "#2563EB",
    },
    {
      title: "Tub & Canister Lids",
      copy: "A lid-securing or tamper-indicating label where the flap works with rigid container geometry.",
      checklist: ["Review tub or lid material, coating and closure", "Confirm adhesive and flap geometry for repeated lid access", "Test with the actual product weight and handling"],
      color: "#7C3AED",
    },
  ],

  galleryTitle: "Resealable Labels in Production and Use",
  gallery: [
    {
      title: "Multi-Product Range",
      copy: "Flap design, colour and registration should be reviewed per SKU before locking the specification.",
      src: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
      alt: "Multiple printed label designs for different product variants",
      position: "object-center",
    },
    {
      title: "Roll-to-Roll Production",
      copy: "Die-cut, adhesive-free zones and print registration must hold through the complete converting and roll-finishing process.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll-fed label production and finishing line",
      position: "object-center",
    },
  ],

  materialsTitle: "Resealable Label Construction Starting Points",
  materialsIntro:
    "The right construction is the one that performs on the actual pack film with the actual product under defined open-reseal conditions. These are discussion starting points.",
  materials: [
    {
      material: "White BOPP",
      rating: "Pack-specific",
      ratingLabel: "Validation Basis",
      bestFor: "Opaque base where full-colour print on flap and base is required",
      notes: "Test adhesive on the target pack film; confirm flap stiffness and die-cut precision.",
      recommended: true,
    },
    {
      material: "Clear BOPP",
      rating: "Pack-specific",
      ratingLabel: "Validation Basis",
      bestFor: "Transparent or no-label-look effects where the pack film should show through",
      notes: "Confirm opacity, white-ink coverage and print registration against the pack design.",
    },
    {
      material: "PE Film",
      rating: "Pack-specific",
      ratingLabel: "Validation Basis",
      bestFor: "PE-based pack films where matched film flexibility is a priority",
      notes: "Review adhesive compatibility, shrinkage risk and die-cut behaviour on PE liners.",
    },
  ],

  showWhySection: false,
  whyTitle: "Resealable Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Packaging Safety and Performance Evidence",
  trustIntro: "Safety and performance claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Pack film material, pack dimensions and dispensing slot or opening position",
    "Required flap width, height, shape and opening direction",
    "Target open-reseal cycle count and expected dispensing frequency",
    "Package contents — wetness, alcohol, oil or other component that may affect adhesive",
    "Application method — manual or machine-applied on the filling line",
    "Label dimensions, die-cut geometry and adhesive-free-zone specification",
    "Print registration requirements for base, flap and adhesive-free zones",
    "Transport, shelf, retail and consumer handling conditions",
  ],
  specItems: [
    { term: "Facestocks", detail: "White BOPP, clear BOPP or PE film, subject to pack-film testing" },
    { term: "Adhesive", detail: "Peel-open and reseal performance tested on the actual pack" },
    { term: "Flap design", detail: "Custom size, shape, position, opening direction and adhesive-free zones" },
    { term: "Print", detail: "Full colour on base, flap or both, subject to registration review" },
    { term: "Cycle performance", detail: "Defined target cycle count to be validated on the filled pack" },
    { term: "Approval", detail: "Representative labelled pack tested under filling-line and consumer-use conditions" },
  ],
  industriesServed: ["Wet Wipes", "Baby Care", "Personal Care", "Cleaning Products", "Medical"],

  faqTitle: "Resealable Label FAQ",
  faqIntro:
    "Resealable labels are packaging components. Performance is conditional on the actual pack film, product contents, flap design and filling-line conditions.",
  faqs: wipesFaqs,

  ctaTitle: "Review the Complete Labelled Pack",
  ctaDescription:
    "Share the pack film, pack dimensions, flap requirements, product contents, cycle target and filling-line method for a construction review.",
  ctaLabel: "Request a Resealable Label Review",

  relatedProducts: [
    {
      href: "/products/multi-sku-short-run-labels",
      title: "Multi-SKU Short-Run Labels",
      description: "Coordinate flap designs, quantities and pack identity across a changing product range.",
      image: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
      imageAlt: "Multiple label designs for a product range",
    },
    {
      href: "/products/tamper-evident-labels",
      title: "Tamper-Evident Labels",
      description: "Add visible evidence of opening in combination with the resealable flap.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Tamper-evident label applications",
    },
    {
      href: "/capabilities/machine-ready-roll-labels",
      title: "Machine-Ready Roll Labels",
      description: "Confirm core, unwind, gap and roll dimensions for the filling-line applicator.",
      image: "/manus-storage/factory-production-line_3b0322fe.jpg",
      imageAlt: "Machine-ready roll labels on production equipment",
    },
  ],
  relatedViewAllHref: "/products",
  relatedViewAllLabel: "View all product paths",
  breadcrumb: [],
};

export default function ResealableWipesLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
