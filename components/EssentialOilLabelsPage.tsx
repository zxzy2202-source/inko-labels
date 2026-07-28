import { Droplets, Eye, FlaskConical, PackageCheck } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const essentialOilFaqs = [
  {
    q: "Why do essential oil labels lift from small bottles?",
    a: "Edge lift can result from oil on the application surface, tight bottle curvature, an oversized label, low-energy plastic or an adhesive that was not matched to the container. Review the clean bottle surface, label geometry and application process, then test the complete construction with the actual formula exposure.",
  },
  {
    q: "Does oil-resistant mean the label resists every essential oil or diffuser formula?",
    a: "No. Resistance depends on the oil or formula, concentration, carrier solvent, contact route, temperature and duration. Splash, hand transfer, cap leakage and continuous contact are different exposures and should be tested separately.",
  },
  {
    q: "Can clear labels create a no-label look on amber or clear glass?",
    a: "Clear film can create that effect, but the result depends on bottle color, surface clarity, adhesive appearance and the white-ink plan. A physical sample on the intended bottle should be reviewed before production approval.",
  },
  {
    q: "Can foil, embossing or selective gloss be used on a small essential oil label?",
    a: "These finishes can be reviewed against the label dimensions, bottle curvature, artwork detail, facestock and durability requirements. Fine decoration and small regulatory copy must be checked together so the finish does not compromise legibility or application.",
  },
  {
    q: "What bottle information is needed for an application review?",
    a: "Provide the bottle material, diameter, available label panel, surface coating or treatment, fill volume, oil or formula, likely contact route, application method, artwork, quantity, SKU split and required roll specification. Physical filled or representative bottles are preferred for critical testing.",
  },
  {
    q: "How are quantity, label size and schedule confirmed?",
    a: "They are confirmed after the bottle geometry, construction, decoration, SKU split, test scope and application method are reviewed. Small-vial dimensions and production timing should not be assumed from fill volume alone.",
  },
] as const;

