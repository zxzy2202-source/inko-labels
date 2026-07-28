import { CloudRain, Droplets, Hand, Waves } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const wetUseFaqs = [
  {
    q: "Are waterproof and condensation-resistant labels the same?",
    a: "Not necessarily. Humidity, condensation, splash, wet handling and immersion expose the label in different ways. Each condition needs its own application state, temperature, duration, cycles and acceptance criteria.",
  },
  {
    q: "Can labels be applied to a wet or already chilled bottle?",
    a: "That application state must be reviewed separately. A label applied to a dry room-temperature package may behave differently when applied to a chilled, damp or condensation-covered surface. Record the surface condition, package temperature and dwell time before exposure testing.",
  },
  {
    q: "Are film labels automatically waterproof?",
    a: "Film is a common starting point, not a complete performance guarantee. Adhesive, ink protection, label edges, package surface, application conditions and the wet-use cycle all affect the result.",
  },
  {
    q: "How should an ice-water or immersion label be tested?",
    a: "Define water temperature, immersion depth, duration, container movement and the acceptable adhesion and appearance after exposure. Test the finished construction on the actual or representative package.",
  },
  {
    q: "What should I send with a wet-use label inquiry?",
    a: "Send the package material and coating, water source, application and service temperatures, duration or cycle count, label size, application method, quantity and pass criteria for edges, movement, print and appearance.",
  },
  {
    q: "How are quantity and production timing confirmed?",
    a: "They are confirmed after label size, construction, finish, SKU split, artwork status, application requirements and test scope are reviewed. Wet-use validation can affect the approval sequence.",
  },
] as const;

