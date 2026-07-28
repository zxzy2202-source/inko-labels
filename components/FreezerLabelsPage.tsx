import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Barcode,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck,
  FlaskConical,
  Gauge,
  Package,
  Printer,
  Snowflake,
  Thermometer,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import FaqItem from "@/components/FaqItem";
import RelatedProductsSection from "@/components/RelatedProductsSection";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

// ─── Hero bar highlights ──────────────────────────────────────────────────────
const heroHighlights = [
  "Cryogenic adhesive — tested on your pack, not on a data sheet",
  "Define the minimum service temperature and freeze-thaw cycle before approval",
  "Confirm application temperature, surface condition and dwell time on the real pack",
] as const;

// ─── Pain points ─────────────────────────────────────────────────────────────
const painPoints = [
  {
    icon: AlertTriangle,
    problem: "The label falls off — weeks after leaving the line",
    consequence: "By the time it shows up, the product is already in a retailer's freezer or a consumer's hand. There's no quiet fix. A single recall event costs more than a full year of label spend.",
    cause: "Standard adhesives start losing peel strength below −5 °C. The face material stays intact; it's the bond that fails — during the first freeze cycle, invisibly, before anyone notices.",
    fix: "We confirm the adhesive grade against your specific surface material, application temperature and minimum service temperature. Not from a data sheet. On your actual pack.",
    accent: "#2563EB",
  },
  {
    icon: Snowflake,
    problem: "Condensation lifts the label off the pack",
    consequence: "A bubbled or wrinkled label looks like a damaged product. Barcodes stop scanning. The problem shows up at the checkout or receiving dock — not in the factory.",
    cause: "Every time a frozen pack warms up, moisture condenses at the label interface. Paper absorbs it and cockles. Some adhesives soften and release. The label that looked fine at −20 °C fails at +4 °C.",
    fix: "BOPP and PET film substrates with condensation-resistant adhesives, reviewed against your actual distribution route — not a generic 'moisture-resistant' tick box.",
    accent: "#1D4ED8",
  },
  {
    icon: Barcode,
    problem: "Barcodes scan clean in the factory, fail in the cold chain",
    consequence: "Shipments get held at receiving docks. Lot traceability breaks. For pharmaceutical cold chain, a failed scan is a regulatory non-conformance — not just an inconvenience.",
    cause: "Low temperature shifts ink contrast. Thermal transfer labels are especially vulnerable: ribbon and facestock compatibility that works at room temperature can fall apart below −10 °C.",
    fix: "We run a representative proof — printed with your data, on your substrate, at your service temperature — and confirm scan grade before any production volume is approved.",
    accent: "#0F2744",
  },
  {
    icon: Thermometer,
    problem: "Applied cold, the label never actually bonds",
    consequence: "Edge-lifting starts at the line. It gets worse through distribution. The label looks fine on day one and is peeling off by delivery — which means it passed every check and still failed.",
    cause: "Standard adhesives need a dry surface above roughly 10 °C to wet out fully. Apply to a frosted or chilled package and the initial tack is there, but the permanent bond never forms.",
    fix: "Application temperature is the first thing we ask. If your line runs cold or labels go onto chilled packs, a freeze-on adhesive is specified — not discovered after the first production run.",
    accent: "#8A5208",
  },
] as const;

// ─── Temperature range data ───────────────────────────────────────────────────
const tempRanges = [
  { label: "Standard Refrigeration", range: "+2 °C to +8 °C", color: "#1D4ED8", width: "25%", note: "Standard paper or BOPP with general adhesive" },
  { label: "Domestic Freezer", range: "−18 °C to −20 °C", color: "#2563EB", width: "55%", note: "Freezer-grade BOPP with low-temp adhesive" },
  { label: "Commercial Deep Freeze", range: "−25 °C to −30 °C", color: "#1D4ED8", width: "70%", note: "Freezer-grade BOPP or PET with cryogenic adhesive" },
  { label: "Cryogenic / Cold Chain", range: "−40 °C and below", color: "#0F2744", width: "100%", note: "PET or BOPP film with cryogenic-grade adhesive system" },
] as const;

// ─── Audience segments ────────────────────────────────────────────────────────
const segments = [
  {
    icon: Package,
    title: "Frozen Food & Ice Cream",
    copy: "The label goes on at room temperature, the pack goes straight into the blast freezer. You get one shot at adhesion — there is no re-application after freezing. The adhesive has to wet out fully before the surface drops below −5 °C, then hold through every thaw cycle the consumer puts it through.",
    checklist: [
      "Dry application surface confirmed before labeling",
      "Freeze-cycle adhesion tested on your actual pack",
      "Condensation and ice-bloom resistance confirmed",
      "FDA food-contact adhesive and inks",
    ],
    color: "#2563EB",
  },
  {
    icon: FlaskConical,
    title: "Pharmaceutical & Biotech",
    copy: "A vial label that loses scan quality in ultra-low freezer storage can interrupt traceability. Lot number, expiry date and serial identifiers need to remain legible and machine-readable through the defined storage, shipping and thaw profile on the actual container.",
    checklist: [
      "Minimum service temperature and dwell time documented",
      "Lot, expiry and serial data verified with the target scanner",
      "Applicable supplier and compliance documents identified before approval",
      "Small-format die-cutting for vials, ampoules and cryovials",
    ],
    color: "#0F2744",
  },
  {
    icon: Truck,
    title: "Cold Chain Logistics",
    copy: "A barcode that scans at 20 °C may not scan at 2 °C with condensation on the surface. Logistics labels move through loading docks, cold stores and refrigerated trucks — often with no human check between origin and receiving. If the scan fails, the shipment stops.",
    checklist: [
      "Scan grade confirmed at rated temperature and humidity",
      "Condensation-tolerant adhesive and face material",
      "Thermal transfer and pre-printed roll options",
      "Roll spec confirmed for your logistics applicator",
    ],
    color: "#B8730C",
  },
] as const;

// ─── Application gallery ──────────────────────────────────────────────────────
const applicationGallery = [
  {
    title: "Frozen food pouches and bags",
    copy: "Confirm the dry application temperature and the available dwell time before the pack enters the blast freezer. The adhesive needs enough time to wet out on the actual pouch surface before the temperature drops.",
    src: "/manus-storage/product-food-labels_1701c8ab.jpg",
    alt: "Printed labels applied to frozen food packaging pouches",
    position: "object-center",
  },
  {
    title: "Ice cream tubs and cylindrical containers",
    copy: "Every time the tub goes from −22 °C storage to a retail display at +4 °C, moisture condenses at the label edge. Paper cockles. Some adhesives release. BOPP film with a condensation-resistant adhesive holds through the cycle.",
    src: "/manus-storage/product-supplement-labels_0b224cc0.jpg",
    alt: "Labels on cylindrical containers suitable for cold storage",
    position: "object-top",
  },
  {
    title: "Cold chain cartons and logistics labels",
    copy: "A barcode that fails to scan at a receiving dock holds the entire shipment. Labels moving through cold storage, refrigerated transport and loading docks need adhesion and print that survives the full journey, not just the factory.",
    src: "/manus-storage/factory-production-line_3b0322fe.jpg",
    alt: "Roll labels on a production line for cold chain packaging",
    position: "object-center",
  },
] as const;

