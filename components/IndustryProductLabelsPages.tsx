import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

type IndustryConfig = ProductPageConfig;

const sharedTrustBar = [
  { label: "Application conditions reviewed" },
  { label: "Construction selected by use case" },
  { label: "Artwork and variable data checked" },
  { label: "Sample criteria documented" },
];

const sharedGallery = [
  {
    title: "Printed construction review",
    copy: "Facestock, adhesive, finish and copy density are reviewed together against the actual package.",
    src: "/manus-storage/product-industrial-labels_6294141b.jpg",
    alt: "Printed labels shown in a production context",
    position: "object-center",
  },
  {
    title: "Packaging and application context",
    copy: "Container material, shape, handling and application method determine the workable construction.",
    src: "/manus-storage/factory-production-line_3b0322fe.jpg",
    alt: "Label production line used for application planning",
    position: "object-center",
  },
  {
    title: "Condition-specific testing",
    copy: "Exposure, duration, temperature, cycling and pass criteria are defined before performance language is approved.",
    src: "/manus-storage/product-petfood-labels_ecc6466e.jpg",
    alt: "Product packaging used for condition-specific label testing",
    position: "object-center",
  },
];

const sharedTrustFields = {
  showWhySection: false,
  whyTitle: "Application evidence",
  whyIntro: "Evidence and production claims will be published only after approval.",
  differentiators: [],
  showTrustSection: false,
  trustTitle: "Documentation review",
  trustIntro: "Documentation, certifications and performance claims depend on the approved project scope.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],
};