function WetUseTestGuide() {
  const exposureClasses = [
    {
      title: "Humidity",
      icon: CloudRain,
      copy: "Moist air surrounds the package without continuous direct water contact.",
      verify: "Define humidity level, storage duration, temperature and the acceptable change in edges, paper, print and finish.",
    },
    {
      title: "Condensation cycles",
      icon: Droplets,
      copy: "A chilled package repeatedly develops surface moisture as it moves between cold and ambient conditions.",
      verify: "Record application state, dwell time, cold and ambient stages, cycle count and inspection timing.",
    },
    {
      title: "Splash, wiping and wet handling",
      icon: Hand,
      copy: "Droplets, wet hands, wiping or product residue repeatedly contact the label face and edges.",
      verify: "Define water or formula, contact amount, wipe method, pressure, frequency and appearance criteria.",
    },
    {
      title: "Ice water or immersion",
      icon: Waves,
      copy: "Part or all of the label remains under water while the package may move, rub or change temperature.",
      verify: "Set water temperature, depth, duration, movement, recovery time and acceptable adhesion, position and appearance.",
    },
  ] as const;

  const testInputs = [
    "Water source: humidity, condensation, splash, wet hands, rinse water, ice water or immersion",
    "Application state: dry, chilled, damp or another controlled package condition",
    "Application temperature, service temperature and warm/cold cycle",
    "Exposure duration, frequency, cycle count, immersion depth and container movement",
    "Container material, coating, texture, curvature and available label panel",
    "Facestock, adhesive, ink, white ink, laminate or other protective finish",
    "Acceptance criteria for edge lift, slip, tearing, ink loss, whitening, clouding and appearance",
    "Manual or automatic application plus core, unwind, gap, liner and roll-diameter requirements",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Exposure class</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Separate the Wet-Use Conditions Before Selection
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              “Waterproof” is too broad for construction approval. Humidity, condensation, wiping and immersion create different stresses at the face, print, edges and adhesive layer.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {exposureClasses.map(({ title, icon: Icon, copy, verify }) => (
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

      <section id="wet-use-test-matrix" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Test matrix</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Eight Inputs Before Wet-Use Approval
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
  slug: "waterproof-condensation-resistant-labels",
  heroTitle: "Water- and Condensation-Resistant Labels for Defined Conditions",
  heroBadge: "Wet-use application review",
  heroDescription:
    "Wet-use performance depends on the complete construction and the conditions around application and service. Define the water source, package surface, temperature, duration, cycles and acceptance criteria before selecting facestock, adhesive and print protection.",
  heroHighlights: [
    "Humidity, condensation, splash, wet handling and immersion reviewed separately",
    "Dry, chilled and damp application states identified before testing",
    "Adhesion, edges, movement, print and appearance assessed against defined criteria",
  ],
  heroImage: "/manus-storage/product-hero-beverage.jpg",
  heroImageAlt: "Printed labels on beverage bottles prepared for condensation review",
  heroImageCaption: "Water source, package state and exposure cycle reviewed as one application system",
  heroBadgeIcon: Droplets,
  heroSecondaryLabel: "Review the Wet-Use Test Matrix",
  heroSecondaryHref: "#wet-use-test-matrix",
  contactPreset: "waterproof-condensation-resistant-labels",
  contactContext: "Waterproof & Condensation-Resistant Labels",

  trustBarItems: [
    { label: "Water source defined" },
    { label: "Application state recorded" },
    { label: "Package surface reviewed" },
    { label: "Pass criteria agreed" },
  ],

  detailImages: [
    {
      src: "/manus-storage/product-hero-beverage.jpg",
      alt: "Printed beverage labels on bottles for chilled-use review",
      caption: "Bottle surface · Condensation cycle · Edge and appearance review",
    },
    {
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "Printed labels on cosmetic and personal-care bottles",
      caption: "Bathroom humidity · Wet handling · Formula-residue review",
    },
  ],

  painPointsTitle: "Four Common Wet-Use Label Failures",
  painPointsIntro:
    "A visible failure usually points to a missing application or exposure condition. Trace the symptom back to the package state, complete construction and test method before changing materials.",
  painPoints: [
    {
      problem: "Edges lift after chilling",
      consequence: "The label can flag, catch during handling or detach as condensation cycles continue.",
      cause: "Application temperature, surface moisture, dwell time, bottle curve or the cold-to-ambient cycle was not recorded.",
      fix: "Apply to the real dry, chilled or controlled damp package, record dwell time, then run the agreed condensation cycle.",
      accent: "#2563EB",
    },
    {
      problem: "Print scuffs, clouds or transfers",
      consequence: "Brand graphics and required information lose clarity during wet handling or wiping.",
      cause: "The water or residue, wiping method, pressure, cycle count and acceptable appearance were not defined.",
      fix: "Agree representative wet-handling and wiping steps, then inspect print and finish against documented criteria.",
      accent: "#0F766E",
    },
    {
      problem: "The label slips in ice water",
      consequence: "The label moves out of position or develops edge lift during the intended use event.",
      cause: "Water temperature, immersion depth, duration, container movement and recovery time were replaced by a generic waterproof claim.",
      fix: "Reproduce the intended ice-water method on the finished package and inspect position, edges, adhesion and appearance.",
      accent: "#B8730C",
    },
    {
      problem: "A film label still fails",
      consequence: "A material that appears suitable in isolation does not remain acceptable on the production package.",
      cause: "Facestock was treated as the complete solution while adhesive, print protection, edges, surface energy or application state stayed untested.",
      fix: "Evaluate the full construction on the real package under the defined application and wet-use cycle.",
      accent: "#7C3AED",
    },
  ],
  extraSection: <WetUseTestGuide />,

  segmentsTitle: "Wet-Use Labels by Application",
  segmentsIntro:
    "Beverage, personal-care and household packs can all encounter water, but their application states, package surfaces and exposure cycles are not interchangeable.",
  segments: [
    {
      title: "Chilled Beverage Packaging",
      copy: "Bottles and cans may be labeled dry before repeated refrigeration and condensation, or may enter labeling under a colder controlled condition.",
      checklist: ["Record dry or chilled application state", "Define condensation and ice-water cycles", "Inspect edge lift, movement and appearance"],
      color: "#2563EB",
    },
    {
      title: "Cosmetic and Personal Care",
      copy: "Bathroom humidity, wet hands, wiping and formula residue can act together on bottles, jars and squeezable packs.",
      checklist: ["Identify package resin and surface treatment", "Separate water exposure from formula contact", "Assess print, finish, edges and squeeze behavior"],
      color: "#B8730C",
    },
    {
      title: "Household and Wet-Handling Packs",
      copy: "Cleaning, storage and repeated handling may combine splash, wiping, curved panels and changing temperatures.",
      checklist: ["Define water or cleaning contact", "Record wipe method and cycle count", "Set adhesion and legibility criteria"],
      color: "#0F766E",
    },
  ],

  galleryTitle: "Wet-Use Labels in the Application Context",
  gallery: [
    {
      title: "Chilled beverage bottles",
      copy: "Application state, dwell time and the cold-to-ambient cycle are recorded before condensation performance is assessed.",
      src: "/manus-storage/product-hero-beverage.jpg",
      alt: "Printed beverage bottle labels for chilled-use testing",
      position: "object-center",
    },
    {
      title: "Personal-care packaging",
      copy: "Humidity, wet handling and product residue are separated so the complete construction can be tested against the intended use.",
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "Printed labels on personal-care packaging",
      position: "object-top",
    },
    {
      title: "Industrial and household containers",
      copy: "Surface, curvature, wiping and defined water contact require a package-specific review rather than a universal material rating.",
      src: "/manus-storage/product-industrial-labels_6294141b.jpg",
      alt: "Durable printed labels on industrial and household containers",
      position: "object-center",
    },
  ],

  materialsTitle: "Construction Starting Points for Wet Use",
  materialsIntro:
    "These materials are selection starting points, not universal waterproof ratings. Final suitability depends on the package, application state, adhesive, print protection, water source, temperature, duration, cycles and acceptance criteria.",
  materials: [
    {
      material: "White BOPP Film",
      rating: "Opaque film appearance",
      ratingLabel: "Starting Point",
      bestFor: "Beverage, personal-care and household packs where an opaque film face is being considered",
      notes: "Review adhesive, application state, edge exposure and print protection on the intended package.",
      recommended: true,
    },
    {
      material: "Clear BOPP Film + White Ink",
      rating: "No-label look",
      ratingLabel: "Starting Point",
      bestFor: "Clear or colored containers where package visibility is part of the design",
      notes: "Approve white-ink opacity, adhesive appearance, edges and post-exposure clarity on the actual pack.",
    },
    {
      material: "PET Film",
      rating: "Dimensional stability",
      ratingLabel: "Starting Point",
      bestFor: "Defined wet-use conditions where a more dimensionally stable film is being evaluated",
      notes: "Check stiffness, conformity, adhesive and edge lift on curved or small-diameter containers.",
    },
    {
      material: "PE Film or Protected Paper",
      rating: "Application-led option",
      ratingLabel: "Starting Point",
      bestFor: "Squeezable packs or tightly defined moisture exposure where flexibility or paper appearance matters",
      notes: "Review squeeze behavior or moisture entry through faces and edges; test the complete construction under representative conditions.",
    },
  ],

  showWhySection: false,
  whyTitle: "Wet-Use Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Wet-Use Label Documentation",
  trustIntro: "Performance and credential claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Water source: humidity, condensation, splash, wet handling, ice water or immersion",
    "Application state, package temperature, surface condition and adhesive dwell time",
    "Service temperature, warm/cold cycle, duration, frequency and cycle count",
    "Container material, coating, texture, curvature and usable label panel",
    "Facestock, adhesive, ink, white ink, laminate and required decoration",
    "Acceptance criteria for edge lift, slip, tearing, ink loss, whitening, clouding and appearance",
    "Artwork, label dimensions, quantity, SKU split and variable information",
    "Manual or automatic application, core, unwind, gap, liner and roll diameter",
  ],
  specItems: [
    { term: "Facestocks", detail: "White BOPP, clear BOPP, PET, PE and protected paper starting points" },
    { term: "Exposure", detail: "Defined by water source, temperature, duration, movement and cycles" },
    { term: "Package fit", detail: "Reviewed against material, coating, curvature, surface state and application method" },
    { term: "Pass criteria", detail: "Edges, movement, adhesion, print and appearance agreed before testing" },
    { term: "MOQ", detail: "Confirmed after size, construction, decoration, quantity and SKU review" },
    { term: "Lead time", detail: "Confirmed after artwork, construction and test-scope approval" },
  ],
  industriesServed: ["Beverage", "Personal Care", "Cosmetics", "Household Products", "Specialty Food", "Industrial Packaging"],

  faqTitle: "Water- and Condensation-Resistant Label Questions",
  faqIntro:
    "These answers separate common wet-use conditions without extending one test result to untested environments. Confirm critical performance on the actual package.",
  faqs: wetUseFaqs,

  ctaTitle: "Define the Wet-Use Conditions Before Selecting the Label",
  ctaDescription:
    "Share the water source, application state, temperature cycle, duration, container, artwork and pass criteria. We will narrow the construction and define the representative test needed before approval.",
  ctaLabel: "Start a Wet-Use Review",

  relatedProducts: [
    {
      href: "/products/beverage-bottle-labels",
      title: "Beverage Bottle Labels",
      description: "Bottle labels reviewed around container surface, application, refrigeration, condensation and presentation.",
      image: "/manus-storage/product-hero-beverage.jpg",
      imageAlt: "Printed beverage labels on bottles",
    },
    {
      href: "/products/cosmetic-labels",
      title: "Cosmetic and Skincare Labels",
      description: "Container-led label selection for bottles, jars and tubes with formula and finish review.",
      image: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      imageAlt: "Printed labels on cosmetic and skincare packaging",
    },
    {
      href: "/products/oil-resistant-labels",
      title: "Oil-Resistant Labels",
      description: "Complete constructions reviewed around the actual formula, package and contact route.",
      image: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
      imageAlt: "Printed labels on oil and serum bottles",
    },
    {
      href: "/products/white-bopp-labels",
      title: "White BOPP Labels",
      description: "Opaque film labels reviewed for package surface, adhesive, finish and application conditions.",
      image: "/manus-storage/product-hero-beverage.jpg",
      imageAlt: "White film labels on beverage packaging",
    },
  ],
  relatedViewAllHref: "/products/performance",
  relatedViewAllLabel: "View all performance labels",

  breadcrumb: [{ label: "By Performance", href: "/products/performance" }],
};

export default function WaterproofLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