// ─── Material selection guide ─────────────────────────────────────────────────
const materialGuide = [
  {
    material: "White BOPP + Cryogenic Adhesive",
    tempRating: "−40 °C",
    bestFor: "Frozen food, ice cream, retail frozen packs",
    notes: "Most cost-effective; gloss or matte lamination available; apply at room temperature",
    recommended: true,
  },
  {
    material: "PET Film + Cryogenic Adhesive",
    tempRating: "−40 °C",
    bestFor: "Pharma vials, biotech samples, chemical-exposed environments",
    notes: "Higher dimensional stability; preferred where chemical contact is possible",
    recommended: false,
  },
  {
    material: "BOPP + Freezer-Grade Adhesive",
    tempRating: "−20 °C",
    bestFor: "Domestic freezer products, standard frozen food",
    notes: "Lower cost than cryogenic grade; sufficient for most consumer frozen food",
    recommended: false,
  },
  {
    material: "Coated Paper + Freezer-Grade Adhesive",
    tempRating: "−20 °C",
    bestFor: "Dry-surface cartons, fiber-based packaging",
    notes: "Paper face only; must apply to completely dry surfaces; not suitable for wet condensation",
    recommended: false,
  },
] as const;

// ─── Why INKO: differentiators ───────────────────────────────────────────────
const differentiators = [
  {
    icon: ClipboardCheck,
    title: "We ask before we quote",
    copy: "A wrong adhesive grade costs more to fix than it cost to specify correctly. So before we quote anything, we ask: what's the pack, where does it go, how cold does it get, what does the labeling line look like. Most suppliers skip that conversation.",
    contrast: "Competitors: size + material name → price → failure discovered post-production",
    inko: "INKO: application review → construction recommendation → confirmed on your actual pack → quote",
  },
  {
    icon: FileCheck,
    title: "Tested on your pack. Not on a data sheet.",
    copy: "Any adhesive supplier can write '−40 °C rated' on a TDS. That number is measured on a steel panel under controlled lab conditions. Your LDPE pouch at 15 °C line temperature is a different test entirely. We run the test that matters.",
    contrast: "Competitors: −40 °C rating per adhesive TDS, not validated on your substrate",
    inko: "INKO: adhesion confirmed on your surface, your application temperature, your freeze-thaw profile",
  },
  {
    icon: FileCheck,
    title: "Compliance documents ship with the order",
    copy: "Retailers and food safety auditors don't accept verbal assurances. FDA food-contact compliance, material safety data sheets and GMP-compatible declarations are prepared during the project review and ready when the goods arrive — not two weeks later.",
    contrast: "Competitors: documentation available on request, timeline unknown",
    inko: "INKO: compliance pack prepared upfront, filed per order, available for audit on delivery",
  },
  {
    icon: Truck,
    title: "Roll spec confirmed before production, not after rejection",
    copy: "A perfect label on the wrong core size stops an automated line. Wrong wind direction means the applicator runs in reverse. We confirm core, OD, gap, sensing method and carton ID against your actual applicator spec — before the first roll is cut.",
    contrast: "Competitors: standard roll specs ship unless you catch the error first",
    inko: "INKO: roll format locked to your applicator; carton ID reconciled before shipment",
  },
] as const;

// ─── Factory capabilities ─────────────────────────────────────────────────────
const factoryCapabilities = [
  {
    icon: Printer,
    title: "Flexographic printing purpose-built for performance labels",
    lines: [
      "Multi-colour flexo presses running BOPP, PET and specialty film stocks",
      "Inline lamination, hot foil, cold foil and spot UV in a single pass",
      "Die-cutting tolerances held to ±0.1 mm for small-format and vial labels",
      "Colour management against approved reference across repeat orders",
    ],
  },
  {
    icon: Gauge,
    title: "Adhesive coating and cryogenic-grade systems",
    lines: [
      "Cryogenic-grade adhesive systems coated and calendered in-house",
      "Separate adhesive lots for food-contact, pharma and industrial applications",
      "Application temperature range: −10 °C cold-apply to standard room-temp apply",
      "Peel and shear tested per lot against rated service temperature",
    ],
  },
  {
    icon: Package,
    title: "Roll converting and machine-ready output",
    lines: [
      "Slitting to ±0.5 mm width tolerance for automatic applicator lines",
      "Core sizes: 25 mm, 40 mm, 76 mm — confirmed against applicator spec",
      "Inside and outside wind, label gap, sensing notch and liner options",
      "Roll OD, labels-per-roll and carton ID controlled per order",
    ],
  },
] as const;

const qcSteps = [
  {
    step: "01",
    phase: "Incoming material check",
    detail: "Facestock, adhesive and liner are checked against the approved spec before entering the press. Cryogenic adhesive lots are cold-peel tested per lot — not per batch record.",
  },
  {
    step: "02",
    phase: "First-article approval",
    detail: "A press proof is pulled at run start. Colour, register, die position, peel and barcode grade are compared to the approved reference. The run does not proceed until the proof passes.",
  },
  {
    step: "03",
    phase: "In-process monitoring",
    detail: "Colour density, web tension, lamination bond and die pressure are checked at set intervals. An out-of-spec reading stops the run — it does not get averaged out.",
  },
  {
    step: "04",
    phase: "Finished goods check",
    detail: "Roll count, OD, core, wind direction and carton quantity are verified before packing. A retained sample from each cryogenic or food-contact lot is cold-adhesion tested and logged.",
  },
  {
    step: "05",
    phase: "Release documentation",
    detail: "Material lot numbers, test results and compliance statements are filed per order. Retained samples are held 12 months. Everything needed for a retailer or regulatory audit is on file before the goods ship.",
  },
] as const;

// ─── Trust signals ────────────────────────────────────────────────────────────
const trustStats = [
  { value: "15+", label: "Years running flexo presses — not reselling from a broker" },
  { value: "40+", label: "Export markets: food, pharma, industrial and cold chain" },
  { value: "−40 °C", label: "The actual temperature our cryogenic adhesive is tested at" },
  { value: "FDA", label: "Food-contact compliance — document ready, not on request" },
] as const;

