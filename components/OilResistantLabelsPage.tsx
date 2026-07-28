import { Droplets, FlaskConical, Hand, TimerReset } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const oilResistantFaqs = [
  {
    q: "What makes a label oil-resistant?",
    a: "Oil resistance comes from the complete construction rather than one facestock claim. The oil or formula, adhesive, facestock, ink, protective finish, label edges, container and handling conditions all affect the result.",
  },
  {
    q: "Are BOPP labels always suitable for oil-resistant applications?",
    a: "BOPP is a common starting point, but suitability still depends on the oil type, concentration, carrier solvent, container surface, adhesive, label geometry, contact duration and required post-exposure appearance. Film choice alone is not a guarantee.",
  },
  {
    q: "Can paper labels work on oily cosmetic packaging?",
    a: "Protected paper can be evaluated when the intended texture matters, but the actual oil may enter through the face, edges or damaged areas. Define the exposure and test the selected paper, print protection and adhesive on the intended package.",
  },
  {
    q: "How should an oil-contact label be tested?",
    a: "Use the actual or representative formula and filled package. Define the contact route, amount, temperature, duration, wipe method and number of cycles, then inspect adhesion, edge lift, staining, print legibility and finish against agreed acceptance criteria.",
  },
  {
    q: "What information speeds up an oil-resistant label review?",
    a: "Send the oil or formula, concentration, contact route, container material and geometry, label size, application method, required finish, quantity and SKU split, plus the appearance and adhesion that must remain acceptable after exposure.",
  },
  {
    q: "How are quantity and production timing confirmed?",
    a: "They are confirmed after label size, construction, decoration, SKU split, artwork status and test scope are reviewed. Oil-contact validation requirements can affect the approval sequence.",
  },
] as const;

