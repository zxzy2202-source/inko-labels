import { Droplets, Layers3, ScanLine, Wine } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const wineSpiritsFaqs = [
  {
    q: "What paper or film should be used for wine and spirits labels?",
    a: "Textured paper, coated paper, clear film and metallic constructions are useful starting points. The final choice depends on bottle finish, curvature, application conditions, moisture exposure, decoration, required copy and the desired appearance. Review physical samples on the intended bottle before approval.",
  },
  {
    q: "Will a paper label remain intact in an ice bucket?",
    a: "Paper integrity and adhesion depend on the complete construction, bottle surface, application conditions, dwell time, water temperature and immersion duration. Define the serving conditions and pass criteria, then test production-representative labels on the actual bottle.",
  },
  {
    q: "Can front, back and neck labels be produced as one coordinated set?",
    a: "They can be planned together after each label panel, shape, copy requirement, artwork identifier, quantity and application sequence are defined. Color and decoration should be approved on the selected materials because different stocks and processes can produce visible variation.",
  },
  {
    q: "Can foil, embossing and selective gloss be combined?",
    a: "Decoration combinations require an artwork and construction review. Fine lines, small type, label size, die geometry, bottle curvature, paper texture, registration tolerance and scuff exposure all affect what can be produced reliably. A physical decorated proof may be required before production.",
  },
  {
    q: "How should bottle-label colors be approved?",
    a: "Provide an approved color reference and define which labels and materials must coordinate. Evaluate physical proofs under representative lighting because paper tone, texture, metallic effects, white ink, varnish and bottle color can change the final appearance. An exact universal match should not be assumed across different constructions.",
  },
  {
    q: "How are MOQ, lead time and roll specifications confirmed?",
    a: "They are confirmed after bottle format, label dimensions, construction, artwork set, SKU split, decoration, proof or test scope and application method are reviewed. For automatic application, provide core, unwind, gap, liner, maximum roll diameter, sensing and line-speed requirements.",
  },
] as const;