function makeConfig(overrides: Partial<IndustryConfig>): IndustryConfig {
  return {
    slug: "industry-labels",
    heroTitle: "Application-Specific Labels",
    heroBadge: "Application review",
    heroDescription: "Label construction is selected around the actual package, environment, artwork and inspection requirements.",
    heroHighlights: [
      "Container and surface reviewed before material selection",
      "Exposure conditions separated from generic material names",
      "Quantity, timing and testing confirmed after specification review",
    ],
    heroImage: "/manus-storage/product-industrial-labels_6294141b.jpg",
    heroImageAlt: "Custom product labels in an industrial production context",
    heroImageCaption: "Application fit · Controlled artwork · Defined review criteria",
    trustBarItems: sharedTrustBar,
    detailImages: [],
    painPointsTitle: "Common Application Risks",
    painPointsIntro: "The main failure risk is usually a mismatch between the package, the environment and the information the label must carry.",
    painPoints: [
      { problem: "The surface changes in use", consequence: "Edges lift, wrinkles form or the label shifts during handling.", cause: "Surface energy, curvature, texture, squeeze or application pressure was not included in selection.", fix: "Review the actual container and test the construction after the required dwell time.", accent: "#B8730C" },
      { problem: "Exposure is described too broadly", consequence: "A label passes one condition but fails under a different temperature, chemical or moisture cycle.", cause: "The medium, concentration, contact type, duration or cycling was not defined.", fix: "Write the exposure matrix and agree the pass criteria before making a performance claim.", accent: "#2563EB" },
      { problem: "Artwork is approved without the package", consequence: "Small copy, barcodes or required statements become hard to read after application.", cause: "Proofing ignored curvature, finish, contrast, quiet zones or final viewing distance.", fix: "Approve final-size printed output on the intended package or a representative mock-up.", accent: "#0F766E" },
      { problem: "Production inputs arrive late", consequence: "Roll format, version control or sample timing creates avoidable rework.", cause: "Quantity, artwork status, data fields and application equipment were not reviewed together.", fix: "Confirm the complete project brief before schedule and quantity are quoted.", accent: "#7C3AED" },
    ],
    segmentsTitle: "Labels by Use Context",
    segmentsIntro: "Different packages and operating environments require different review inputs.",
    segments: [],
    galleryTitle: "Labels in the Production Context",
    gallery: sharedGallery,
    materialsTitle: "Construction Starting Points",
    materialsIntro: "Material names are starting points, not universal performance or compliance guarantees. Final selection depends on the actual package and conditions.",
    materials: [
      { material: "White BOPP Film", rating: "Flexible starting point", ratingLabel: "Selection role", bestFor: "Opaque graphics on common plastic packaging", notes: "Review surface energy, moisture, squeeze, finish and adhesive on the actual package.", recommended: true },
      { material: "PET Film", rating: "Stable film option", ratingLabel: "Selection role", bestFor: "Durable identification where dimensional stability is important", notes: "Review stiffness, curvature, chemicals, heat, abrasion and print protection." },
      { material: "Polyimide or Specialty Film", rating: "Condition-specific option", ratingLabel: "Selection role", bestFor: "Defined heat, chemical or industrial exposure", notes: "Require a documented test scope; do not treat the film name as a rating." },
      { material: "Protected Paper", rating: "Dry-use option", ratingLabel: "Selection role", bestFor: "Controlled dry packaging and tactile presentation", notes: "Define moisture, abrasion, edge exposure and storage before approval." },
    ],
    ...sharedTrustFields,
    reviewChecklist: [
      "Package material, shape, texture, coating and usable label area",
      "Application method, temperature, pressure, dwell time and surface preparation",
      "Moisture, oil, chemical, UV, abrasion or temperature exposure with duration",
      "Required copy, languages, warnings, barcode and variable-data fields",
      "Artwork versions, proof size, color direction and inspection method",
      "Core, unwind, liner, gap, roll diameter and application equipment",
      "Quantity, sample type, acceptance criteria and replacement or rework rules",
      "Market-specific documentation or regulatory review owned by the customer team",
    ],
    specItems: [
      { term: "Facestock", detail: "Selected from paper, BOPP, PET or specialty film starting points" },
      { term: "Adhesive", detail: "Reviewed against surface, application temperature, dwell and service conditions" },
      { term: "Performance", detail: "Confirmed only against defined exposure, duration and pass criteria" },
      { term: "MOQ", detail: "Confirmed after size, construction, quantity and artwork review" },
      { term: "Lead time", detail: "Confirmed after construction, proof, data and test scope review" },
      { term: "Roll format", detail: "Specified for manual handling, printer or automatic applicator" },
    ],
    industriesServed: [],
    faqTitle: "Application Label Questions",
    faqIntro: "The following answers identify the inputs required before a construction, quantity or schedule can be confirmed.",
    faqs: [
      { q: "Can you recommend a label material from the product category alone?", a: "The category is a useful starting point, but the package surface, shape, contents, application method and service conditions are needed before a construction can be recommended." },
      { q: "Do you offer a fixed minimum order quantity and lead time?", a: "Quantity and timing are confirmed after size, material, artwork, version count, roll format, sample scope and production requirements are reviewed." },
      { q: "Can you guarantee resistance to a specific exposure?", a: "Resistance is condition-specific. Define the medium, concentration, contact type, temperature, duration, cycling and pass criteria, then test the complete construction on the representative package." },
      { q: "Can you help with regulated or hazard communication artwork?", a: "The customer team must own the applicable market rules and approved content. We can review dimensions, printability, hierarchy and production constraints against the supplied artwork." },
      { q: "What should be sent for a project review?", a: "Send the package or dimensions, artwork, contents, application method, storage and exposure conditions, quantity, roll requirements and any barcode or variable-data specifications." },
    ],
    ctaTitle: "Ready to Review Your Label Application?",
    ctaDescription: "Share the package, artwork, conditions and roll requirements. We will identify the missing specifications before confirming a construction or production plan.",
    ctaLabel: "Review My Application",
    relatedProducts: [],
    relatedViewAllHref: "/products/by-industry",
    relatedViewAllLabel: "View all industry label paths",
    breadcrumb: [{ label: "By Industry", href: "/products/by-industry" }],
    ...overrides,
  };
}