function OilContactTestGuide() {
  const contactRoutes = [
    {
      title: "Filling splash",
      icon: Droplets,
      copy: "Oil reaches the label during filling or packing and may be wiped away shortly afterward.",
      verify: "Define the formula, splash amount, contact time, wipe method and number of representative cycles.",
    },
    {
      title: "Cap or neck leakage",
      icon: FlaskConical,
      copy: "Product migrates from the closure and remains against the label edge during storage or transport.",
      verify: "Test filled packs upright and on their side with defined temperature, duration and edge-contact conditions.",
    },
    {
      title: "Hand transfer",
      icon: Hand,
      copy: "Oily hands repeatedly contact the printed surface and finish during use.",
      verify: "Set the handling cycle, pressure, formula amount and acceptable change in gloss, color and legibility.",
    },
    {
      title: "Prolonged contact",
      icon: TimerReset,
      copy: "Oil or greasy residue stays on the label face or edge for an extended period.",
      verify: "Define concentration, carrier solvent, temperature and duration, then inspect the complete construction after conditioning.",
    },
  ] as const;

  const testInputs = [
    "Actual oil, balm, food oil, essential-oil blend or lubricant and its concentration",
    "Contact route: filling splash, direct spill, closure leakage, hand transfer, wipe or prolonged edge contact",
    "Contact amount, temperature, duration, frequency and number of cycles",
    "Container material, surface coating, texture, curvature and available label panel",
    "Application timing, surface cleanliness, package temperature and adhesive dwell time",
    "Facestock, adhesive, ink, white ink, laminate or other protective finish",
    "Acceptance criteria for adhesion, edge lift, staining, legibility, color and finish appearance",
    "Manual or automatic application plus core, unwind, gap, liner and roll-diameter requirements",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Contact route</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Define How Oil Reaches the Label
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              Oil resistance is not one universal rating. Filling splash, closure leakage, hand transfer and prolonged contact expose the adhesive, edges, print and finish in different ways.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {contactRoutes.map(({ title, icon: Icon, copy, verify }) => (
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

      <section id="oil-test-matrix" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Test matrix</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Eight Inputs Before Construction Approval
            </h2>
          </div>
          <ol className="mt-10 grid gap-x-12 gap-y-6 border-t border-white/20 pt-8 md:grid-cols-2">
            {testInputs.map((item, index) => (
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
  slug: "oil-resistant-labels",
  heroTitle: "Oil-Resistant Labels for Defined Product Contact",
  heroBadge: "Formula and exposure review",
  heroDescription:
    "Oil resistance is a system requirement defined by the actual formula, contact route, duration, package surface and acceptable post-exposure appearance. Review facestock, adhesive, print protection and label geometry together, then test the complete construction under representative conditions.",
  heroHighlights: [
    "Oil, balm, food-oil and lubricant exposure reviewed separately",
    "Splash, leakage, hand transfer, wipe and prolonged contact classified before selection",
    "Adhesion, edge condition, print legibility and finish assessed against defined criteria",
  ],
  heroImage: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  heroImageAlt: "Printed labels on cosmetic and personal-care packaging",
  heroImageCaption: "Formula, package surface and contact route reviewed as one application system",
  heroSlides: [
    {
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "Printed labels on cosmetic and personal-care packaging",
      caption: "Skincare formulas · Package surface · Repeated handling",
    },
    {
      src: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
      alt: "Printed botanical labels on small essential-oil bottles",
      caption: "Essential-oil blends · Closure leakage · Label-edge contact",
    },
    {
      src: "/manus-storage/product-industrial-labels_6294141b.jpg",
      alt: "Durable printed labels on industrial oil and lubricant containers",
      caption: "Lubricants · Container handling · Wipe and residue cycles",
    },
  ],
  heroBadgeIcon: Droplets,
  heroSecondaryLabel: "Review the Oil Test Matrix",
  heroSecondaryHref: "#oil-test-matrix",
  contactPreset: "oil-resistant-labels",
  contactContext: "Oil-Resistant Labels",

  trustBarItems: [
    { label: "Formula identified" },
    { label: "Contact route defined" },
    { label: "Package surface reviewed" },
    { label: "Pass criteria agreed" },
  ],

  painPointsTitle: "Four Common Oil-Contact Label Failures",
  painPointsIntro:
    "Failures usually come from an untested interaction between formula, exposure route, package surface and label construction rather than from the facestock name alone.",
  painPoints: [
    {
      problem: "Edges lift after leakage or spill",
      consequence: "The label can flag, catch during handling or detach from the package.",
      cause: "Oil remains at the label edge, the package was contaminated during application, or the adhesive and geometry do not suit the surface and exposure.",
      fix: "Define edge-contact conditions, surface preparation and dwell time, then test the complete construction on filled representative packs.",
      accent: "#B8730C",
    },
    {
      problem: "Oil stains or softens the label",
      consequence: "The pack looks damaged and fine text, color or decoration may lose clarity.",
      cause: "The formula reaches an unprotected face, edge, ink layer or laminate boundary for longer than the construction was evaluated to handle.",
      fix: "Test the actual formula against the selected facestock, print and protection for the defined duration and cycles.",
      accent: "#2563EB",
    },
    {
      problem: "Print and finish change during handling",
      consequence: "Brand graphics and required information become scuffed, cloudy or difficult to read.",
      cause: "Repeated oily hand transfer and wiping were omitted from the approval test.",
      fix: "Set representative handling and wipe cycles, then inspect color, gloss, legibility and finish against agreed criteria.",
      accent: "#0F766E",
    },
    {
      problem: "A generic oil test gives false confidence",
      consequence: "A construction passes a short lab check but fails with the production formula or real contact route.",
      cause: "The test used a different oil, concentration, carrier solvent, temperature, duration or package surface.",
      fix: "Build the test matrix from the actual product and package, and document the exposure and acceptance criteria before approval.",
      accent: "#7C3AED",
    },
  ],
  extraSection: <OilContactTestGuide />,

  segmentsTitle: "Oil-Contact Labels by Application",
  segmentsIntro:
    "Skincare, essential-oil, balm and lubricant packaging create different contact paths, surfaces and appearance requirements.",
  segments: [
    {
      title: "Skincare Oils and Serums",
      copy: "Dropper and pump packs can combine neck residue, bathroom moisture, repeated handling and premium appearance requirements.",
      checklist: ["Review bottle coating and curvature", "Define formula leakage and hand transfer", "Inspect finish after representative handling"],
      color: "#B8730C",
    },
    {
      title: "Essential Oils and Small Bottles",
      copy: "Small glass, aluminum or plastic containers leave limited label area while concentrated formulas can reach edges and print.",
      checklist: ["Measure the usable cylindrical panel", "Identify oil blend and carrier solvent", "Test leakage and prolonged edge contact"],
      color: "#2563EB",
    },
    {
      title: "Balms, Food Oils and Lubricants",
      copy: "Jars, bottles and industrial containers may see direct spill, greasy residue, wiping and longer storage exposure.",
      checklist: ["Separate direct spill from hand transfer", "Define wipe method and exposure cycles", "Set adhesion and appearance pass criteria"],
      color: "#0F766E",
    },
  ],

  galleryTitle: "Oil-Resistant Labels in the Application Context",
  gallery: [
    {
      title: "Cosmetic and skincare packaging",
      copy: "Formula residue, container coating, curvature and desired finish are reviewed together before construction approval.",
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "Printed labels on cosmetic and skincare packaging",
      position: "object-center",
    },
    {
      title: "Essential-oil bottle exposure",
      copy: "Small bottle geometry and closure leakage can place concentrated formula directly against the label edge.",
      src: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
      alt: "Printed botanical labels on small essential-oil bottles",
      position: "object-center",
    },
    {
      title: "Industrial oil and lubricant packs",
      copy: "Container surface, handling, wipe cycles and prolonged residue require a separately defined test plan.",
      src: "/manus-storage/product-industrial-labels_6294141b.jpg",
      alt: "Durable printed labels on industrial containers",
      position: "object-center",
    },
  ],

  materialsTitle: "Construction Starting Points for Oil Contact",
  materialsIntro:
    "These materials are selection starting points, not universal oil-resistance ratings. Final suitability depends on the formula, contact route, container, adhesive, finish, temperature, duration and acceptance criteria.",
  materials: [
    {
      material: "White BOPP Film",
      rating: "Opaque graphics",
      ratingLabel: "Starting Point",
      bestFor: "Cosmetic, food-oil or lubricant packaging where a white film appearance is required",
      notes: "Review adhesive, print protection and edge exposure with the actual formula and package surface.",
      recommended: true,
    },
    {
      material: "Clear BOPP Film + White Ink",
      rating: "No-label look",
      ratingLabel: "Starting Point",
      bestFor: "Clear or colored bottles where package visibility is part of the design",
      notes: "Approve white-ink opacity, adhesive appearance, edge condition and formula contact on the intended pack.",
    },
    {
      material: "PET Film",
      rating: "Dimensional stability",
      ratingLabel: "Starting Point",
      bestFor: "Defined contact conditions where a more dimensionally stable film is being considered",
      notes: "Check stiffness, conformity and edge lift on curved or small-diameter containers before approval.",
    },
    {
      material: "Protected Paper",
      rating: "Premium texture",
      ratingLabel: "Starting Point",
      bestFor: "Applications where paper appearance is important and exposure can be tightly defined",
      notes: "Oil may enter through faces, edges or damaged protection. Test the full construction under representative contact.",
    },
  ],

  showWhySection: false,
  whyTitle: "Oil-Contact Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Oil-Contact Label Documentation",
  trustIntro: "Performance and credential claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Oil, balm, food oil, essential-oil blend or lubricant and concentration",
    "Contact route, amount, temperature, duration, frequency and wipe method",
    "Container material, coating, texture, curvature and usable label panel",
    "Application timing, surface preparation, package temperature and dwell time",
    "Facestock, adhesive, ink, white ink, laminate and required decoration",
    "Acceptance criteria for adhesion, edge lift, staining, legibility, color and finish",
    "Artwork, label dimensions, quantity, SKU split and variable information",
    "Manual or automatic application, core, unwind, gap, liner and roll diameter",
  ],
  specItems: [
    { term: "Facestocks", detail: "White BOPP, clear BOPP, PET and protected paper starting points" },
    { term: "Exposure", detail: "Defined by formula, concentration, route, temperature, duration and cycles" },
    { term: "Package fit", detail: "Reviewed against surface, coating, curvature and available label panel" },
    { term: "Pass criteria", detail: "Adhesion, edges, staining, legibility, color and finish agreed before testing" },
    { term: "MOQ", detail: "Confirmed after size, construction, decoration, quantity and SKU review" },
    { term: "Lead time", detail: "Confirmed after artwork, construction and test-scope approval" },
  ],
  industriesServed: ["Skincare", "Essential Oils", "Lip Care", "Specialty Food", "Automotive", "Industrial Lubricants"],

  faqTitle: "Oil-Resistant Label Questions",
  faqIntro:
    "Useful answers begin with the actual formula, package and contact route. These questions explain what must be defined before a construction is approved.",
  faqs: oilResistantFaqs,

  ctaTitle: "Define the Oil Exposure Before Selecting the Label",
  ctaDescription:
    "Share the formula, contact route, container, expected duration, artwork and pass criteria. We will narrow the construction and define the representative test needed before production approval.",
  ctaLabel: "Start an Oil-Resistance Review",

  relatedProducts: [
    {
      href: "/products/essential-oil-labels",
      title: "Essential Oil Labels",
      description: "Small-bottle labels reviewed around formula exposure, curvature, legibility and application.",
      image: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
      imageAlt: "Printed labels on small essential-oil bottles",
    },
    {
      href: "/products/cosmetic-labels",
      title: "Cosmetic and Skincare Labels",
      description: "Container-led label selection for bottles, jars and tubes with formula and finish review.",
      image: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      imageAlt: "Printed labels on cosmetic and skincare packaging",
    },
    {
      href: "/products/industrial-chemical-labels",
      title: "Industrial Chemical Labels",
      description: "Industrial labels reviewed around the actual container, handling and defined exposure conditions.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Durable printed labels on industrial containers",
    },
    {
      href: "/products/clear-bopp-labels",
      title: "Clear BOPP Labels",
      description: "Clear-film labels reviewed for opacity, adhesive appearance, package color and application conditions.",
      image: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      imageAlt: "Clear and printed labels on cosmetic packaging",
    },
  ],
  relatedViewAllHref: "/products/performance",
  relatedViewAllLabel: "View all performance labels",

  breadcrumb: [{ label: "By Performance", href: "/products/performance" }],
};

export default function OilResistantLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
