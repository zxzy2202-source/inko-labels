import { Beaker, Droplets, FlaskConical, Shield } from "lucide-react";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const chemFaqs = [
  {
    q: "Does chemical resistance mean every chemical is covered?",
    a: "No label resists all chemicals. Chemical resistance is always specific to the chemical agent, concentration, temperature, contact duration and substrate. Define the actual exposure before selecting a construction.",
  },
  {
    q: "How should I evaluate chemical-resistant labels for GHS/CLP labelling?",
    a: "GHS/CLP requires correct pictograms, signal words, hazard and precautionary statements in the regulated format, size and language. The label must remain legible and attached for the product&rsquo;s full lifecycle. Material, adhesive, print and finish must be reviewed against the intended chemical, container and storage conditions.",
  },
  {
    q: "What substrates are available for chemical-exposed environments?",
    a: "PET film, polyimide film and select polyolefin films can be evaluated. None should be assumed suitable until tested with the actual chemical at the expected concentration, temperature and exposure duration.",
  },
  {
    q: "Do labels survive immersion in chemicals?",
    a: "Immersion adds additional requirements beyond splash or vapour exposure. Adhesive, facestock, ink and edge sealing must be tested under the defined immersion conditions — chemical, temperature, duration and container material.",
  },
  {
    q: "Can chemical-resistant labels also handle outdoor exposure?",
    a: "Some constructions can be reviewed for combined chemical and UV exposure, but outdoor requirements must be defined and tested together with chemical resistance on the actual container.",
  },
  {
    q: "What information should I provide for a chemical-label review?",
    a: "Provide the chemical name and concentration, container material and surface, storage and transport temperatures, expected contact type and duration, label dimensions, required GHS/CLP elements if applicable, and any outdoor or secondary exposure.",
  },
] as const;