export const petProductLabelsConfig = makeConfig({
  slug: "pet-product-labels",
  heroTitle: "Pet Food and Pet Care Labels",
  heroBadge: "Pet packaging review",
  heroDescription: "Labels for dry food bags, wet food cans, treats and care products, selected around moisture, grease, refrigeration, package flex and the required retail information.",
  heroHighlights: ["Pouch, can, jar or bottle surface reviewed before adhesive selection", "Moisture, grease, condensation and refrigeration separated by use case", "Nutrition panels, ingredients, barcodes and SKU versions checked at final size"],
  heroImage: "/manus-storage/product-petfood-labels_ecc6466e.jpg",
  heroImageAlt: "Pet food packaging with printed product labels",
  heroImageCaption: "Pet food packaging · Moisture review · Retail copy control",
  segmentsTitle: "Pet Packaging by Use Case",
  segmentsIntro: "Dry food, wet food, treats and care products do not share the same surface or exposure profile.",
  segments: [
    { title: "Dry Food Bags", copy: "Flexible films and filled bags need review for flexing, scuffing, grease and seam or gusset placement.", checklist: ["Bag film and coating", "Gusset and flex points", "Nutrition copy and barcode space"], color: "#B8730C" },
    { title: "Wet Food Cans", copy: "Metal cans and chilled handling require attention to condensation, curvature, seam position and abrasion.", checklist: ["Can finish and curve", "Condensation and refrigeration", "Edge position and dwell"], color: "#2563EB" },
    { title: "Treats and Care Products", copy: "Small packs, pouches and bottles often combine dense copy with repeated handling and multiple SKUs.", checklist: ["SKU and artwork matrix", "Grease or liquid contact", "Final-size copy and code review"], color: "#0F766E" },
  ],
  materials: [
    { material: "White BOPP Film", rating: "Moisture-aware starting point", ratingLabel: "Selection role", bestFor: "Opaque graphics on pouches, cans and rigid containers", notes: "Test flexing, grease, condensation, adhesive dwell and edge exposure on the intended pack.", recommended: true },
    { material: "Clear BOPP Film", rating: "Clear-pack direction", ratingLabel: "Selection role", bestFor: "Transparent packs where product visibility or a no-label-look is required", notes: "Review adhesive visibility, bubbles, white ink and application alignment." },
    { material: "Coated Paper", rating: "Dry presentation option", ratingLabel: "Selection role", bestFor: "Dry packs and tactile retail presentation", notes: "Define moisture, grease, scuff and protective finish requirements before approval." },
  ],
  industriesServed: ["Dry Pet Food", "Wet Pet Food", "Pet Treats", "Pet Supplements", "Grooming Products", "Pet Care"],
  faqTitle: "Pet Product Label Questions",
  faqs: [
    { q: "Can labels adhere to flexible pet food pouches?", a: "They can be evaluated for flexible films when the pouch structure, coating, flexing, surface cleanliness, application pressure and dwell time are defined. A high-tack label name alone does not establish suitability." },
    { q: "How should pet food contact or indirect-contact requirements be handled?", a: "The customer should define the applicable market, contact scenario and approved material or ink documentation. We can review the supplied specification and production constraints without making an unqualified regulatory claim." },
    { q: "Can one order cover dry food bags and wet food cans?", a: "Multiple formats can be planned, but each package needs its own surface, curvature, moisture, artwork and roll specification review. Shared branding does not make the constructions interchangeable." },
    { q: "What should be tested for refrigerated pet food?", a: "Test application temperature, condensation, refrigeration duration, handling, edge exposure and the actual pack surface. If grease or liquid contact is expected, include it in the agreed pass criteria." },
    { q: "Can you print detailed nutrition panels and barcodes?", a: "The artwork can be reviewed for final-size text, contrast, quiet zones and print process. Representative output should be inspected and scanned before production approval." },
  ],
  relatedProducts: [
    { href: "/products/food-packaging-labels", title: "Food Packaging Labels", description: "Application-specific labels for jars, pouches, cans and cartons.", image: "/manus-storage/product-petfood-labels_ecc6466e.jpg", imageAlt: "Food packaging labels" },
    { href: "/products/supplement-labels", title: "Supplement Labels", description: "Detailed copy and controlled artwork version review for bottles and jars.", image: "/manus-storage/product-supplement-labels_0b224cc0.jpg", imageAlt: "Supplement bottle labels" },
  ],
});

