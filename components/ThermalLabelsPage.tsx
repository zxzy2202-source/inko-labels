import { Barcode, Printer, ScanLine } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const thermalFaqs = [
  {
    q: "What is the difference between direct thermal and thermal transfer labels?",
    a: "Direct thermal media forms an image through a heat-sensitive face material and does not use a ribbon. Thermal transfer media uses a matched ribbon to transfer the image. Selection depends on the required service life, exposure, substrate and printer setup.",
  },
  {
    q: "Can static logos and text be pre-printed before variable information is added?",
    a: "Yes. Static artwork can be pre-printed while an agreed area remains available for on-demand variable printing. The final layout should be tested for print registration, contrast, sensing and scanner performance.",
  },
  {
    q: "Which roll specifications are needed for a thermal-label quotation?",
    a: "Provide the label size, core diameter, maximum roll outside diameter, unwind direction, gap or mark sensing method, liner requirements and printer or applicator model. A physical sample or existing roll specification is useful when available.",
  },
  {
    q: "How is printer compatibility confirmed?",
    a: "Compatibility is reviewed against the actual printer model, print method, sensing mode, print-head resolution, ribbon where applicable and operating conditions. A representative test roll should be approved before production.",
  },
  {
    q: "When should top-coated direct thermal media be considered?",
    a: "A top-coated construction may be considered when the defined application has greater moisture, handling or abrasion exposure. Suitability and readable life still need to be tested under the intended conditions.",
  },
] as const;