function WineSpiritsApplicationGuide() {
  const conditions = [
    {
      title: "Dry shelf and gift presentation",
      icon: Wine,
      copy: "Premium papers, shaped labels and tactile decoration are used on clean, dry bottles for retail, gifting and back-bar display.",
      verify: "Confirm bottle finish, label panel, paper tone, texture, lighting, scuff exposure and the approved decoration reference.",
    },
    {
      title: "Chilled and ice-bucket service",
      icon: Droplets,
      copy: "Wine, sparkling products and selected spirits can move through refrigeration, condensation or immersion before serving.",
      verify: "Define application conditions, dwell before chilling, water temperature, immersion duration and pass criteria for testing.",
    },
    {
      title: "Front, back and neck label sets",
      icon: Layers3,
      copy: "Multiple label components must align visually while carrying different copy, shapes, materials and application positions.",
      verify: "Map each panel, artwork ID, quantity, material, decoration, application sequence and packing separation before release.",
    },
    {
      title: "Automatic bottle application",
      icon: ScanLine,
      copy: "Textured papers, shaped dies and multiple label positions must dispense, sense and apply consistently at the intended speed.",
      verify: "Confirm core, unwind, gap, liner, roll diameter, sensing, bottle presentation, line speed and label orientation.",
    },
  ] as const;

  const inputs = [
    "Bottle material, coating, color, diameter, taper, seams and usable front, back or neck panels",
    "Wine, spirits or craft-beverage category, target market and customer-approved required copy",
    "Application surface condition, bottle temperature, labeling sequence and adhesive dwell time",
    "Dry shelf, refrigeration, condensation, ice-bucket, immersion or repeated handling conditions",
    "Front, back, neck, seal or promotional label set with artwork and quantity identifiers",
    "Paper texture, clear or metallic film, white ink, foil, embossing, matte, gloss or selective coating requirements",
    "Color references, barcode, lot or date-code area, vintage, language and SKU version controls",
    "Manual or automatic application, line speed, core, unwind, gap, liner and maximum roll diameter",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Bottle and presentation matrix</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Coordinate Bottle Fit, Decoration and Service Conditions
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              A premium label must fit the bottle, carry controlled copy, survive the defined service environment and remain practical to apply. Review those decisions as one packaging system before approving materials or decoration.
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

      <section id="wine-spirits-inputs" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Bottle, artwork and line inputs</p>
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
  slug: "wine-spirits-labels",
  heroTitle: "Custom Wine & Spirits Labels",
  heroBadge: "Bottle, decoration and service review",
  heroDescription:
    "Wine and spirits label planning starts with the actual bottle, label-panel set, required copy, service environment, decoration and application method. Review paper or film, adhesive, print protection, color references and roll format together, then confirm critical appearance and wet-use requirements with physical proofs or bottle tests.",
  heroHighlights: [
    "Glass finish, curvature and front, back or neck panels reviewed together",
    "Paper texture, foil, embossing and selective effects checked against final artwork",
    "Refrigeration, ice-bucket exposure and application requirements defined before testing",
  ],
  heroImage: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
  heroImageAlt: "Premium printed wine and spirits label designs with foil and textured finishes",
  heroImageCaption: "Bottle fit · Decoration · Service environment reviewed together",
  heroBadgeIcon: Wine,
  heroSecondaryLabel: "Review Bottle Inputs",
  heroSecondaryHref: "#wine-spirits-inputs",
  contactPreset: "wine-spirits-labels",
  contactContext: "Wine and Spirits Label Packaging Review",

  trustBarItems: [
    { label: "Bottle panels identified" },
    { label: "Service conditions defined" },
    { label: "Decoration reviewed" },
    { label: "Application format confirmed" },
  ],
  detailImages: [
    {
      src: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
      alt: "Close view of premium label papers, foil and embossed details",
      caption: "Paper character · Metallic detail · Final-size decoration review",
    },
  ],

  painPointsTitle: "Four Common Wine and Spirits Label Failures",
  painPointsIntro:
    "Most failures come from approving artwork separately from the bottle, material, service environment, decoration and application process.",
  painPoints: [
    {
      problem: "Paper labels wrinkle or release when chilled",
      consequence: "The bottle loses its intended shelf or serving presentation, while label edges and required copy can become damaged.",
      cause: "The complete construction was not evaluated against bottle finish, application conditions, dwell, condensation or ice-bucket exposure.",
      fix: "Define the bottle journey and test production-representative labels on the actual bottle using agreed wet-contact conditions and pass criteria.",
      accent: "#2563EB",
    },
    {
      problem: "Front, back and neck labels do not look coordinated",
      consequence: "Color, paper tone or decoration varies across the bottle, weakening brand presentation and creating approval disputes.",
      cause: "Different stocks, print layers and finishing processes were expected to produce an automatic exact match without physical comparison.",
      fix: "Define coordination tolerances, approve references for each construction and review the complete label set on the intended bottle under representative lighting.",
      accent: "#B8730C",
    },
    {
      problem: "Foil, embossing or fine detail loses definition",
      consequence: "Small type fills in, metallic areas misregister or tactile effects distort the intended artwork after converting or application.",
      cause: "Artwork detail, paper texture, die geometry, registration tolerance, label size and bottle curvature were not reviewed together.",
      fix: "Run a decoration feasibility review, simplify unsupported detail where needed and approve a final-size decorated proof before production.",
      accent: "#7C3AED",
    },
    {
      problem: "Shaped labels skew or fail on the applicator",
      consequence: "Label position varies between bottles, causing visual misalignment, waste and line interruptions.",
      cause: "Shape, liner, sensing, gap, unwind, bottle presentation and line speed were not confirmed as one application specification.",
      fix: "Share applicator and bottle-line requirements, then approve the die line, roll format and application trial before release.",
      accent: "#0F766E",
    },
  ],
  extraSection: <WineSpiritsApplicationGuide />,

  segmentsTitle: "Wine and Spirits Labels by Packaging Need",
  segmentsIntro:
    "Still wine, sparkling products, premium spirits and craft releases create different bottle, presentation, wet-use and version-control requirements.",
  segments: [
    {
      title: "Wine and Sparkling Bottles",
      copy: "Textured papers and coordinated front, back or neck labels may also need defined refrigeration, condensation or ice-bucket performance.",
      checklist: ["Measure every bottle panel", "Define chilled and serving conditions", "Approve the complete label set"],
      color: "#7C3AED",
    },
    {
      title: "Premium Spirits and Gift Packs",
      copy: "Foil, embossing, selective gloss and shaped labels require close artwork, material and bottle-curvature review.",
      checklist: ["Review fine-detail feasibility", "Approve decoration at final size", "Map bottle and carton coordination"],
      color: "#B8730C",
    },
    {
      title: "Craft and Limited Releases",
      copy: "Vintage, batch, language and SKU changes require controlled files, quantity splits and production separation.",
      checklist: ["Create a version matrix", "Identify variable copy and codes", "Confirm short-run construction and packing"],
      color: "#0F766E",
    },
  ],

  galleryTitle: "Wine and Spirits Labels in the Bottle Context",
  gallery: [
    {
      title: "Premium paper and decoration",
      copy: "Paper tone, texture, foil and embossed detail should be reviewed at final size rather than from a digital artwork view alone.",
      src: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
      alt: "Premium textured and foil-decorated labels",
      position: "object-center",
    },
    {
      title: "Bottle and wet-service review",
      copy: "Bottle finish, curvature, condensation and immersion conditions influence adhesive and label-edge performance.",
      src: "/manus-storage/product-hero-beverage.jpg",
      alt: "Labels on chilled glass beverage bottles",
      position: "object-center",
    },
    {
      title: "Roll and application planning",
      copy: "Shape, core, unwind, gap, liner, sensing and roll diameter are coordinated with the intended application process.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll label converting and application preparation",
      position: "object-center",
    },
  ],

  materialsTitle: "Construction Starting Points for Wine and Spirits Bottles",
  materialsIntro:
    "These are starting points, not universal wet-use, color or decoration guarantees. Final selection depends on the bottle, application, service environment, artwork, appearance and application method.",
  materials: [
    {
      material: "Textured or Uncoated Paper",
      rating: "Tactile presentation",
      ratingLabel: "Starting Point",
      bestFor: "Dry or controlled bottle applications where paper character is central to the brand presentation",
      notes: "Texture affects small type, barcodes, ink coverage and decoration; define moisture and abrasion exposure before selection.",
      recommended: true,
    },
    {
      material: "Wet-Strength Paper Construction",
      rating: "Chilled-use review",
      ratingLabel: "Starting Point",
      bestFor: "Defined refrigeration, condensation or ice-bucket applications requiring a paper appearance",
      notes: "Test the complete facestock, adhesive, print protection and edges on the actual bottle under agreed conditions.",
    },
    {
      material: "Clear or White Film",
      rating: "Bottle visibility",
      ratingLabel: "Starting Point",
      bestFor: "Modern spirits, clear glass and applications needing controlled moisture resistance or a no-label appearance",
      notes: "Approve adhesive appearance, white ink, bottle show-through, curvature and chilled presentation on the intended pack.",
    },
    {
      material: "Metallic Film or Metallized Paper",
      rating: "Metallic effect",
      ratingLabel: "Starting Point",
      bestFor: "Premium graphics using the substrate as part of the metallic design",
      notes: "Review white layers, color shift, fine copy, scuff protection, decoration and bottle curvature together.",
    },
  ],

  showWhySection: false,
  whyTitle: "Wine and Spirits Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],
  showTrustSection: false,
  trustTitle: "Wine and Spirits Label Documentation",
  trustIntro: "Credential and performance claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Bottle material, coating, color, dimensions, taper and usable label panels",
    "Target market and customer-approved wine or spirits labeling content",
    "Application surface condition, bottle temperature, sequence and dwell time",
    "Dry shelf, refrigeration, condensation, ice-bucket or immersion exposure",
    "Front, back, neck, seal or promotional label set and quantity split",
    "Paper, film, white ink, foil, embossing, matte, gloss and selective effects",
    "Color references, barcode, coding area, vintage, language and SKU controls",
    "Core, unwind, roll diameter, gap, liner, sensing and line-speed requirements",
  ],
  specItems: [
    { term: "Facestocks", detail: "Textured paper, wet-strength paper, clear or white film and metallic starting points" },
    { term: "Bottle set", detail: "Front, back, neck and other label components mapped before artwork release" },
    { term: "Decoration", detail: "Foil, embossing and selective effects confirmed after artwork and material review" },
    { term: "Wet exposure", detail: "Refrigeration, condensation or ice-bucket conditions defined for testing" },
    { term: "MOQ", detail: "Confirmed after size, construction, decoration, quantity and SKU review" },
    { term: "Lead time", detail: "Confirmed after artwork, construction, proof and test-scope approval" },
  ],
  industriesServed: ["Still Wine", "Sparkling Wine", "Whisky", "Gin", "Vodka", "Rum", "Liqueurs", "Craft Distilling", "Premium Beverage Gifts"],

  faqTitle: "Wine and Spirits Label Questions",
  faqIntro:
    "These answers explain what must be defined before bottle fit, wet-use performance, decoration, color coordination, dimensions or production timing can be confirmed.",
  faqs: wineSpiritsFaqs,

  ctaTitle: "Ready to Review Your Wine or Spirits Bottle?",
  ctaDescription:
    "Share the bottle, label-panel set, service environment, artwork, decoration and application method. We will narrow the construction and define the physical proof or bottle test needed before production.",
  ctaLabel: "Review My Bottle Label",

  relatedProducts: [
    {
      href: "/products/beverage-bottle-labels",
      title: "Beverage Bottle Labels",
      description: "Bottle labels reviewed around surface, condensation, immersion and automatic application.",
      image: "/manus-storage/product-hero-beverage.jpg",
      imageAlt: "Custom labels on chilled beverage bottles",
    },
    {
      href: "/products/waterproof-condensation-resistant-labels",
      title: "Waterproof Labels",
      description: "Constructions reviewed for condensation, wet handling, immersion and defined pass criteria.",
      image: "/manus-storage/product-hero-beverage.jpg",
      imageAlt: "Water-resistant labels on wet bottles",
    },
    {
      href: "/products/cosmetic-labels",
      title: "Cosmetic and Skincare Labels",
      description: "Premium container labels reviewed around materials, decoration, exposure and application.",
      image: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      imageAlt: "Premium decorated labels on cosmetic containers",
    },
    {
      href: "/products/food-packaging-labels",
      title: "Food Packaging Labels",
      description: "Packaging labels reviewed around package surfaces, storage, required copy and SKU versions.",
      image: "/manus-storage/product-hero-food.jpg",
      imageAlt: "Custom printed labels on food packaging",
    },
  ],
  relatedViewAllHref: "/products/industries",
  relatedViewAllLabel: "View all industry label paths",
  breadcrumb: [{ label: "By Industry", href: "/products/industries" }],
};

export default function WineSpiritsLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