export const automotiveLabelsConfig = makeConfig({
  slug: "automotive-lubricant-labels",
  heroTitle: "Automotive and Lubricant Labels",
  heroBadge: "Fluid, surface and service review",
  heroDescription: "Labels for oils, lubricants, additives, parts and service products, selected around container resin, fluid contact, abrasion, temperature and the required identification life.",
  heroHighlights: ["Oil, solvent and cleaning-fluid exposure defined by product and contact route", "Metal, painted, plastic and rubber surfaces reviewed separately", "Temperature, UV, abrasion and service duration turned into test criteria"],
  heroImage: "/manus-storage/product-industrial-labels_6294141b.jpg",
  heroImageAlt: "Industrial product labels for automotive and lubricant applications",
  heroImageCaption: "Fluid containers · Durable identification · Condition-specific review",
  segmentsTitle: "Automotive Label Use Cases",
  segmentsIntro: "A lubricant bottle, under-hood part and outer carton can require different facestock, adhesive and protection.",
  segments: [
    { title: "Fluid Containers", copy: "Bottle, can and drum labels must be reviewed against oil, solvent, squeeze, scuff and storage exposure.", checklist: ["Container resin and shape", "Fluid contact and wipe route", "Artwork and hazard information"], color: "#B8730C" },
    { title: "Parts and Components", copy: "Small identification labels often need barcodes, serial data, abrasion review and durable attachment to metal or coated surfaces.", checklist: ["Metal or coating type", "Code size and scan distance", "Service duration and abrasion"], color: "#2563EB" },
    { title: "Outdoor and Service Packs", copy: "Labels may see UV, temperature changes, handling and cleaning during storage or field use.", checklist: ["UV and temperature cycle", "Cleaning or solvent contact", "Replacement and traceability rules"], color: "#0F766E" },
  ],
  materials: [
    { material: "PET Film", rating: "Durable starting point", ratingLabel: "Selection role", bestFor: "Defined abrasion, fluid or outdoor identification projects", notes: "Review adhesive, print protection, temperature, UV and actual fluid exposure together.", recommended: true },
    { material: "White BOPP Film", rating: "Flexible packaging option", ratingLabel: "Selection role", bestFor: "Bottle and container graphics where flexibility and opacity are useful", notes: "Check squeeze, oil contact, surface energy, edge exposure and dwell." },
    { material: "Polyimide Film", rating: "Heat-specific option", ratingLabel: "Selection role", bestFor: "Defined elevated-temperature identification tasks", notes: "Require application, continuous, peak, duration and cycling conditions before selection." },
  ],
  industriesServed: ["Engine Oils", "Lubricants", "Automotive Parts", "Fluids and Additives", "Service Products", "Equipment Identification"],
  faqTitle: "Automotive Label Questions",
  faqs: [
    { q: "What temperature can automotive labels withstand?", a: "There is no single rating for every automotive label. Define the surface, application temperature, continuous and peak temperature, duration, cycling, fluid exposure and pass criteria before selecting a construction." },
    { q: "Can labels adhere to metal engine components?", a: "Metal, painted, powder-coated and rubber surfaces should be reviewed separately. Surface preparation, application pressure, dwell and service conditions determine whether a construction is appropriate." },
    { q: "Are automotive labels resistant to engine oil and lubricants?", a: "Oil resistance is specific to the fluid, concentration, contact type, temperature and duration. Test the complete facestock, ink, adhesive and protection on the actual surface." },
    { q: "Do you offer outdoor automotive labels?", a: "Outdoor use can be reviewed around UV, moisture, temperature cycling, abrasion and service duration. Those conditions must be included together in the test plan." },
    { q: "Can one order cover containers, cartons and parts?", a: "A coordinated order is possible, but each component should retain its own geometry, surface, artwork, roll and exposure specification." },
  ],
  relatedProducts: [
    { href: "/products/industrial-chemical-labels", title: "Industrial and Chemical Labels", description: "Identification constructions reviewed around chemical, temperature and service conditions.", image: "/manus-storage/product-industrial-labels_6294141b.jpg", imageAlt: "Industrial chemical labels" },
    { href: "/products/high-temp-labels", title: "High-Temperature Labels", description: "Heat exposure separated into application, continuous, peak and cycling conditions.", image: "/manus-storage/product-industrial-labels_6294141b.jpg", imageAlt: "High-temperature industrial labels" },
  ],
});

