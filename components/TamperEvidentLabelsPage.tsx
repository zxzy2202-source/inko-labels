import { AlertTriangle, Fingerprint, ScanLine, ShieldCheck } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Products", item: "https://inkolabels.com/products" },
    { "@type": "ListItem", position: 2, name: "Tamper-Evident Labels", item: "https://inkolabels.com/products/tamper-evident-labels" },
  ],
};

const tamperFaqs = [
  {
    q: "What is the difference between tamper-evident and anti-counterfeit protection?",
    a: "Tamper-evident construction is designed to show visible evidence that a label, seal or closure has been disturbed. Anti-counterfeit or authentication systems address whether an item is genuine. A project may combine the two, but tamper evidence alone does not authenticate a product.",
  },
  {
    q: "How do VOID transfer labels work?",
    a: "When removal is attempted, a designed message or pattern transfers to the labeled surface, remains in the label, or separates between both depending on the construction. The visible result depends on the selected transfer type, surface and application conditions.",
  },
  {
    q: "What is the difference between VOID film and destructible material?",
    a: "VOID film creates a designed transfer or separation pattern. Destructible material is intended to fracture during removal. Neither mechanism should be assumed suitable until it has been tested on the actual surface after the agreed dwell time and environmental exposure.",
  },
  {
    q: "Do tamper-evident labels work on every surface?",
    a: "No universal construction works on every surface. Surface energy, texture, curvature, coating, contamination, temperature and dwell time all affect the result. Test production-representative samples on the actual substrate.",
  },
  {
    q: "Can tamper-evident labels be used on pharmaceutical or regulated products?",
    a: "They can be evaluated as one component of a packaging system. Regulatory suitability depends on the market, product, closure design, placement, materials and documented validation. The responsible brand or regulatory team should approve the final system.",
  },
  {
    q: "Can holographic or serialized elements be added?",
    a: "Decorative or controlled holographic elements, serial numbers, barcodes and QR codes can be reviewed as additional layers. Their security value depends on design control, data control, inspection method and supply-chain governance; they do not replace tamper testing.",
  },
] as const;