function ThermalSelectionGuide() {
  const paths = [
    {
      title: "Direct Thermal",
      icon: Printer,
      copy: "No ribbon is used. Start here when the required readable life and exposure conditions fit a heat-sensitive face material.",
      checks: ["Required readable life", "Heat and light exposure", "Moisture and abrasion", "Printer heat settings"],
    },
    {
      title: "Thermal Transfer Paper",
      icon: Barcode,
      copy: "A ribbon creates the image on paper. Review ribbon chemistry, face coating and the required print durability together.",
      checks: ["Ribbon type", "Print contrast", "Surface coating", "Handling and storage"],
    },
    {
      title: "Thermal Transfer Film",
      icon: ScanLine,
      copy: "Film can support more demanding handling or environmental conditions when matched to the adhesive, ribbon and package.",
      checks: ["Package surface", "Ribbon-to-film match", "Exposure conditions", "Scanner validation"],
    },
  ] as const;

  const workflow = [
    ["01", "Identify the printer", "Confirm the model, print method, resolution, sensing mode and maximum roll dimensions."],
    ["02", "Define the variable field", "Confirm barcode type, QR code, text, lot, date or other information printed on demand."],
    ["03", "Review service conditions", "Document readable life, handling, moisture, heat, light, abrasion and package surface."],
    ["04", "Lock the roll specification", "Confirm label size, core, outside diameter, unwind, gap or mark, liner and labels per roll."],
    ["05", "Test the complete system", "Run representative media, ribbon and data through the actual printer and scanner before approval."],
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Print-method selection</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Select the Media as Part of the Printing System
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              The face material alone does not establish compatibility. Printer settings, ribbon, sensing, barcode geometry and the final environment must be reviewed together.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {paths.map(({ title, icon: Icon, copy, checks }) => (
              <article key={title} className="border-t-2 border-[#E8A020] bg-white p-6 shadow-sm">
                <Icon className="h-6 w-6 text-[#B8730C]" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold text-[#0F2744]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{copy}</p>
                <ul className="mt-5 space-y-2 border-t border-gray-200 pt-5">
                  {checks.map((item) => <li key={item} className="text-sm text-gray-600">{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="thermal-workflow" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Approval workflow</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Five Inputs Before a Production Roll
            </h2>
          </div>
          <ol className="mt-10 grid gap-x-12 gap-y-8 border-t border-white/20 pt-8 md:grid-cols-2">
            {workflow.map(([number, title, detail]) => (
              <li key={number} className="grid gap-4 border-b border-white/15 pb-8 sm:grid-cols-[56px_1fr]">
                <span className="font-display text-2xl font-black text-[#E8A020]">{number}</span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

const config: ProductPageConfig = {
  slug: "thermal-labels",
  heroTitle: "Direct Thermal & Thermal Transfer Labels",
  heroBadge: "Printer, Media & Roll Specification Review",
  heroDescription:
    "Blank or pre-printed thermal labels for barcodes, shipping, logistics and product identification. Confirm the printer, print method, ribbon, sensing mode, roll dimensions and service conditions before approving the construction.",
  heroHighlights: [
    "Direct thermal paper, thermal transfer paper and film options",
    "Custom label size, core, unwind and sensing specifications",
    "Static pre-print with a defined area for variable information",
  ],
  heroImage: "/manus-storage/factory-production-line_3b0322fe.jpg",
  heroImageAlt: "Roll-fed label production and finishing equipment",
  heroImageCaption: "Roll construction reviewed against the intended printer and labeling operation",
  heroBadgeIcon: Printer,
  heroSecondaryLabel: "Review the Selection Steps",
  heroSecondaryHref: "#thermal-workflow",
  contactPreset: "thermal-labels",
  contactContext: "Direct Thermal and Thermal Transfer Label Review",

  trustBarItems: [
    { label: "Printer model review" },
    { label: "Media and ribbon match" },
    { label: "Sensing and scan test" },
    { label: "Core and unwind control" },
  ],

  painPointsTitle: "Four Common Thermal-Label Failures",
  painPointsIntro:
    "Most failures come from treating the label as a standalone item instead of part of a printer, ribbon, scanner and packaging system.",
  painPoints: [
    {
      problem: "The printer skips labels or stops on errors",
      consequence: "Operators lose time recalibrating the printer and may produce incomplete label sequences.",
      cause: "Gap, black-mark, notch, liner opacity or sensor position does not match the printer setup.",
      fix: "Confirm the sensing method and submit a representative roll for calibration and run testing.",
      accent: "#E8A020",
    },
    {
      problem: "Barcode contrast or edge definition is inconsistent",
      consequence: "Labels may print visibly but fail on the intended scanner or operating line.",
      cause: "Media coating, ribbon, heat, speed, print-head resolution or barcode geometry is mismatched.",
      fix: "Test the complete printer-media-ribbon combination and document the scanner acceptance conditions.",
      accent: "#2563EB",
    },
    {
      problem: "The image fades or marks during service",
      consequence: "Critical shipping or product-identification information becomes difficult to read.",
      cause: "The selected print method was not reviewed against heat, light, moisture, friction or required readable life.",
      fix: "Define the exposure and readable-life requirement before choosing direct thermal or thermal transfer media.",
      accent: "#7C3AED",
    },
    {
      problem: "The roll does not fit or feed correctly",
      consequence: "Production cannot load the roll or maintain consistent web handling.",
      cause: "Core, outside diameter, unwind, liner, gap or labels-per-roll differs from the equipment requirement.",
      fix: "Lock a machine-ready roll specification using the printer or applicator model and an approved test roll.",
      accent: "#059669",
    },
  ],
  extraSection: <ThermalSelectionGuide />,

  segmentsTitle: "Thermal Labels by Operating Need",
  segmentsIntro:
    "The right path depends on how the label is printed, how long it must remain readable and what happens after application.",
  segments: [
    {
      title: "Shipping & Logistics",
      copy: "On-demand routing, parcel and warehouse labels where print speed, sensing and scanning are central.",
      checklist: ["Confirm label and code dimensions", "Define scanner and handling conditions", "Lock roll range and carton identity"],
      color: "#B8730C",
    },
    {
      title: "Retail & Product Identification",
      copy: "Price, stock, batch and product data printed onto blank or pre-printed media.",
      checklist: ["Separate static and variable artwork", "Confirm readable life", "Review package surface and adhesive"],
      color: "#2563EB",
    },
    {
      title: "Manufacturing & Healthcare",
      copy: "Operational identification where the media, scanner and service conditions need controlled validation.",
      checklist: ["Define environmental exposure", "Confirm print and scan method", "Approve a representative test roll"],
      color: "#7C3AED",
    },
  ],

  galleryTitle: "Thermal Labels in Production",
  gallery: [
    {
      title: "Roll-Fed Production",
      copy: "Core, unwind, liner and outside diameter are part of the finished label specification.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll-fed label production and finishing line",
      position: "object-center",
    },
    {
      title: "Barcode Identification",
      copy: "Static print, variable information and scan performance must remain aligned.",
      src: "/manus-storage/product-industrial-labels_6294141b.jpg",
      alt: "Industrial packages carrying barcode identification labels",
      position: "object-center",
    },
  ],

  materialsTitle: "Thermal Media Starting Points",
  materialsIntro:
    "These are selection paths, not universal compatibility claims. Final approval depends on the intended printer, ribbon, package and service conditions.",
  materials: [
    {
      material: "Direct Thermal Paper",
      rating: "No ribbon",
      ratingLabel: "Print Method",
      bestFor: "Defined shorter-life on-demand labeling where conditions suit heat-sensitive media",
      notes: "Review readable life plus heat, light, moisture, abrasion and top-coat requirements.",
      recommended: true,
    },
    {
      material: "Thermal Transfer Paper",
      rating: "Ribbon required",
      ratingLabel: "Print Method",
      bestFor: "Paper labels needing a ribbon-printed variable image",
      notes: "Match paper coating and ribbon, then verify print contrast and handling durability.",
    },
    {
      material: "Thermal Transfer Film",
      rating: "Ribbon required",
      ratingLabel: "Print Method",
      bestFor: "Applications where film construction is indicated by the package or exposure",
      notes: "Match film, adhesive and ribbon; validate print, scan, application and service performance together.",
    },
  ],

  showWhySection: false,
  whyTitle: "Thermal Label Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Thermal Label Compatibility Evidence",
  trustIntro: "Compatibility and credential claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Printer or applicator manufacturer, model and print-head resolution",
    "Direct thermal or thermal transfer method and ribbon details where applicable",
    "Label width, length, corner radius and intended print area",
    "Gap, black mark, notch or other sensing method",
    "Core diameter, maximum roll outside diameter and unwind direction",
    "Package surface, application temperature and adhesive requirement",
    "Readable life plus heat, light, moisture and abrasion exposure",
    "Barcode or QR type, scanner model and agreed test conditions",
  ],
  specItems: [
    { term: "Media paths", detail: "Direct thermal paper, thermal transfer paper and thermal transfer film" },
    { term: "Surface options", detail: "Uncoated or top-coated where the application indicates" },
    { term: "Core sizes", detail: "25 mm, 40 mm or 76 mm starting points; confirm against equipment" },
    { term: "Roll direction", detail: "Inside or outside wind, confirmed against printer orientation" },
    { term: "Variable print", detail: "Barcode, QR code, lot, date and text fields" },
    { term: "Approval", detail: "Representative printer, media, ribbon and scanner test" },
  ],
  industriesServed: ["Logistics", "Retail", "Warehousing", "Manufacturing", "Healthcare"],

  faqTitle: "Thermal Label FAQ",
  faqIntro:
    "Answers are framed around application review because printer compatibility and readable life depend on the complete system.",
  faqs: thermalFaqs,

  ctaTitle: "Review the Printer and Roll Specification First",
  ctaDescription:
    "Share the printer model, print method, label size, core, sensing method, exposure conditions and scan requirement for a construction review.",
  ctaLabel: "Request a Thermal Label Review",

  relatedProducts: [
    {
      href: "/products/variable-data-labels",
      title: "Variable Data Labels",
      description: "Define source data, scan verification, replacement control and roll-range reconciliation.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Industrial variable data and barcode labels",
    },
    {
      href: "/capabilities/machine-ready-roll-labels",
      title: "Machine-Ready Roll Labels",
      description: "Confirm core, unwind, gap, liner and roll diameter for the intended equipment.",
      image: "/manus-storage/factory-production-line_3b0322fe.jpg",
      imageAlt: "Machine-ready label rolls on a production line",
    },
    {
      href: "/products/pet-durable-film-labels",
      title: "PET & Durable Film Labels",
      description: "Review durable film constructions for defined handling and exposure requirements.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Durable film labels on industrial containers",
    },
  ],
  relatedViewAllHref: "/products",
  relatedViewAllLabel: "View all product paths",
  breadcrumb: [],
};

export default function ThermalLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