export const industrialLabelsConfig = makeConfig({
  slug: "industrial-chemical-labels",
  heroTitle: "Industrial and Chemical Labels",
  heroBadge: "Chemical, surface and service review",
  heroDescription: "Identification labels for chemical containers, machinery, drums, IBCs and industrial equipment, selected around the actual agent, surface, temperature, outdoor exposure and traceability need.",
  heroHighlights: ["Chemical agent, concentration and contact route documented before selection", "Rough, coated, metal and plastic surfaces reviewed by application", "Hazard communication artwork and traceability fields checked against supplied requirements"],
  heroImage: "/manus-storage/product-industrial-labels_6294141b.jpg",
  heroImageAlt: "Industrial labels used for equipment and chemical packaging",
  heroImageCaption: "Industrial identification · Chemical exposure · Traceability review",
  segmentsTitle: "Industrial Label Use Cases",
  segmentsIntro: "Drums, machinery, warehouse assets and chemical packages expose labels to different physical and information demands.",
  segments: [
    { title: "Chemical Containers", copy: "Drums, cans and IBCs need chemical, temperature, surface and hazard-copy review together.", checklist: ["Agent and concentration", "Splash, wipe or immersion", "Required hazard and precautionary copy"], color: "#B8730C" },
    { title: "Equipment and Assets", copy: "Asset labels often need durable attachment, serial or barcode data and a defined service period.", checklist: ["Surface texture and coating", "Scan distance and code size", "Abrasion, UV and maintenance"], color: "#2563EB" },
    { title: "Warehouse and Logistics", copy: "Large formats and repeated handling require attention to roll, sheet or manual application and replacement rules.", checklist: ["Container dimensions", "Handling and storage", "Replacement and reconciliation"], color: "#0F766E" },
  ],
  materials: [
    { material: "PET Film", rating: "Durable starting point", ratingLabel: "Selection role", bestFor: "Industrial identification with defined abrasion or moisture exposure", notes: "Test chemical, UV, temperature, edge and print-protection conditions together.", recommended: true },
    { material: "Polyimide Film", rating: "Heat-specific option", ratingLabel: "Selection role", bestFor: "Defined elevated-temperature equipment identification", notes: "The actual surface, heat profile and adhesive must be part of approval." },
    { material: "Aluminum Foil", rating: "Specialty option", ratingLabel: "Selection role", bestFor: "Specific industrial or high-heat identification directions", notes: "Review forming, edge behavior, print protection, adhesive and handling method." },
    { material: "PE Film", rating: "Flexible option", ratingLabel: "Selection role", bestFor: "Flexible or shape-changing industrial packages", notes: "Review stretch, surface energy, chemical contact, adhesive and print protection." },
  ],
  industriesServed: ["Industrial Chemicals", "Manufacturing", "Logistics", "Warehousing", "Oil and Gas", "Equipment Identification"],
  faqTitle: "Industrial and Chemical Label Questions",
  faqs: [
    { q: "Does chemical resistance cover every chemical?", a: "No. Define the agent, concentration, temperature, contact type and duration. Splash, wipe, vapour, continuous contact and immersion are separate exposure modes." },
    { q: "How should hazard communication artwork be specified?", a: "The customer should provide the applicable market, approved pictograms, signal words, hazard and precautionary statements, languages and format requirements. We can review production fit and legibility against that artwork." },
    { q: "Can industrial labels be used outdoors?", a: "Outdoor service requires combined review of UV, moisture, temperature cycling, abrasion, surface and service duration. A generic outdoor claim is not a substitute for that test scope." },
    { q: "Can you produce large labels for drums and IBCs?", a: "Large-format work can be reviewed from the container dimensions, application method, liner, roll or sheet format, artwork density and handling requirements." },
    { q: "Can you add serial numbers, barcodes or tamper evidence?", a: "These features can be planned when the data source, code type, scan method, evidence requirement, substrate and inspection workflow are defined." },
  ],
  relatedProducts: [
    { href: "/products/chemical-resistant-labels", title: "Chemical-Resistant Labels", description: "Exposure-specific construction review for defined chemicals and contact modes.", image: "/manus-storage/product-industrial-labels_6294141b.jpg", imageAlt: "Chemical-resistant labels" },
    { href: "/products/variable-data-labels", title: "Variable Data Labels", description: "Serial, barcode and multi-SKU workflows with controlled data review.", image: "/manus-storage/factory-production-line_3b0322fe.jpg", imageAlt: "Variable data label production" },
  ],
});