const trustBadges = [
  { label: "FDA Food-Contact Compliance" },
  { label: "GMP-Compatible Materials" },
  { label: "Material Safety Data Sheets" },
  { label: "Compliance Declaration Letters" },
  { label: "Freeze-Thaw Test Records" },
  { label: "Application Review on File" },
] as const;

// ─── Project review checklist ─────────────────────────────────────────────────
const reviewChecklist = [
  "Application temperature — what is the surface temperature when the label goes on?",
  "Service temperature — what is the coldest this pack will ever reach?",
  "Pack material and surface finish (LDPE, PP, glass, foil, fiber, recycled)",
  "Condensation exposure — does the pack sweat, frost, or stay dry?",
  "Freeze-thaw cycles — how many, and between what temperatures?",
  "Label size, artwork, variable data (lot number, expiry date, serial)",
  "Application method — hand-apply, automatic applicator, or on-demand thermal print?",
  "Roll format — core size, wind direction, labels per roll, max OD",
] as const;

// ─── Case studies ────────────────────────────────────────────────────────────
const caseStudies = [
  {
    industry: "Frozen Ready Meals",
    buyer: "Contract manufacturer · 12 SKUs · EU export",
    problem: "Labels applied on a dry line at 15 °C were failing during blast-freeze at −30 °C — edge-lifting visible within 48 hours. The adhesive had been specified from a data sheet, not tested on the actual pouch film.",
    solution: "We reviewed the line temperature, pouch surface energy and blast-freeze profile. A BOPP/cryogenic construction was confirmed on the actual film with a 72-hour freeze-cycle test before any production was released.",
    result: "Zero label failures across the first three production batches. Roll specifications were locked to the client's applicator, and FDA food-contact compliance documentation was provided for retailer audit.",
    metric: "0 failures",
    metricLabel: "across first 3 batches",
    accent: "#2563EB",
  },
  {
    industry: "Pharmaceutical Cold Chain",
    buyer: "Pharma distributor · Vaccine vials · −40 °C storage",
    problem: "Variable data labels (lot number, expiry date) were losing scan grade after liquid nitrogen storage. The thermal transfer ribbon was not rated for cryogenic temperatures, and the facestock was absorbing moisture during thaw.",
    solution: "We specified a PET film with a cryogenic-grade adhesive and a ribbon/facestock combination tested to Grade A scan performance at −40 °C. A production proof was run, scanned and approved before batch release.",
    result: "Scan grade maintained at Grade A through 10 freeze-thaw cycles in independent testing. GMP-compatible material declarations provided for regulatory submission.",
    metric: "Grade A",
    metricLabel: "scan performance at −40 °C",
    accent: "#0F2744",
  },
  {
    industry: "Ice Cream & Frozen Desserts",
    buyer: "Brand owner · 6 SKUs · Retail + foodservice",
    problem: "Paper labels were cockling when ice cream tubs moved from the blast freezer to the retail display cabinet. The moisture cycling was causing visible bubbling within 2 weeks of shelf placement.",
    solution: "Paper substrate was replaced with white BOPP and a condensation-resistant adhesive. The construction was validated against the client's specific temperature cycling profile — from −22 °C storage to +4 °C retail display.",
    result: "No label cockling or edge-lifting reported after 6 months of retail distribution. Roll format was adjusted to match the client's existing applicator without line modifications.",
    metric: "6 months",
    metricLabel: "retail distribution, zero failures",
    accent: "#1D4ED8",
  },
] as const;

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: "What is the difference between a freezer-grade and a cryogenic-grade adhesive?",
    a: "Freezer-grade and ultra-low-temperature adhesives are supplied with different application and service-temperature ranges. Verify the supplier data sheet, then confirm the selected construction on the actual package under the defined dwell time, minimum temperature, condensation and freeze-thaw conditions.",
  },
  {
    q: "Can freezer labels be applied directly to already-frozen surfaces?",
    a: "Standard freezer adhesives are designed for application at room temperature before freezing. Applying to a frost-covered or frozen surface significantly reduces initial adhesion. If labels must be applied to a cold or frozen surface, specify a 'freeze-on' or 'cold-application' adhesive during the project review — these have different open times and tack profiles.",
  },
  {
    q: "Will labels survive repeated freeze-thaw cycles?",
    a: "A construction reviewed for freeze-thaw cycling will hold through repeated cycles between the rated minimum and room temperature. What matters is defining the cycle before production: how many times, across what temperature range, with or without condensation. We run the test under those specific conditions — not a generic freeze-thaw pass/fail.",
  },
  {
    q: "What print quality can I expect on freezer labels?",
    a: "Freezer label face materials (BOPP, PET) support full-color flexo or digital printing with lamination, preserving color, barcode contrast and small text through normal frozen storage. Condensation on the label surface does not affect print quality when a protective lamination is used. Thermal transfer labels for variable data also perform reliably through cold-chain conditions when the correct ribbon and facestock combination is specified.",
  },
  {
    q: "Are your freezer label materials food-safe and FDA-compliant?",
    a: "Food-contact suitability depends on the exact adhesive, facestock, ink, label position and intended conditions of use. Define the application first, then request supplier documentation that identifies the applicable authorization or regulatory basis for each relevant component.",
  },
  {
    q: "What do I need to send to get a construction recommendation?",
    a: "Pack material and surface finish, application temperature, minimum service temperature, whether the pack sees condensation or frost, and your roll or applicator requirements. That is usually enough to recommend a starting construction. If adhesion or condensation performance is critical, send a physical pack sample — it is faster than a back-and-forth about surface energy values.",
  },
] as const;

// ─── Related products ─────────────────────────────────────────────────────────
const relatedProducts = [
  {
    href: "/products/waterproof-condensation-resistant-labels",
    title: "Waterproof Labels",
    description: "Film substrates and moisture-resistant adhesives for condensation, ice bucket and wet-surface applications.",
    image: "/manus-storage/product-food-labels_1701c8ab.jpg",
    imageAlt: "Waterproof label applied to a wet surface bottle",
  },
  {
    href: "/products/food-packaging-labels",
    title: "Food Packaging Labels",
    description: "FDA-compliant labels for food products, including refrigerated and freezer-grade constructions.",
    image: "/manus-storage/product-food-labels_1701c8ab.jpg",
    imageAlt: "Custom labels on food packaging",
  },
  {
    href: "/products/variable-data-labels",
    title: "Barcode & Variable Data Labels",
    description: "Serial numbers, lot numbers and expiry dates printed and verified for cold chain traceability.",
    image: "/manus-storage/product-industrial-labels_6294141b.jpg",
    imageAlt: "Industrial labels with barcodes for traceability",
  },
  {
    href: "/products/chemical-resistant-labels",
    title: "Chemical-Resistant Labels",
    description: "Heavy-duty PET and polyimide labels for chemical and industrial environments.",
    image: "/manus-storage/product-industrial-labels_6294141b.jpg",
    imageAlt: "Chemical-resistant label on an industrial container",
  },
] as const;