function ChemicalSelectionGuide() {
  const exposures = [
    {
      title: "Splash or Vapour",
      icon: Droplets,
      copy: "Occasional splash, mist or vapour contact during handling, filling or use.",
      verify: "Define chemical, concentration and contact frequency. Confirm print staying legible after defined splash cycles.",
    },
    {
      title: "Wipe and Clean",
      icon: Shield,
      copy: "Repeated wiping or cleaning with defined agents during operation or maintenance.",
      verify: "Test wipe cycles, chemical agent, cloth/pad material and pressure against the labelled surface.",
    },
    {
      title: "Continuous Contact",
      icon: Beaker,
      copy: "Prolonged or constant contact with the chemical agent during storage or use.",
      verify: "Define contact duration and confirm the construction on the actual filled container over the full lifecycle.",
    },
    {
      title: "Full Immersion",
      icon: FlaskConical,
      copy: "The label is submerged in the chemical agent for a defined period.",
      verify: "Test adhesive, facestock, ink, edge sealing and label geometry under the exact immersion conditions.",
    },
  ] as const;

  const checklist = [
    "Chemical name, CAS number, concentration and hazard classification",
    "Container material, surface coating, curvature and available label panel",
    "Contact type — splash, vapour, wipe, continuous contact or full immersion",
    "Expected contact temperature and duration per exposure event",
    "Required GHS/CLP pictograms, signal words, hazard and precautionary statements",
    "Storage and transport conditions — temperature, humidity, UV and secondary exposure",
    "Regulated label dimensions, legibility period and language requirements",
    "Drum, IBC, Jerrycan or small-container packaging format and application method",
  ] as const;

  return (
    <>
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Exposure classification</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Define How the Label Encounters the Chemical
            </h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              Chemical resistance depends on the agent, concentration, temperature, contact type and duration. Four distinct exposure modes require different validation approaches.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {exposures.map(({ title, icon: Icon, copy, verify }) => (
              <article key={title} className="border-t-2 border-[#E8A020] bg-white p-6 shadow-sm">
                <Icon className="h-6 w-6 text-[#B8730C]" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold text-[#0F2744]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{copy}</p>
                <p className="mt-5 border-t border-gray-200 pt-5 text-sm leading-6 text-[#0F2744]"><strong>Verify:</strong> {verify}</p>
              </article>
            ))}
          </div>

          <aside className="mt-8 border-l-4 border-[#E8A020] bg-white px-6 py-5 text-sm leading-6 text-gray-600">
            GHS/CLP sets the framework for hazard communication. The label must meet the applicable dimensional, legibility and durability requirements for the product&rsquo;s full lifecycle under the defined chemical and environmental conditions.
          </aside>
        </div>
      </section>

      <section id="chem-checklist" className="scroll-mt-24 bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8A020]">Input checklist</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
              Eight Inputs for a Chemical-Resistant Label Review
            </h2>
          </div>
          <ol className="mt-10 grid gap-x-12 gap-y-6 border-t border-white/20 pt-8 md:grid-cols-2">
            {checklist.map((item, index) => (
              <li key={item} className="flex items-start gap-4 border-b border-white/15 pb-6">
                <span className="font-display text-xl font-black text-[#E8A020] shrink-0 w-8">{String(index + 1).padStart(2, "0")}</span>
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
  slug: "chemical-resistant-labels",
  heroTitle: "Chemical-Resistant Labels & GHS Identification",
  heroBadge: "Defined Chemical Exposure",
  heroDescription:
    "Chemical-resistant label construction depends on the actual chemical agent, concentration, contact type and duration. A material that performs under one exposure may fail under another. Define the chemical, container, temperature and GHS/CLP requirements before selecting a construction.",
  heroHighlights: [
    "PET film, polyimide and durable polyolefin facestocks for defined chemical exposure",
    "GHS/CLP hazard communication elements — pictograms, signal words, hazard and precautionary statements",
    "Container-led selection: label must remain attached and legible for the full product lifecycle",
  ],
  heroImage: "/manus-storage/product-industrial-labels_6294141b.jpg",
  heroImageAlt: "Industrial drum and container labels for chemical identification",
  heroImageCaption: "Chemical compatibility and environmental durability reviewed on the actual container",
  heroBadgeIcon: FlaskConical,
  heroSecondaryLabel: "Review the Exposure Guide",
  heroSecondaryHref: "#chem-checklist",
  contactPreset: "chemical-resistant-labels",
  contactContext: "Chemical-Resistant Label Application Review",

  trustBarItems: [
    { label: "Chemical agent identified" },
    { label: "Exposure type defined" },
    { label: "Container surface reviewed" },
    { label: "Lifecycle durability tested" },
  ],

  painPointsTitle: "Four Ways a Chemical Label Can Fail",
  painPointsIntro:
    "Chemical exposure creates hazards for the label as well as the user. A construction that survives in one chemical may delaminate, dissolve or lose legibility in another.",
  painPoints: [
    {
      problem: "Print dissolves or becomes illegible",
      consequence: "GHS pictograms, hazard statements and safety instructions are unreadable.",
      cause: "Ink, topcoat or facestock chemistry is not compatible with the defined chemical exposure.",
      fix: "Test print legibility after the defined chemical exposure duration on the actual container.",
      accent: "#E8A020",
    },
    {
      problem: "Adhesive softens under chemical exposure",
      consequence: "Label lifts, flags or detaches during storage, transport or use.",
      cause: "Adhesive system was not selected or tested against the actual chemical and container combination.",
      fix: "Define chemical, concentration and contact type and test adhesive performance at the expected temperature.",
      accent: "#2563EB",
    },
    {
      problem: "Facestock shrinks, swells or degrades",
      consequence: "Label dimensions and geometry change, causing curling, lifting or print distortion.",
      cause: "Facestock material is incompatible with the chemical or the combined chemical-plus-temperature exposure.",
      fix: "Select facestock based on chemical compatibility data and validate on the actual container.",
      accent: "#7C3AED",
    },
    {
      problem: "GHS elements are the wrong size or format",
      consequence: "Shipments may be rejected at ports, warehouses or customer receiving.",
      cause: "Label dimensions, pictogram size, signal word placement or language does not meet the applicable regulation.",
      fix: "Confirm the applicable GHS/CLP dimensional and content requirements per market before approving artwork.",
      accent: "#DC2626",
    },
  ],
  extraSection: <ChemicalSelectionGuide />,

  segmentsTitle: "Chemical Labels by Packaging Format",
  segmentsIntro:
    "Drums, IBCs, Jerrycans and small containers each create different surface geometries, handling conditions and regulatory label dimensions.",
  segments: [
    {
      title: "Drums & IBC Containers",
      copy: "Large-format labels must handle curvature, outdoor storage and multiple chemical hazard pictograms.",
      checklist: ["Confirm label size against container curvature and handling", "Review combined chemical and outdoor exposure", "Define GHS label elements per market"],
      color: "#B8730C",
    },
    {
      title: "Jerrycans & Bulk Bottles",
      copy: "Smaller containers need full GHS information in limited space with continuous product contact.",
      checklist: ["Confirm minimum pictogram and text dimensions", "Test label on the filled container", "Review pour-spout and cap-area contact"],
      color: "#2563EB",
    },
    {
      title: "Laboratory & Small-Container Labels",
      copy: "Reagent, solvent and sample labels where print, adhesive and substrate must resist defined exposure.",
      checklist: ["Define chemical, concentration and duration", "Confirm label size against container diameter", "Test print legibility after chemical contact"],
      color: "#7C3AED",
    },
  ],

  galleryTitle: "Chemical Labels in the Application Context",
  gallery: [
    {
      title: "Industrial Drum Identification",
      copy: "Drums, IBCs and Jerrycans create different surface geometries, exposure patterns and handling requirements.",
      src: "/manus-storage/product-industrial-labels_6294141b.jpg",
      alt: "Industrial drums and containers with chemical identification labels",
      position: "object-center",
    },
    {
      title: "Controlled Roll Production",
      copy: "Die-cut, finish, roll winding and packing must remain associated with the approved chemical-resistant specification.",
      src: "/manus-storage/factory-production-line_3b0322fe.jpg",
      alt: "Roll-fed label production and finishing equipment",
      position: "object-center",
    },
  ],

  materialsTitle: "Facestock Starting Points for Chemical Exposure",
  materialsIntro:
    "These are starting points for discussion. Chemical resistance is specific to the defined agent, concentration, temperature, contact type and duration.",
  materials: [
    {
      material: "PET Film",
      rating: "Broad chemical",
      ratingLabel: "Typical Use",
      bestFor: "Splash, vapour and defined chemical contact on drums, Jerrycans and bottles",
      notes: "Test with the actual chemical at the defined concentration, temperature and contact duration.",
      recommended: true,
    },
    {
      material: "Polyimide Film",
      rating: "High-temp + chemical",
      ratingLabel: "Typical Use",
      bestFor: "Combined chemical and elevated-temperature exposure",
      notes: "Higher cost. Justify through documented chemical-plus-temperature testing.",
    },
    {
      material: "Polyolefin PE/PP Film",
      rating: "Select chemicals",
      ratingLabel: "Typical Use",
      bestFor: "Specific chemical families where flexible film geometry is required",
      notes: "Chemical compatibility is narrower. Test with the actual product before approval.",
    },
    {
      material: "UV Laminated PET",
      rating: "Outdoor + chemical",
      ratingLabel: "Typical Use",
      bestFor: "Outdoor-stored containers with combined UV and chemical exposure",
      notes: "Confirm that the laminate, ink and adhesive resist both chemical and UV exposure simultaneously.",
    },
  ],

  showWhySection: false,
  whyTitle: "Chemical-Resistant Production Evidence",
  whyIntro: "Production evidence will be published only after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Chemical-Resistant Certification Evidence",
  trustIntro: "Chemical compatibility and certification claims will be published only after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: [],

  reviewChecklist: [
    "Chemical name, concentration and hazard classification",
    "Container material, coating, surface and available label panel",
    "Exposure type — splash, vapour, wipe, continuous contact or immersion",
    "Expected contact temperature and duration per exposure event",
    "Required GHS/CLP pictograms, signal words, hazard and precautionary statements",
    "Label dimensions, regulated minimum sizes and required languages",
    "Storage, transport and any secondary exposure conditions",
    "Roll core, unwind, liner, gap and applicator or manual application method",
  ],
  specItems: [
    { term: "Facestocks", detail: "PET, polyimide and select polyolefin films, subject to chemical testing" },
    { term: "Exposure modes", detail: "Splash, vapour, wipe, continuous contact and immersion" },
    { term: "Regulatory", detail: "GHS/CLP elements sized and placed per the applicable regulation" },
    { term: "Containers", detail: "Drums, IBCs, Jerrycans, bottles and laboratory containers" },
    { term: "Print durability", detail: "Type, pictogram and colour legibility tested under defined exposure" },
    { term: "Approval", detail: "Representative sample tested under the defined chemical, temperature and duration" },
  ],
  industriesServed: ["Industrial Chemicals", "Cleaning Products", "Pharmaceutical", "Laboratory", "Oil & Gas"],

  faqTitle: "Chemical-Resistant Label FAQ",
  faqIntro:
    "Chemical resistance is chemical-specific, not universal. These answers assume a defined agent, concentration and contact type.",
  faqs: chemFaqs,

  ctaTitle: "Define the Chemical Exposure First",
  ctaDescription:
    "Share the chemical agent, concentration, container, contact type, temperature, GHS/CLP requirements and label dimensions for an application review.",
  ctaLabel: "Request a Chemical-Resistant Label Review",

  relatedProducts: [
    {
      href: "/products/industrial-chemical-labels",
      title: "Industrial Chemical Labels",
      description: "Review label construction for industrial chemical products and defined handling conditions.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Industrial chemical product labels",
    },
    {
      href: "/products/pet-durable-film-labels",
      title: "PET & Durable Film Labels",
      description: "Review durable PET film constructions for defined environmental exposure conditions.",
      image: "/manus-storage/product-industrial-labels_6294141b.jpg",
      imageAlt: "Durable PET film labels",
    },
    {
      href: "/products/outdoor-uv-resistant-labels",
      title: "Outdoor UV-Resistant Labels",
      description: "Review constructions for combined outdoor UV and environmental exposure.",
      image: "/manus-storage/factory-production-line_3b0322fe.jpg",
      imageAlt: "Outdoor-rated label production",
    },
  ],
  relatedViewAllHref: "/products/performance",
  relatedViewAllLabel: "View all performance labels",
  breadcrumb: [],
};

export default function ChemicalResistantLabelsPage() {
  return <ProductPageTemplate config={config} />;
}