export const highTemperatureLabelsConfig = makeConfig({
  slug: "high-temp-labels",
  heroTitle: "High-Temperature Labels",
  heroBadge: "Thermal profile review",
  heroDescription: "Labels for defined elevated-temperature applications, selected by separating application temperature, continuous service, peak exposure, duration, cycling, surface and print protection.",
  heroHighlights: ["Application, continuous and peak temperatures recorded separately", "Duration, ramp rate, cycles and cooling conditions included in the test brief", "Surface, adhesive, ink and protection evaluated as one construction"],
  heroImage: "/manus-storage/product-industrial-labels_6294141b.jpg",
  heroImageAlt: "Industrial labels used for elevated-temperature application review",
  heroImageCaption: "Thermal profile · Surface fit · Condition-specific approval",
  segmentsTitle: "High-Temperature Use Cases",
  segmentsIntro: "An oven, autoclave, electronics component and automotive part can have different thermal profiles and surface requirements.",
  segments: [
    { title: "Process and Oven Exposure", copy: "Short peaks and repeated cycles require a time-temperature profile, not a single headline temperature.", checklist: ["Ramp and dwell profile", "Cycle count and cooling", "Surface and print protection"], color: "#B8730C" },
    { title: "Sterilization and Autoclave", copy: "Steam, pressure, wet heat and repeated cycles must be specified with the substrate and adhesive.", checklist: ["Steam and pressure profile", "Cycle count and duration", "Legibility after exposure"], color: "#2563EB" },
    { title: "Components and Equipment", copy: "Small labels may combine heat with chemicals, abrasion, soldering or barcode requirements.", checklist: ["Component surface", "Peak and continuous exposure", "Code and inspection method"], color: "#0F766E" },
  ],
  materials: [
    { material: "Polyimide Film", rating: "Heat-specific starting point", ratingLabel: "Selection role", bestFor: "Defined elevated-temperature identification projects", notes: "Confirm adhesive, ink, dwell, peak, continuous exposure and cycling on the actual surface.", recommended: true },
    { material: "High-Temperature PET", rating: "Moderate heat option", ratingLabel: "Selection role", bestFor: "Projects whose defined profile fits the selected PET construction", notes: "Do not transfer a rating between adhesives, inks, finishes or temperature profiles." },
    { material: "Aluminum Foil", rating: "Specialty option", ratingLabel: "Selection role", bestFor: "Specific industrial identification directions involving heat or metallic surfaces", notes: "Review forming, edge behavior, adhesive, print protection and handling." },
  ],
  industriesServed: ["Electronics Manufacturing", "Automotive", "Aerospace", "Industrial Processing", "Medical Devices", "Equipment Identification"],
  faqTitle: "High-Temperature Label Questions",
  faqs: [
    { q: "What is the maximum temperature for your high-temperature labels?", a: "There is no universal maximum for every construction. Define application, continuous and peak temperature, duration, ramp rate, cycles, cooling, surface and pass criteria before selecting a material and adhesive." },
    { q: "Are high-temperature labels suitable for autoclaves?", a: "Autoclave suitability depends on steam, pressure, temperature, duration, cycle count, surface and post-cycle legibility. Test the complete construction under the intended sterilization profile." },
    { q: "Can the labels withstand thermal cycling?", a: "Thermal cycling must be defined by temperature range, ramp, dwell, cycle count, cooling and any combined chemical or mechanical exposure. The complete construction should be tested on the actual surface." },
    { q: "Which printing method should be used?", a: "Print and protection should be selected with the facestock and thermal profile. Approve representative output after the intended exposure and inspect color, legibility, adhesion and code readability." },
    { q: "Can you make small high-temperature labels for electronics?", a: "Small-format production can be reviewed from the available area, copy, code size, surface, application method and thermal profile. Final-size proofing and component testing are required before release." },
  ],
  relatedProducts: [
    { href: "/products/automotive-lubricant-labels", title: "Automotive and Lubricant Labels", description: "Fluid, surface, abrasion, UV and temperature conditions reviewed by component.", image: "/manus-storage/product-industrial-labels_6294141b.jpg", imageAlt: "Automotive and lubricant labels" },
    { href: "/products/industrial-chemical-labels", title: "Industrial and Chemical Labels", description: "Chemical, outdoor, traceability and service conditions defined before selection.", image: "/manus-storage/product-industrial-labels_6294141b.jpg", imageAlt: "Industrial and chemical labels" },
  ],
});

export function PetProductLabelsPage() { return <ProductPageTemplate config={petProductLabelsConfig} />; }
export function AutomotiveLabelsPage() { return <ProductPageTemplate config={automotiveLabelsConfig} />; }
export function IndustrialLabelsPage() { return <ProductPageTemplate config={industrialLabelsConfig} />; }
export function HighTemperatureLabelsPage() { return <ProductPageTemplate config={highTemperatureLabelsConfig} />; }