function TamperMechanismGuide() {
  const mechanisms = [
    {
      title: "Total-Transfer VOID",
      icon: ShieldCheck,
      copy: "A designed message or pattern transfers to the application surface when removal is attempted.",
      verify: "Confirm transfer visibility, residue location, contrast and surface cleanability expectations.",
    },
    {
      title: "Partial-Transfer VOID",
      icon: AlertTriangle,
      copy: "The construction separates so evidence remains associated with both the label and the application surface.",
      verify: "Confirm how the split appears after the intended dwell time and at the expected removal angle.",
    },
    {
      title: "Non-Transfer Evidence",
      icon: Fingerprint,
      copy: "The visual message or damage remains primarily in the lifted label rather than transferring to the surface.",
      verify: "Confirm that the lifted label produces clear evidence without requiring a residue pattern on the pack.",
    },
    {
      title: "Destructible Construction",
      icon: ScanLine,
      copy: "A brittle or frangible face material is intended to fracture instead of lifting as one intact label.",
      verify: "Confirm fracture behavior, fragment size, die-cut geometry and removal conditions on the real surface.",
    },
  ] as const;

  const testSteps = [
    ["01", "Define the evidence", "Agree what should be visible, where it should remain and who must be able to recognize it."],
    ["02", "Identify the surface", "Record material, coating, texture, curvature, contamination risk and available label panel."],
    ["03", "Set application conditions", "Define application temperature, pressure, dwell time and any cold, heat or moisture exposure."],
    ["04", "Agree the removal method", "Define peel angle, speed, temperature and tools used during the representative check."],
    ["05", "Record acceptance", "Photograph and document transfer, fracture, residue, legibility and any permitted variation."],
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Mechanism selection</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Select the Evidence You Need to See
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              “Tamper-evident” describes an outcome, not one universal material. Define the visible evidence and its location before selecting the construction.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {mechanisms.map(({ title, icon: Icon, copy, verify }) => (
              <article key={title} className="border-t-2 border-[#E8A020] bg-white p-6 shadow-sm">
                <Icon className="h-6 w-6 text-[#B8730C]" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold text-[#0F2744]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{copy}</p>
                <p className="mt-5 border-t border-gray-200 pt-5 text-sm leading-6 text-[#0F2744]"><strong>Verify:</strong> {verify}</p>
              </article>
            ))}
          </div>

          <aside className="mt-8 border-l-4 border-[#E8A020] bg-white px-6 py-5 text-sm leading-6 text-gray-600">
            Tamper evidence indicates disturbance. It does not by itself prove identity, authenticity, chain of custody or regulatory compliance.
          </aside>
        </div>
      </section>

      <section id="tamper-test" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Application test</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Five Conditions Behind a Meaningful Test
            </h2>
          </div>
          <ol className="mt-10 grid gap-x-12 gap-y-8 border-t border-white/20 pt-8 md:grid-cols-2">
            {testSteps.map(([number, title, detail]) => (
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
  slug: "tamper-evident-labels",
  heroTitle: "Custom Tamper-Evident Labels & Security Seals",
  heroBadge: "Visible Evidence Defined by Application",
  heroDescription:
    "Tamper-evident labels are designed to show visible evidence when removal or opening is attempted. Select the mechanism around the actual surface, closure, application conditions, dwell time and required evidence, then validate a representative sample before production.",
  heroHighlights: [
    "Total-transfer, partial-transfer and non-transfer VOID options",
    "Destructible and frangible constructions for defined surfaces",
    "Custom print, serialization and controlled visual elements subject to review",
  ],
  heroImage: "/manus-storage/product-industrial-labels_6294141b.jpg",
  heroImageAlt: "Industrial containers with identification and security label applications",
  heroImageCaption: "Evidence mechanism reviewed on the actual pack, closure or device surface",
  heroBadgeIcon: ShieldCheck,
  heroSecondaryLabel: "Review the Test Method",
  heroSecondaryHref: "#tamper-test",
  contactPreset: "tamper-evident-labels",
  contactContext: "Tamper-Evident Label Application Review",

  trustBarItems: [
    { label: "Evidence outcome defined" },
    { label: "Actual surface reviewed" },
    { label: "Dwell and exposure tested" },
    { label: "Roll and data controls" },
  ],

  painPointsTitle: "Four Ways a Security Seal Can Fail Its Purpose",
  painPointsIntro:
    "A strong adhesive alone does not establish tamper evidence. The result must be recognizable, repeatable and appropriate for the real pack and inspection process.",
  painPoints: [
    {
      problem: "The label removes without clear visible evidence",
      consequence: "An opened or disturbed pack may not be distinguishable during receiving or consumer inspection.",
      cause: "The evidence mechanism, surface energy, texture, dwell time or application pressure was mismatched.",
      fix: "Define where the evidence must appear and test the selected construction on the actual surface.",
      accent: "#E8A020",
    },
    {
      problem: "VOID transfer is weak or inconsistent",
      consequence: "Different labels can produce different messages or residue patterns, weakening inspection confidence.",
      cause: "Surface coating, contamination, curvature, temperature or removal conditions vary from the approved test.",
      fix: "Control surface preparation and application, then document transfer under agreed removal conditions.",
      accent: "#2563EB",
    },
    {
      problem: "Destructible material lifts in large intact pieces",
      consequence: "The intended fracture evidence is reduced and the label may be easier to relocate than expected.",
      cause: "Face material, die-cut, adhesive, label geometry or substrate interaction was not validated together.",
      fix: "Test fracture behavior and die-cut geometry after the required dwell and environmental exposure.",
      accent: "#7C3AED",
    },
    {
      problem: "Tamper evidence is treated as product authentication",
      consequence: "Teams may assume the seal proves authenticity even when identity and chain-of-custody controls are absent.",
      cause: "Tamper evidence, serialization, holography and authentication were not separated in the project scope.",
      fix: "Define each security objective separately and specify the data, inspection and governance controls for each layer.",
      accent: "#DC2626",
    },
  ],
  extraSection: <TamperMechanismGuide />,

  segmentsTitle: "Tamper Evidence by Application Type",
  segmentsIntro:
    "Placement, surface and inspection behavior differ across closures, devices and high-value packs. Define the application before selecting the mechanism.",
  segments: [
    {
      title: "Carton & Closure Seals",
      copy: "Bridge an opening point or closure so disturbance can be checked before use.",
      checklist: ["Confirm seal position and available label panel", "Review board coating, varnish and fiber tear", "Define evidence after transport and shelf exposure"],
      color: "#B8730C",
    },
    {
      title: "Electronics & Asset Access",
      copy: "Indicate attempted access to housings, ports, screws or controlled components.",
      checklist: ["Review plastic, metal, paint and texture", "Confirm residue or non-residue expectations", "Test small geometry and removal-tool access"],
      color: "#2563EB",
    },
    {
      title: "Regulated & High-Value Products",
      copy: "Evaluate tamper evidence as one component of the approved packaging and security system.",
      checklist: ["Separate tamper evidence from authentication", "Define documentation and inspection ownership", "Obtain regulatory or quality approval for the final system"],
      color: "#7C3AED",
    },
  ],

  galleryTitle: "Security Labels in the Application Context",
  gallery: [
    {
      title: "Device & Container Surfaces",
      copy: "Plastic, coated metal, glass and textured surfaces can produce different evidence from the same construction.",
      src: "/manus-storage/product-industrial-labels_6294141b.jpg",
      alt: "Industrial device and container surfaces with applied labels",
      position: "object-center",
    },
    {
      title: "Controlled Roll Production",
      copy: "Die-cut geometry, roll direction and serialized elements must remain associated with the approved specification.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll-fed label production and finishing equipment",
      position: "object-center",
    },
  ],

  materialsTitle: "Tamper-Evident Construction Starting Points",
  materialsIntro:
    "The mechanism is selected by required evidence and actual surface behavior. These are starting points, not universal performance guarantees.",
  materials: [
    {
      material: "Total-Transfer VOID Film",
      rating: "Surface transfer",
      ratingLabel: "Evidence Mode",
      bestFor: "Applications requiring a visible transferred pattern on the labeled surface",
      notes: "Confirm residue visibility, surface interaction, dwell time and cleanability expectations.",
      recommended: true,
    },
    {
      material: "Partial-Transfer VOID Film",
      rating: "Split evidence",
      ratingLabel: "Evidence Mode",
      bestFor: "Applications where evidence should remain associated with label and surface",
      notes: "Validate the split pattern, contrast and removal behavior under defined conditions.",
    },
    {
      material: "Non-Transfer Tamper Film",
      rating: "Label evidence",
      ratingLabel: "Evidence Mode",
      bestFor: "Surfaces where residue is not the intended evidence location",
      notes: "Confirm visible damage or message in the lifted label and its inspection method.",
    },
    {
      material: "Destructible or Frangible Material",
      rating: "Fracture evidence",
      ratingLabel: "Evidence Mode",
      bestFor: "Defined surfaces and geometries where intact removal should be disrupted",
      notes: "Test fracture, fragment size, die-cut, temperature and dwell time on the actual surface.",
    },
  ],

  showWhySection: false,
  whyTitle: "Tamper-Evident Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Security and Regulatory Credentials",
  trustIntro: "Security and regulatory claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Required visible evidence and where it should remain after removal",
    "Pack, closure or device material, coating, texture, curvature and available label panel",
    "Application temperature, pressure method and required dwell before inspection",
    "Heat, cold, humidity, transport or chemical exposure before removal",
    "Removal angle, speed, temperature and tools used for the representative check",
    "Label dimensions, die-cut geometry, print and any controlled serialized fields",
    "Roll core, outside diameter, unwind, liner, gap and applicator requirements",
    "Quality, regulatory and security-team acceptance criteria for the final packaging system",
  ],
  specItems: [
    { term: "Evidence modes", detail: "Total transfer, partial transfer, non-transfer and destructible" },
    { term: "Face materials", detail: "VOID PET, destructible film or paper, subject to application testing" },
    { term: "Security layers", detail: "Custom print, controlled holographic elements and serialization after scope review" },
    { term: "Surfaces", detail: "Glass, plastic, coated metal and paperboard require individual validation" },
    { term: "Roll format", detail: "Core, unwind, gap, liner and diameter confirmed against equipment" },
    { term: "Approval", detail: "Representative sample tested under defined dwell, exposure and removal conditions" },
  ],
  industriesServed: ["Pharmaceutical", "Food & Beverage", "Electronics", "Cosmetics", "Automotive"],

  faqTitle: "Tamper-Evident Label FAQ",
  faqIntro:
    "The answers distinguish visible tamper evidence from authentication and regulatory approval, and keep performance conditional on the real application.",
  faqs: tamperFaqs,

  ctaTitle: "Define the Evidence Before Selecting the Material",
  ctaDescription:
    "Share the surface, closure, label position, required evidence, dwell time, exposure and removal method for an application review.",
  ctaLabel: "Request a Tamper-Evident Review",

  relatedProducts: [
    {
      href: "/products/variable-data-labels",
      title: "Variable Data Labels",
      description: "Add controlled serial, barcode or QR fields where identity and traceability require data governance.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Industrial labels with variable identification fields",
    },
    {
      href: "/products/pet-durable-film-labels",
      title: "PET & Durable Film Labels",
      description: "Review durable film for defined handling and environmental exposure conditions.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Durable film labels applied to industrial containers",
    },
    {
      href: "/capabilities/machine-ready-roll-labels",
      title: "Machine-Ready Roll Labels",
      description: "Confirm core, unwind, gap, liner and roll dimensions for the intended applicator.",
      image: "/manus-storage/factory-production-line_3b0322fe.jpg",
      imageAlt: "Machine-ready roll labels on production equipment",
    },
  ],
  relatedViewAllHref: "/products/performance",
  relatedViewAllLabel: "View all performance labels",
  breadcrumb: [],
};

export default function TamperEvidentLabelsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductPageTemplate config={config} />
    </>
  );
}