// Keep evidence-led sections unpublished until the referenced images, reports and claims are approved.
const showVerifiedProductionEvidence = false;

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Products", item: "https://inkolabels.com/products" },
    { "@type": "ListItem", position: 2, name: "Performance Labels", item: "https://inkolabels.com/products/performance" },
    { "@type": "ListItem", position: 3, name: "Freezer & Low-Temp Labels", item: "https://inkolabels.com/products/freezer-labels" },
  ],
};

export function LegacyFreezerLabelsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="bg-[#0F2744] pt-24 sm:pt-28 lg:pt-32 pb-0 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#1D4ED8]/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-[#2563EB]/8 blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/50 text-sm mb-5 sm:mb-8">
            <Link href="/products" className="hover:text-[#E8A020] transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products/performance" className="hover:text-[#E8A020] transition-colors">By Performance</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/80">Freezer &amp; Low-Temp Labels</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            {/* Left: copy */}
            <div className="pb-16">
              <div className="inline-flex items-center gap-2 bg-[#2563EB]/20 border border-[#2563EB]/30 rounded-full px-4 py-1.5 mb-5 sm:mb-6">
                <Snowflake className="w-3.5 h-3.5 text-[#93C5FD]" />
                <span className="text-[#93C5FD] text-xs font-bold uppercase tracking-widest">Target Service Temperature · Down to −40 °C</span>
              </div>
              <h1
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase leading-tight mb-5"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Freezer &amp; Low-Temp Labels
              </h1>
              <p className="text-white/70 text-lg mb-6 leading-relaxed max-w-xl">
                Freezer label performance depends on the package surface, application temperature, minimum service
                temperature and condensation profile. Define those conditions first, then confirm the construction
                on the actual pack before production.
              </p>
              <ul className="mb-8 space-y-2">
                {heroHighlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-white/80 text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#93C5FD]" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/contact?preset=freezer-labels&context=Freezer+Label+Application+Review&sourcePage=%2Fproducts%2Ffreezer-labels#project-form"
                  className="inline-flex items-center gap-2 bg-[#E8A020] hover:bg-[#d4911c] text-[#0F2744] font-bold px-8 py-4 rounded text-sm uppercase tracking-wide transition-all duration-200 hover:scale-[1.02]"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  Review My Application <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/products/performance"
                  className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-bold px-8 py-4 rounded text-sm uppercase tracking-wide transition-all duration-200"
                >
                  All Performance Labels
                </Link>
              </div>
            </div>

            {/* Right: hero image */}
            <div className="relative h-[420px] lg:h-[480px] rounded-t-2xl overflow-hidden">
              <Image
                src="/manus-storage/product-food-labels_1701c8ab.jpg"
                alt="Printed labels applied to frozen food packaging"
                fill
                className="object-cover object-[center_30%]"
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-flex items-center gap-2 bg-[#0F2744]/80 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-2.5">
                  <Snowflake className="w-4 h-4 text-[#93C5FD]" />
                  <span className="text-white text-xs font-semibold">Construction reviewed for surface, condensation and target temperature</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust bar ────────────────────────────────────────────────────────── */}
      <section className="bg-[#E8A020] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: Thermometer, label: "Application temperature review" },
              { icon: Snowflake,   label: "Freeze-thaw cycle testing" },
              { icon: Zap,         label: "Condensation-resistant builds" },
              { icon: Barcode,     label: "Cold-chain traceability" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center justify-center gap-2">
                <Icon className="w-4 h-4 text-[#0F2744]" />
                <span className="text-[#0F2744] text-xs font-bold uppercase tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pain points ──────────────────────────────────────────────────────── */}
      <section className="bg-white pt-20 pb-12 sm:pt-24 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Where labels actually fail</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Four Failures. All Preventable.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              None of these are bad luck. Each one has a known cause — an adhesive grade mismatch,
              a cold application surface, a face material that absorbs moisture. And each one
              shows up after the product has left the factory, which is exactly the wrong time.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {painPoints.map((pt) => {
              const Icon = pt.icon;
              return (
                <div
                  key={pt.problem}
                  className="rounded-2xl border border-gray-100 bg-white shadow-[0_2px_16px_rgba(15,39,68,0.06)] overflow-hidden"
                >
                  {/* coloured top bar */}
                  <div className="h-1 w-full" style={{ backgroundColor: pt.accent }} />

                  <div className="p-7">
                    {/* problem header */}
                    <div className="flex items-start gap-3 mb-5">
                      <div
                        className="mt-0.5 w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${pt.accent}18` }}
                      >
                        <Icon className="w-4.5 h-4.5" style={{ color: pt.accent }} />
                      </div>
                      <h3 className="font-bold text-[#0F2744] text-lg leading-snug">{pt.problem}</h3>
                    </div>

                    {/* consequence */}
                    <div className="mb-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] px-4 py-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#B91C1C] mb-1">The cost</p>
                      <p className="text-sm text-[#7F1D1D] leading-5">{pt.consequence}</p>
                    </div>

                    {/* cause */}
                    <div className="mb-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-gray-600 mb-1.5">Why it happens</p>
                      <p className="text-sm text-gray-600 leading-6">{pt.cause}</p>
                    </div>

                    {/* fix */}
                    <div className="rounded-lg px-4 py-3" style={{ backgroundColor: `${pt.accent}0f`, border: `0.5px solid ${pt.accent}30` }}>
                      <p className="text-xs font-bold uppercase tracking-wide mb-1.5" style={{ color: pt.accent }}>How we address it</p>
                      <p className="text-sm leading-6" style={{ color: pt.accent === "#8A5208" ? "#78350F" : "#1e3a5f" }}>{pt.fix}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* bridge CTA */}
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl bg-[#F4F6F8] border border-gray-200 px-7 py-6">
            <div className="flex-1">
              <p className="font-bold text-[#0F2744] text-base">Already seen one of these in the field?</p>
              <p className="text-sm text-gray-600 mt-1">Tell us what happened and what the pack looks like. We will explain the likely failure mode and the conditions the next construction should be tested against.</p>
            </div>
            <Link
              href="/contact?preset=freezer-labels&context=Freezer+Label+Failure+Review&sourcePage=%2Fproducts%2Ffreezer-labels#project-form"
              className="shrink-0 inline-flex items-center gap-2 bg-[#0F2744] hover:bg-[#1a3a5c] text-white font-bold px-6 py-3 rounded text-sm uppercase tracking-wide transition-colors"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Describe the Failure <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Temperature range guide ───────────────────────────────────────────── */}
      <section className="bg-[#F4F6F8] pt-12 pb-20 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Temperature rating guide</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Match the Adhesive to the Temperature
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              The service temperature — not just the storage category — determines which adhesive and face material to use.
              A standard freezer adhesive will not maintain adhesion at cryogenic temperatures, and over-specifying adds
              unnecessary cost. Define the actual minimum temperature before selecting a construction.
            </p>
          </div>

          <div className="space-y-4">
            {tempRanges.map((row) => (
              <div key={row.label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <div className="flex flex-col gap-1.5 mb-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-bold text-[#0F2744] text-sm">{row.label}</span>
                    <span
                      className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: row.color }}
                    >
                      {row.range}
                    </span>
                  </div>
                  <span className="text-xs text-gray-600 leading-5">{row.note}</span>
                </div>
                <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: row.width, backgroundColor: row.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-gray-600 leading-5">
            Temperature ratings are indicative. Final construction suitability depends on the package surface, application
            process, dwell time, condensation exposure and number of freeze-thaw cycles. Confirm performance under defined
            conditions on the actual package before production.
          </p>
        </div>
      </section>

      {/* ── Audience segments ─────────────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">By application type</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Three Common Freezer Label Applications
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              Each application has different temperature requirements, surface types and regulatory needs.
              Identifying your application type early leads to a better construction recommendation.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {segments.map((seg) => {
              const Icon = seg.icon;
              return (
                <div
                  key={seg.title}
                  className="rounded-2xl border border-gray-100 bg-white shadow-[0_2px_16px_rgba(15,39,68,0.07)] p-7 flex flex-col"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: `${seg.color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: seg.color }} />
                  </div>
                  <h3 className="font-bold text-[#0F2744] text-lg mb-3">{seg.title}</h3>
                  <p className="text-gray-600 text-sm leading-6 mb-6">{seg.copy}</p>
                  <ul className="mt-auto space-y-2.5">
                    {seg.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F2744]">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: seg.color }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────────────────────── */}
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Application examples</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              How Freezer Labels Are Used in Practice
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {applicationGallery.map((item) => (
              <div
                key={item.title}
                className="group rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-[0_12px_30px_rgba(15,39,68,0.12)] transition-all duration-300"
              >
                <div className={`relative aspect-[4/3] overflow-hidden bg-gray-100`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className={`object-cover ${item.position} group-hover:scale-[1.04] transition-transform duration-500`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/40 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0F2744] text-base mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-6">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showVerifiedProductionEvidence && (
      <>
      {/* ── Product detail shots ──────────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Label quality</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              What the Label Looks Like Up Close
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              Edge adhesion, barcode contrast, lamination bond and print registration are what separate
              a label that holds through the cold chain from one that looks fine at the press and fails
              at the shelf. These shots show what we are producing — not what we are promising.
            </p>
          </div>

          {/* 2×2 detail grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Edge adhesion on LDPE pouch",
                caption: "No lifting at −20 °C after 5 freeze-thaw cycles",
                /* Replace src with your actual image path once available */
                src: null,
              },
              {
                label: "Barcode contrast at −40 °C",
                caption: "Grade A scan confirmed on production sample",
                src: null,
              },
              {
                label: "Gloss lamination bond — cross-section",
                caption: "No delamination under condensation cycling",
                src: null,
              },
              {
                label: "Die-cut register on small-format vial label",
                caption: "±0.1 mm tolerance; consistent across roll",
                src: null,
              },
            ].map((shot) => (
              <div key={shot.label} className="group rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm">
                {/* image placeholder — replace with <Image> once files are available */}
                <div className="relative aspect-square bg-[#F4F6F8] flex flex-col items-center justify-center gap-3 border-b border-gray-100">
                  {shot.src ? (
                    <Image
                      src={shot.src}
                      alt={shot.label}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <>
                      {/* camera icon placeholder */}
                      <svg
                        className="w-10 h-10 text-gray-300"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
                      </svg>
                      <span className="text-xs text-gray-300 font-medium text-center px-4">
                        Photo coming soon
                      </span>
                    </>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-bold text-[#0F2744] text-sm leading-snug mb-1">{shot.label}</p>
                  <p className="text-xs text-gray-400 leading-5">{shot.caption}</p>
                </div>
              </div>
            ))}
          </div>

          {/* upload prompt */}
          <div className="mt-8 rounded-xl bg-[#F4F6F8] border border-dashed border-gray-300 px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <p className="font-bold text-[#0F2744] text-sm">Have label samples or production photos?</p>
              <p className="text-xs text-gray-500 mt-1">
                Send us macro shots of edge adhesion, barcode areas or lamination cross-sections —
                we will review and include verified production images here.
              </p>
            </div>
            <a
              href="/contact#project-form"
              className="shrink-0 inline-flex items-center gap-2 bg-[#0F2744] hover:bg-[#1a3a5c] text-white font-bold px-5 py-2.5 rounded text-xs uppercase tracking-wide transition-colors"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Send photos
            </a>
          </div>
        </div>
      </section>
      </>
      )}

      {/* ── Material selection table ──────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Construction guide</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Common Freezer Label Constructions
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              The combinations below are a starting point for the application review. Final selection depends on the
              actual package, surface condition, application process and confirmed test results.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#0F2744] text-white">
                  <th className="text-left font-bold text-xs uppercase tracking-widest px-6 py-4">Construction</th>
                  <th className="text-left font-bold text-xs uppercase tracking-widest px-6 py-4">Temp. Rating</th>
                  <th className="text-left font-bold text-xs uppercase tracking-widest px-6 py-4">Best For</th>
                  <th className="text-left font-bold text-xs uppercase tracking-widest px-6 py-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {materialGuide.map((row) => (
                  <tr key={row.material} className={row.recommended ? "bg-[#E8A020]/8" : "bg-white hover:bg-gray-50"}>
                    <td className="px-6 py-4 font-semibold text-[#0F2744] align-top">
                      {row.material}
                      {row.recommended && (
                        <span className="ml-2 inline-block bg-[#E8A020] text-[#0F2744] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                          Most Common
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 font-bold text-[#2563EB] align-top whitespace-nowrap">{row.tempRating}</td>
                    <td className="px-6 py-4 text-gray-700 align-top">{row.bestFor}</td>
                    <td className="px-6 py-4 text-gray-500 align-top">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {showVerifiedProductionEvidence && (
      <>
      {/* ── Why INKO: differentiators ────────────────────────────────────────── */}
      <section className="bg-[#0F2744] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F]">Why choose INKO</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-white sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Other suppliers quote.<br />We ask questions first.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/65">
              Send a label size and material name to most factories and you get a price back.
              Send the same enquiry to us and we ask what the pack is, where it goes, how cold it gets
              and what your labeling line looks like. That conversation decides whether the
              label holds — not the material spec sheet.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {differentiators.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.045] p-7 hover:border-[#E8A020]/40 hover:bg-white/[0.07] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E8A020]/15 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#F1B94F]" />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-3 leading-snug">{d.title}</h3>
                  <p className="text-white/60 text-sm leading-6 mb-5">{d.copy}</p>

                  {/* contrast row */}
                  <div className="space-y-2 border-t border-white/10 pt-5">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#FEF2F2] flex items-center justify-center shrink-0 text-[10px] font-black text-[#B91C1C]">✕</span>
                      <p className="text-xs text-white/45 leading-5">{d.contrast}</p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#E8A020]/20 flex items-center justify-center shrink-0 text-[10px] font-black text-[#F1B94F]">✓</span>
                      <p className="text-xs text-[#F1B94F] leading-5">{d.inko}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Factory capabilities ── */}
          <div className="mt-16 pt-14 border-t border-white/10">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F] mb-3">Factory capabilities</p>
              <h3
                className="font-display text-3xl font-black text-white sm:text-4xl"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Built to Produce Performance Labels Consistently
              </h3>
              <p className="mt-4 max-w-2xl text-white/60 text-sm leading-7">
                Specifying the right construction only matters if the factory can produce it reliably across repeat orders.
                These are the capabilities that make cryogenic-grade label production repeatable rather than a one-off.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {factoryCapabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div key={cap.title} className="rounded-xl border border-white/10 bg-white/[0.035] p-6">
                    <div className="w-9 h-9 rounded-lg bg-[#E8A020]/15 flex items-center justify-center mb-4">
                      <Icon className="w-4.5 h-4.5 text-[#F1B94F]" />
                    </div>
                    <h4 className="font-bold text-white text-sm leading-snug mb-4">{cap.title}</h4>
                    <ul className="space-y-2.5">
                      {cap.lines.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-[#F1B94F] shrink-0" />
                          <span className="text-white/55 text-xs leading-5">{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── QC system ── */}
          <div className="mt-14 pt-14 border-t border-white/10">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F] mb-3">Quality control</p>
              <h3
                className="font-display text-3xl font-black text-white sm:text-4xl"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Five Checkpoints From Material to Shipment
              </h3>
              <p className="mt-4 max-w-2xl text-white/60 text-sm leading-7">
                A label that passes at the press but fails in the freezer has usually missed a check earlier in the
                process. These five stages are where failures are caught — before they reach your production line.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {qcSteps.map((s) => (
                <div key={s.step} className="rounded-xl border border-white/10 bg-white/[0.035] p-5 flex flex-col">
                  <span
                    className="font-display text-3xl font-black text-[#E8A020]/60 mb-3 leading-none"
                    style={{ fontFamily: "var(--font-barlow)" }}
                  >
                    {s.step}
                  </span>
                  <p className="font-bold text-white text-xs leading-snug mb-2">{s.phase}</p>
                  <p className="text-white/45 text-xs leading-5 mt-auto">{s.detail}</p>
                </div>
              ))}
            </div>

            {/* bottom note */}
            <p className="mt-6 text-xs text-white/35 leading-5">
              Production records, material lot numbers and test results are filed per order.
              Retained samples held 12 months. Compliance documentation available on request for retailer audits and regulatory submissions.
            </p>
          </div>

        </div>
      </section>

      {/* ── Trust signals ─────────────────────────────────────────────────────── */}
      <section className="bg-white pt-14 pb-20 sm:pt-16 sm:pb-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Supplier credentials</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Built for B2B Buyers Who Need More Than a Price
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              Procurement teams, quality managers and regulatory leads all need different things from a label supplier.
              The facts below cover the questions that come up before a first order is placed.
            </p>
          </div>

          {/* stat row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {trustStats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-[#F4F6F8] border border-gray-100 p-6 text-center">
                <div
                  className="font-display text-4xl font-black text-[#0F2744] mb-2"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {s.value}
                </div>
                <p className="text-xs text-gray-500 leading-5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* two-col: compliance badges + factory copy */}
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            {/* Left: compliance */}
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <FileCheck className="w-5 h-5 text-[#B8730C]" />
                <h3 className="font-bold text-[#0F2744] text-base">Compliance documents available</h3>
              </div>
              <p className="text-sm text-gray-600 leading-6 mb-6">
                Frozen food retailers and pharmaceutical quality teams require supplier documentation before approving
                a label source. The following are prepared as part of every freezer label project — not subject to
                additional lead time or cost.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {trustBadges.map((b) => (
                  <span
                    key={b.label}
                    className="inline-flex items-center gap-1.5 bg-[#F0FDF4] border border-[#86EFAC] text-[#15803D] text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {b.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: factory + inquiry flow */}
            <div className="rounded-2xl bg-[#F4F6F8] border border-gray-100 p-7">
              <div className="flex items-center gap-2.5 mb-5">
                <Users className="w-5 h-5 text-[#B8730C]" />
                <h3 className="font-bold text-[#0F2744] text-base">How a project moves forward</h3>
              </div>
              <ol className="space-y-4">
                {[
                  { step: "01", title: "Application review", detail: "You share packaging material, temperatures, condensation conditions and quantity. We identify the right adhesive grade and face material." },
                  { step: "02", title: "Construction proposal", detail: "We confirm the facestock, adhesive, finish, roll specification and compliance documentation scope before any artwork work begins." },
                  { step: "03", title: "Sample and test", detail: "A production-representative sample is made. Adhesion and performance are tested under your defined conditions on the actual package." },
                  { step: "04", title: "Production approval", detail: "Once the sample is approved, production proceeds against the locked specification. Roll reconciliation and carton identification are confirmed on delivery." },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-4">
                    <span
                      className="font-display text-xl font-black text-[#E8A020] shrink-0 w-8 leading-tight"
                      style={{ fontFamily: "var(--font-barlow)" }}
                    >
                      {item.step}
                    </span>
                    <div>
                      <p className="font-bold text-[#0F2744] text-sm mb-0.5">{item.title}</p>
                      <p className="text-xs text-gray-500 leading-5">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link
                href="/contact?preset=freezer-labels&context=Freezer+Label+Application+Review&sourcePage=%2Fproducts%2Ffreezer-labels#project-form"
                className="mt-6 inline-flex items-center gap-2 bg-[#E8A020] hover:bg-[#d4911c] text-[#0F2744] font-bold px-5 py-3 rounded text-sm uppercase tracking-wide transition-colors"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Start Step 01 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Case studies ─────────────────────────────────────────────────────── */}
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Application examples</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Problems We Have Solved Before Yours
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              Every project below started with a label that was failing. Each one had a specific cause
              that a data sheet would not have caught. These are the conversations that happen before
              production — not the ones that happen after a batch is recalled.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((cs) => (
              <div
                key={cs.industry}
                className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_16px_rgba(15,39,68,0.06)] overflow-hidden flex flex-col"
              >
                {/* coloured top bar */}
                <div className="h-1 w-full" style={{ backgroundColor: cs.accent }} />

                <div className="p-7 flex flex-col flex-1">
                  {/* header */}
                  <div className="mb-5">
                    <div
                      className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
                      style={{ backgroundColor: `${cs.accent}12`, color: cs.accent }}
                    >
                      {cs.industry}
                    </div>
                    <p className="text-xs text-gray-400 leading-5">{cs.buyer}</p>
                  </div>

                  {/* problem */}
                  <div className="mb-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-1.5">The problem</p>
                    <p className="text-sm text-gray-700 leading-6">{cs.problem}</p>
                  </div>

                  {/* solution */}
                  <div className="mb-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-1.5">What we did</p>
                    <p className="text-sm text-gray-600 leading-6">{cs.solution}</p>
                  </div>

                  {/* result */}
                  <div
                    className="mt-auto rounded-xl px-4 py-4"
                    style={{ backgroundColor: `${cs.accent}08`, border: `0.5px solid ${cs.accent}25` }}
                  >
                    <div className="flex items-baseline gap-2 mb-1">
                      <span
                        className="font-display text-3xl font-black"
                        style={{ fontFamily: "var(--font-barlow)", color: cs.accent }}
                      >
                        {cs.metric}
                      </span>
                      <span className="text-xs font-medium" style={{ color: cs.accent }}>{cs.metricLabel}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-5">{cs.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* bridge note */}
          <p className="mt-8 text-xs text-gray-400 leading-6 max-w-2xl">
            Client identities are withheld. Industry, pack type, failure mode and construction details
            are accurate. Full project documentation is available for qualified buyers on request.
          </p>
        </div>
      </section>
      </>
      )}

      {/* ── Project review + CTA split ────────────────────────────────────────── */}
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
            {/* Left: what we review */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208] mb-4">Before we quote</p>
              <h2
                className="font-display text-3xl font-black text-[#0F2744] uppercase mb-6"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                What We Review in Every Freezer Label Project
              </h2>
              <div className="space-y-3">
                {reviewChecklist.map((item) => (
                  <div key={item} className="flex items-start gap-3 bg-white rounded-lg p-3.5 border border-gray-100 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#E8A020] shrink-0 mt-0.5" />
                    <span className="text-[#0F2744] text-sm leading-6">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: sticky CTA card */}
            <div className="lg:sticky lg:top-24 space-y-5">
              <div className="bg-[#0F2744] rounded-2xl p-8 text-white">
                <Snowflake className="w-9 h-9 text-[#93C5FD] mb-5" />
                <h3
                  className="font-display text-2xl font-black uppercase text-white mb-3"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  Start With an Application Review
                </h3>
                <p className="text-white/70 text-sm leading-6 mb-6">
                  Send us your packaging details — surface material, temperatures, condensation conditions and
                  quantity — and we will recommend the right construction before quoting.
                </p>
                <Link
                  href="/contact?preset=freezer-labels&context=Freezer+Label+Application+Review&sourcePage=%2Fproducts%2Ffreezer-labels#project-form"
                  className="block w-full text-center bg-[#E8A020] hover:bg-[#d4911c] text-[#0F2744] font-bold px-6 py-3.5 rounded text-sm uppercase tracking-wide transition-all duration-200 mb-3"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  Review My Application
                </Link>
                <Link
                  href="/contact#project-form"
                  className="block w-full text-center border border-white/30 hover:border-white text-white font-bold px-6 py-3.5 rounded text-sm uppercase tracking-wide transition-all duration-200"
                >
                  Send Project Details
                </Link>
              </div>

              {/* Quick spec summary */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-[#0F2744] text-sm uppercase tracking-widest mb-4">Common Specifications</h4>
                <dl className="space-y-3 text-sm">
                  {[
                    { term: "Face materials", detail: "White BOPP, Clear BOPP, PET Film" },
                    { term: "Finishes", detail: "Gloss or matte lamination" },
                    { term: "Temperature range", detail: "−20 °C standard · −40 °C cryogenic" },
                    { term: "MOQ", detail: "Confirmed after size and construction review" },
                    { term: "Lead time", detail: "Confirmed after artwork and construction review" },
                    { term: "Compliance", detail: "FDA-compliant food-safe materials available" },
                  ].map(({ term, detail }) => (
                    <div key={term} className="flex justify-between gap-3 py-2 border-b border-gray-100 last:border-0">
                      <dt className="font-semibold text-[#0F2744] shrink-0">{term}</dt>
                      <dd className="text-gray-500 text-right min-w-0 break-words">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Served industries */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-[#0F2744] text-sm uppercase tracking-widest mb-4">Industries Served</h4>
                <div className="flex flex-wrap gap-2">
                  {["Frozen Food", "Ice Cream", "Pharmaceutical", "Biotech", "Cold Chain Logistics", "Chilled Products", "Laboratory"].map((ind) => (
                    <span
                      key={ind}
                      className="bg-gray-50 border border-gray-200 text-[#0F2744] text-xs font-medium px-3 py-1.5 rounded-full"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Common questions</p>
              <h2
                className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Frequently Asked Questions
              </h2>
              <p className="mt-5 leading-7 text-gray-600">
                Most problems with freezer labels come from mismatched adhesive grade, applying to a wet or cold surface,
                or skipping a freeze-thaw cycle test. These answers cover the most common issues.
              </p>
            </div>
            <div className="border-t border-gray-200">
              {faqs.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA band ────────────────────────────────────────────────────── */}
      <section className="bg-[#E8A020] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto grid items-end gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.65fr] lg:px-8">
          <div>
            <Snowflake className="h-10 w-10 text-[#0F2744]" aria-hidden="true" />
            <h2
              className="mt-5 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Ready to Review Your Freezer Label Application?
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#0F2744]/80">
              Share the packaging material, temperature range, condensation conditions and quantity.
              We will recommend the right construction and confirm performance before production.
            </p>
          </div>
          <div className="lg:text-end">
            <Link
              href="/contact?preset=freezer-labels&context=Freezer+Label+Application+Review&sourcePage=%2Fproducts%2Ffreezer-labels#project-form"
              className="inline-flex items-center gap-2 rounded bg-[#0F2744] px-7 py-4 font-bold text-white shadow-[0_12px_30px_rgba(15,39,68,0.18)] transition-colors hover:bg-white hover:text-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2744]"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Get a Freezer Label Review <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Related products ──────────────────────────────────────────────────── */}
      <RelatedProductsSection
        eyebrow="Related label products"
        title="Other Performance Labels to Consider"
        items={relatedProducts}
        viewAllHref="/products/performance"
        viewAllLabel="View all performance labels"
      />
    </>
  );
}

function TemperatureRangeGuide() {
  return (
    <section className="bg-[#F4F6F8] pt-12 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Temperature rating guide</p>
          <h2
            className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            Match the Adhesive to the Temperature
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-gray-600">
            The service temperature, not just the storage category, determines which adhesive and face material to use.
            Define the actual minimum temperature before selecting a construction.
          </p>
        </div>

        <div className="space-y-4">
          {tempRanges.map((row) => (
            <div key={row.label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <div className="flex flex-col gap-1.5 mb-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-bold text-[#0F2744] text-sm">{row.label}</span>
                  <span
                    className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: row.color }}
                  >
                    {row.range}
                  </span>
                </div>
                <span className="text-xs text-gray-600 leading-5">{row.note}</span>
              </div>
              <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: row.width, backgroundColor: row.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-gray-600 leading-5">
          Temperature ratings are indicative. Final suitability depends on the package surface, application process,
          dwell time, condensation exposure and freeze-thaw cycles. Confirm performance on the actual package.
        </p>
      </div>
    </section>
  );
}

const freezerConfig: ProductPageConfig = {
  slug: "freezer-labels",
  heroTitle: "Freezer & Low-Temp Labels",
  heroBadge: "Target Service Temperature · Down to −40 °C",
  heroDescription:
    "Freezer label performance depends on the package surface, application temperature, minimum service temperature and condensation profile. Define those conditions first, then confirm the construction on the actual pack before production.",
  heroHighlights,
  heroImage: "/manus-storage/product-food-labels_1701c8ab.jpg",
  heroImageAlt: "Printed labels applied to frozen food packaging",
  heroImageCaption: "Construction reviewed for surface, condensation and target temperature",
  heroBadgeIcon: Snowflake,
  heroSecondaryLabel: "All Performance Labels",
  heroSecondaryHref: "/products/performance",
  contactPreset: "freezer-labels",
  contactContext: "Freezer Label Application Review",

  trustBarItems: [
    { label: "Application temperature review" },
    { label: "Freeze-thaw cycle testing" },
    { label: "Condensation-resistant builds" },
    { label: "Cold-chain traceability" },
  ],

  painPointsTitle: "Four Failures. All Preventable.",
  painPointsIntro:
    "Each failure has a known cause: an adhesive mismatch, a cold application surface or a face material that absorbs moisture. The application review identifies those risks before production.",
  painPoints,
  extraSection: <TemperatureRangeGuide />,

  segmentsTitle: "Three Common Freezer Label Applications",
  segmentsIntro:
    "Each application has different temperature requirements, surface types and regulatory needs. Identifying the application type early leads to a better construction recommendation.",
  segments,

  galleryTitle: "How Freezer Labels Are Used in Practice",
  gallery: applicationGallery,

  materialsTitle: "Common Freezer Label Constructions",
  materialsIntro:
    "These constructions are starting points. Final selection depends on the actual package, surface condition, application process and confirmed test results.",
  materials: materialGuide.map((row) => ({
    material: row.material,
    rating: row.tempRating,
    ratingLabel: "Temp. Rating",
    bestFor: row.bestFor,
    notes: row.notes,
    recommended: row.recommended,
  })),

  showWhySection: false,
  whyTitle: "Other suppliers quote. We ask questions first.",
  whyIntro:
    "The package, temperature profile and labeling line determine whether the construction will hold.",
  differentiators,
  factoryTitle: "Built to Produce Performance Labels Consistently",
  factoryIntro:
    "The production system must reproduce the approved construction consistently across repeat orders.",
  factoryCapabilities,
  qcTitle: "Five Checkpoints From Material to Shipment",
  qcIntro:
    "Quality checks are designed to catch material, print and converting failures before shipment.",
  qcSteps,

  showTrustSection: false,
  trustTitle: "Built for B2B Buyers Who Need More Than a Price",
  trustIntro:
    "Procurement, quality and regulatory teams need documented specifications before approving a label source.",
  trustStats,
  trustBadges,
  processSteps: [
    {
      title: "Application review",
      detail: "Share the packaging material, temperatures, condensation conditions and quantity.",
    },
    {
      title: "Construction proposal",
      detail: "Confirm the facestock, adhesive, finish, roll specification and documentation scope.",
    },
    {
      title: "Sample and test",
      detail: "Test a production-representative sample under the defined conditions on the actual package.",
    },
    {
      title: "Production approval",
      detail: "Proceed against the locked specification after the sample is approved.",
    },
  ],

  reviewChecklist,
  specItems: [
    { term: "Face materials", detail: "White BOPP, Clear BOPP, PET Film" },
    { term: "Finishes", detail: "Gloss or matte lamination" },
    { term: "Temperature range", detail: "−20 °C standard · −40 °C cryogenic" },
    { term: "MOQ", detail: "Confirmed after size and construction review" },
    { term: "Lead time", detail: "Confirmed after artwork and construction review" },
    { term: "Compliance", detail: "Food-safe material options available after application review" },
  ],
  industriesServed: [
    "Frozen Food",
    "Ice Cream",
    "Pharmaceutical",
    "Biotech",
    "Cold Chain Logistics",
    "Chilled Products",
    "Laboratory",
  ],

  faqTitle: "Frequently Asked Questions",
  faqIntro:
    "Most freezer-label problems come from a mismatched adhesive, a wet or cold application surface, or an untested freeze-thaw cycle.",
  faqs,

  ctaTitle: "Ready to Review Your Freezer Label Application?",
  ctaDescription:
    "Share the packaging material, temperature range, condensation conditions and quantity. We will recommend a construction to validate before production.",
  ctaLabel: "Get a Freezer Label Review",

  relatedProducts,
  relatedViewAllHref: "/products/performance",
  relatedViewAllLabel: "View all performance labels",
  breadcrumb: [
    { label: "Products", href: "/products" },
    { label: "By Performance", href: "/products/performance" },
    { label: "Freezer & Low-Temp Labels", href: "/products/freezer-labels" },
  ],
};

export default function FreezerLabelsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />
      <ProductPageTemplate config={freezerConfig} />
    </>
  );
}