function EssentialOilSelectionGuide() {
  const exposureRoutes = [
    {
      title: "Clean, dry application",
      icon: PackageCheck,
      copy: "The label is applied before filling or after the bottle surface has been cleaned and dried.",
      verify: "Confirm surface preparation, application temperature, dwell time and bottle coating before exposure testing.",
    },
    {
      title: "Occasional splash",
      icon: Droplets,
      copy: "Drops reach the label during filling, dispensing or consumer use, then are wiped away.",
      verify: "Define the oil or formula, wipe method, contact time and number of representative exposure cycles.",
    },
    {
      title: "Cap or neck leakage",
      icon: FlaskConical,
      copy: "Product can migrate from the closure and remain at the label edge for an extended period.",
      verify: "Test the filled bottle upright and on its side, including edge contact, storage temperature and duration.",
    },
    {
      title: "Hand transfer and display",
      icon: Eye,
      copy: "Oily hands repeatedly touch the print and finish while the pack remains visible at retail or in use.",
      verify: "Review print protection, scuff resistance, hand contact and appearance after defined handling cycles.",
    },
  ] as const;

  const bottleChecks = [
    "Bottle material and surface: glass, coated glass, aluminum, PET, HDPE or another plastic",
    "Bottle diameter, taper and uninterrupted label panel available between shoulder and base",
    "Oil, blend, diffuser base or carrier solvent and its concentration",
    "Contact route: splash, hand transfer, cap leakage, wipe or prolonged edge contact",
    "Application timing, surface cleanliness, bottle temperature and adhesive dwell time",
    "Clear-film opacity, white-ink coverage and bottle visibility requirements",
    "Artwork legibility, barcode or batch-code area and any market-specific copy",
    "Manual or automatic application, core, unwind, roll diameter and labels per roll",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Exposure route</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Define How Oil Reaches the Label
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              Oil resistance is not one universal rating. Application on a clean bottle, occasional splash, closure leakage and repeated hand transfer create different risks for the adhesive, print and finish.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {exposureRoutes.map(({ title, icon: Icon, copy, verify }) => (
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

      <section id="bottle-checklist" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Bottle and artwork inputs</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Eight Checks Before Construction Approval
            </h2>
          </div>
          <ol className="mt-10 grid gap-x-12 gap-y-6 border-t border-white/20 pt-8 md:grid-cols-2">
            {bottleChecks.map((item, index) => (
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
  slug: "essential-oil-labels",
  heroTitle: "Essential Oil Labels for Small Bottles",
  heroBadge: "Bottle and formula review",
  heroDescription:
    "Essential oil label performance depends on the bottle surface, curvature, oil or diffuser formula, contact route and application process. Define those conditions before selecting the facestock, adhesive, print protection and decoration, then test the complete construction on the actual bottle.",
  heroHighlights: [
    "Glass, aluminum and plastic surfaces reviewed separately",
    "Oil exposure classified as splash, hand transfer, leakage or prolonged contact",
    "Clear-film, white-ink and premium-finish decisions checked on the intended bottle",
  ],
  heroImage: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
  heroImageAlt: "Small amber essential oil bottles with printed botanical labels",
  heroImageCaption: "Small-bottle geometry, formula exposure and finish reviewed together",
  heroBadgeIcon: Droplets,
  heroSecondaryLabel: "Review the Bottle Checklist",
  heroSecondaryHref: "#bottle-checklist",
  contactPreset: "essential-oil-labels",
  contactContext: "Essential Oil Label Application Review",

  trustBarItems: [
    { label: "Bottle surface identified" },
    { label: "Oil contact route defined" },
    { label: "Small-copy legibility checked" },
    { label: "Roll format confirmed" },
  ],

  detailImages: [
    {
      src: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
      alt: "Close view of botanical labels on small amber essential oil bottles",
      caption: "Small cylindrical bottles · Paper and film options · Physical sample review",
    },
  ],

  painPointsTitle: "Four Common Essential Oil Label Failures",
  painPointsIntro:
    "Most failures are caused by the interaction between bottle geometry, surface condition, formula contact and label construction rather than by the facestock name alone.",
  painPoints: [
    {
      problem: "Edges lift around a small bottle",
      consequence: "The label catches during packing or handling and can detach before the product reaches the customer.",
      cause: "The label is too stiff or wide for the bottle diameter, or the adhesive and dwell conditions do not suit the actual surface.",
      fix: "Measure the usable panel, review overlap and edge position, then test the selected construction on the actual bottle after the required dwell time.",
      accent: "#B8730C",
    },
    {
      problem: "Oil darkens, stains or softens the label",
      consequence: "Fine copy and premium decoration lose clarity, and the pack appears damaged during use.",
      cause: "Oil reaches an unprotected paper edge, print layer, laminate boundary or adhesive system for longer than the construction was designed to handle.",
      fix: "Define the formula and contact route, then test facestock, ink, protection and edges under representative exposure cycles.",
      accent: "#2563EB",
    },
    {
      problem: "Clear film shows bubbles or weak white ink",
      consequence: "The no-label look becomes cloudy or low-contrast and small text is difficult to read on amber or clear glass.",
      cause: "Bottle color, surface texture, adhesive appearance and white-ink coverage were not evaluated together.",
      fix: "Approve a physical clear-film and white-ink sample on the intended bottle under representative lighting.",
      accent: "#0F766E",
    },
    {
      problem: "Decoration overwhelms small regulatory copy",
      consequence: "Required product information, warnings or batch details become difficult to read or place consistently across SKUs.",
      cause: "Foil, embossing or selective gloss was planned independently from the dieline, curvature and minimum legible text area.",
      fix: "Review decoration, copy hierarchy, quiet zones and SKU variation on the final-size dieline before tooling or production approval.",
      accent: "#7C3AED",
    },
  ],
  extraSection: <EssentialOilSelectionGuide />,

  segmentsTitle: "Essential Oil Labels by Pack Format",
  segmentsIntro:
    "Dropper bottles, roller bottles and diffuser containers create different label panels, closure risks and formula exposure patterns.",
  segments: [
    {
      title: "Dropper Bottles",
      copy: "Amber or clear glass bottles with shoulder curvature and possible leakage around the pipette closure.",
      checklist: ["Measure the usable cylindrical panel", "Test cap-leakage and edge contact", "Review white ink against bottle color"],
      color: "#B8730C",
    },
    {
      title: "Roller and Sample Vials",
      copy: "Small diameters leave limited space for branding, ingredients, warnings and variable batch information.",
      checklist: ["Confirm final-size copy legibility", "Keep edges away from maximum curvature", "Review manual or automated application"],
      color: "#2563EB",
    },
    {
      title: "Diffusers and Wellness Bottles",
      copy: "Larger formats may use clear film or premium decoration but can encounter carrier solvents and prolonged display exposure.",
      checklist: ["Identify diffuser base and carrier solvent", "Define hand-contact and spill exposure", "Test finish appearance after handling"],
      color: "#0F766E",
    },
  ],

  galleryTitle: "Essential Oil Labels in the Application Context",
  gallery: [
    {
      title: "Small amber bottle geometry",
      copy: "Bottle diameter, taper and available panel determine label dimensions and the position of leading and trailing edges.",
      src: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
      alt: "Botanical labels wrapped around small amber essential oil bottles",
      position: "object-center",
    },
    {
      title: "Clear film and white ink",
      copy: "Opacity and adhesive appearance should be approved on the intended glass color rather than on a flat proof alone.",
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "Clear and printed labels on cosmetic and wellness bottles",
      position: "object-center",
    },
    {
      title: "Roll and application planning",
      copy: "Core, unwind, gap, liner and roll diameter are confirmed against the manual or automatic application method.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll-fed label converting and application preparation",
      position: "object-center",
    },
  ],

  materialsTitle: "Construction Starting Points for Essential Oil Bottles",
  materialsIntro:
    "These materials are starting points, not universal ratings. Final selection depends on the bottle, formula, contact route, duration, appearance and application method.",
  materials: [
    {
      material: "White BOPP Film",
      rating: "Defined splash",
      ratingLabel: "Starting Point",
      bestFor: "Opaque graphics on glass or plastic bottles with moisture or occasional formula contact",
      notes: "Review adhesive, laminate and edge exposure with the actual formula and bottle surface.",
      recommended: true,
    },
    {
      material: "Clear BOPP Film + White Ink",
      rating: "No-label look",
      ratingLabel: "Starting Point",
      bestFor: "Clear or amber glass where bottle visibility is part of the design",
      notes: "Approve white-ink opacity, adhesive appearance and bubbles on the intended bottle.",
    },
    {
      material: "PET Film",
      rating: "Dimensional stability",
      ratingLabel: "Starting Point",
      bestFor: "Defined formula exposure or decoration requiring a more dimensionally stable film",
      notes: "PET is comparatively stiff; check conformity and edge lift on small-diameter bottles.",
    },
    {
      material: "Protected Paper",
      rating: "Premium texture",
      ratingLabel: "Starting Point",
      bestFor: "Dry-surface applications where a paper appearance is important",
      notes: "Oil can enter through faces or edges. Define exposure and test the selected coating or protection.",
    },
  ],

  showWhySection: false,
  whyTitle: "Essential Oil Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Essential Oil Label Documentation",
  trustIntro: "Credential and performance claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Bottle material, coating, diameter, taper and available label panel",
    "Oil, blend, diffuser base or carrier solvent and concentration",
    "Contact route, frequency, duration, temperature and wipe method",
    "Application timing, bottle cleanliness, temperature and dwell time",
    "Artwork, required copy, SKU count and variable batch-code area",
    "Clear-film, white-ink, foil, embossing or selective-gloss requirement",
    "Manual or automatic application and expected line conditions",
    "Core, unwind, roll diameter, label gap, liner and packing requirements",
  ],
  specItems: [
    { term: "Facestocks", detail: "White BOPP, clear BOPP, PET and protected paper starting points" },
    { term: "Oil exposure", detail: "Confirmed against formula, contact route, temperature and duration" },
    { term: "Bottle fit", detail: "Dimensions confirmed against diameter, taper and usable panel" },
    { term: "Decoration", detail: "Foil, embossing and selective gloss subject to artwork and construction review" },
    { term: "MOQ", detail: "Confirmed after size, construction, decoration and SKU review" },
    { term: "Lead time", detail: "Confirmed after artwork, construction and test-scope approval" },
  ],
  industriesServed: ["Essential Oils", "Aromatherapy", "Diffusers", "Wellness", "Spa", "Natural Beauty"],

  faqTitle: "Essential Oil Label Questions",
  faqIntro:
    "The most useful answers begin with the real bottle and formula. These questions explain what must be defined before performance, dimensions or production timing can be confirmed.",
  faqs: essentialOilFaqs,

  ctaTitle: "Ready to Review Your Essential Oil Bottle?",
  ctaDescription:
    "Share the bottle, formula, expected contact route, artwork and application method. We will narrow the construction and define the physical test needed before production.",
  ctaLabel: "Review My Essential Oil Label",

  relatedProducts: [
    {
      href: "/products/oil-resistant-labels",
      title: "Oil-Resistant Labels",
      description: "Labels reviewed for essential oils, food oils and lubricants under defined contact conditions.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Oil-resistant labels on industrial containers",
    },
    {
      href: "/products/cosmetic-labels",
      title: "Cosmetic and Skincare Labels",
      description: "Container-led label selection for bottles, jars and tubes with formula and finish review.",
      image: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      imageAlt: "Custom labels on cosmetic and skincare bottles",
    },
    {
      href: "/products/waterproof-condensation-resistant-labels",
      title: "Waterproof Labels",
      description: "Constructions selected for chilled, wet-use and condensation-exposure packaging.",
      image: "/manus-storage/product-hero-beverage.jpg",
      imageAlt: "Waterproof labels on chilled beverage bottles",
    },
    {
      href: "/products/peptide-vial-labels",
      title: "Small Vial Labels",
      description: "Compact labels reviewed around vial diameter, small copy, storage and identification needs.",
      image: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
      imageAlt: "Small labels on compact bottles and vials",
    },
  ],
  relatedViewAllHref: "/products/industries",
  relatedViewAllLabel: "View all industry label paths",

  breadcrumb: [{ label: "By Industry", href: "/products/industries" }],
};

export default function EssentialOilLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
