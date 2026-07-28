import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Barcode,
  ChevronRight,
  Droplets,
  Package,
  Palette,
  Printer,
  RotateCcw,
  Scroll,
  Shield,
  Sparkles,
} from "lucide-react";
import FaqItem from "@/components/FaqItem";
import RelatedProductsSection from "@/components/RelatedProductsSection";
import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";

const heroHighlights = [
  "For cosmetic, skincare and personal-care brands",
  "Built around Europe and North America buyer expectations",
  "Suitable for bottles, jars, tubes, pumps and compact packs",
] as const;

const packagingApplications = [
  {
    icon: Droplets,
    title: "Serums, facial oils and droppers",
    copy: "Review bottle diameter, glass or PET surface, oil drips, bathroom moisture and dense copy legibility before approving the label construction.",
  },
  {
    icon: Package,
    title: "Cream jars and treatment tubs",
    copy: "Match the construction to glass, PET, PP or coated jars, including curved panels, hand contact, scuff risk and possible product contamination.",
  },
  {
    icon: RotateCcw,
    title: "Cleansers, lotions and body care",
    copy: "Account for HDPE or PET bottles, squeeze behavior, wet handling, dispensing and storage in humid retail or home-use conditions.",
  },
  {
    icon: Printer,
    title: "Tubes, pumps and mist bottles",
    copy: "Check usable label area, panel shape, seam location, surface energy and repeatability for manual or automatic application.",
  },
  {
    icon: Sparkles,
    title: "Lip care and color cosmetics",
    copy: "Plan compact formats around tight dimensions, small text, shade variants, barcode placement and precise SKU separation.",
  },
  {
    icon: Barcode,
    title: "Multi-language or multi-SKU launches",
    copy: "Bring the artwork matrix, barcode logic and quantity per version into the discussion before proofing or print release.",
  },
] as const;

const applicationGallery = [
  {
    title: "Dropper bottles and treatment serums",
    copy: "Use the actual bottle diameter and surface finish to judge label proportions, edge clearance and fine-copy readability.",
    src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
    alt: "Premium textured label applied to a frosted cosmetic serum dropper bottle",
    position: "object-[18%_58%]",
  },
  {
    title: "Cream jars and rigid tubs",
    copy: "Jar labels need enough visual weight for shelf impact while staying compatible with curvature, hand contact and product residue.",
    src: "/manus-storage/product-hero-cosmetic.jpg",
    alt: "Dark blue cosmetic label with gold print applied to a premium cream jar",
    position: "object-[27%_66%]",
  },
  {
    title: "Glass fragrance and premium packs",
    copy: "Clear glass, white ink, foil and textured stocks change how the label reads under retail lighting and at close range.",
    src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
    alt: "Textured white and gold label applied to a clear glass fragrance bottle",
    position: "object-[82%_54%]",
  },
] as const;

const constructionDecisions = [
  {
    title: "Container and label panel",
    copy: "Container material, coating, shape, diameter, squeeze behavior and the actual usable label area.",
  },
  {
    title: "Contents and contamination path",
    copy: "Oils, alcohol, surfactants or residues that may reach the label during filling, transport or daily use.",
  },
  {
    title: "Use environment",
    copy: "Application temperature, humidity, water, friction, storage conditions and expected service life.",
  },
  {
    title: "Brand finish and print protection",
    copy: "Opacity, color targets, tactile feel, foil, embossing, selective gloss and the durability required after handling.",
  },
  {
    title: "Application and roll format",
    copy: "Manual application or applicator settings, core, outside diameter, unwind, gap, liner and sensing requirements.",
  },
] as const;

const failureRisks = [
  {
    title: "Edge lifting on tight curves",
    copy: "Check container diameter, label size, facestock stiffness, surface energy and application pressure. Compare the result on the actual pack after 24 and 72 hours.",
  },
  {
    title: "Bubbles under clear film",
    copy: "Review container moulding, surface coatings, outgassing, trapped air and application control before approving a no-label-look construction.",
  },
  {
    title: "Color or opacity mismatch",
    copy: "Evaluate brand colors and white ink on the real container because glass tint, plastic color and transparency can change the final appearance.",
  },
  {
    title: "Scuff, oil or moisture damage",
    copy: "Define the contact method, temperature, duration and pass criteria, then assess print protection and adhesion on the complete filled pack.",
  },
] as const;

const materialPaths = [
  {
    material: "White BOPP film",
    bestFor: "An opaque white base on bottles, jars and many wet-use packs where strong color control matters.",
    validate: "Container resin, squeeze, adhesive anchorage, edge lift risk and laminate choice.",
    href: "/products/white-bopp-labels",
  },
  {
    material: "Clear BOPP film",
    bestFor: "A no-label-look direction on clear glass or transparent plastic where pack visibility is part of the brand.",
    validate: "White ink plan, adhesive visibility, trapped air, container clarity and application control.",
    href: "/products/clear-bopp-labels",
  },
  {
    material: "Coated or textured paper",
    bestFor: "A tactile direction on suitable dry, rigid primary packs or secondary cosmetic packaging.",
    validate: "Moisture exposure, oil transfer, bottle curvature, scuffing and protective finish.",
    href: "/products/paper-labels",
  },
  {
    material: "PET or durable film",
    bestFor: "Projects that need added dimensional stability, stronger print protection or longer service life.",
    validate: "Curve memory, stiffness, surface energy, exposure profile and the actual pass criteria.",
    href: "/products/pet-durable-film-labels",
  },
] as const;

const operationalControls = [
  {
    icon: Palette,
    title: "Color and finish alignment",
    copy: "Define reference colors, white-ink strategy and decoration zones before proof approval.",
  },
  {
    icon: Barcode,
    title: "SKU and language control",
    copy: "Use an artwork matrix for shades, sizes, languages and market-specific variants.",
  },
  {
    icon: Scroll,
    title: "Machine-ready roll details",
    copy: "Confirm core, outside diameter, unwind, liner, gap, sensor and packing identity before production.",
  },
  {
    icon: Shield,
    title: "Defined performance checks",
    copy: "Agree on exposure, duration and pass criteria, then test on the actual filled pack.",
  },
] as const;

const processSteps = [
  {
    number: "01",
    title: "Share the application",
    copy: "Send the pack, contents, environment, size, quantities, SKUs, artwork status and application method.",
  },
  {
    number: "02",
    title: "Review the construction",
    copy: "Narrow material, adhesive, print, finish and roll details against the confirmed conditions.",
  },
  {
    number: "03",
    title: "Confirm the next step",
    copy: "Align samples, defined performance checks or quotation scope before production approval.",
  },
] as const;

const cosmeticFaqs = [
  {
    q: "What are the best labels for skincare products?",
    a: "There is no single best material for every skincare pack. The starting point depends on the container resin or glass finish, bottle shape, product contents, wet or oily exposure, application method and desired appearance. We narrow the construction after those conditions are defined, then recommend testing on the actual pack.",
  },
  {
    q: "Should I choose paper or BOPP for cosmetic labels?",
    a: "Paper can support a tactile, premium direction on suitable dry and rigid packaging. BOPP film is often considered where moisture, opacity, transparency or flex is important. Adhesive and protective finish still need to match the container and service conditions, so facestock alone should not be treated as a performance guarantee.",
  },
  {
    q: "Can cosmetic and skincare labels resist oils and bathroom moisture?",
    a: "Constructions can be evaluated for defined oil, water and condensation exposure. Share the product type, contact method, temperature, duration and acceptable result. For critical projects, test the complete label construction on filled production containers rather than relying on a generic waterproof or oil-resistant claim.",
  },
  {
    q: "How do clear cosmetic labels achieve a no-label look?",
    a: "A clear film, controlled white ink and a suitable adhesive can create a no-label-look direction. The final appearance also depends on container clarity, mould seams, surface coatings, label application and trapped air. Physical pack samples help reveal these details early.",
  },
  {
    q: "Which premium finishes can be reviewed for custom cosmetic labels?",
    a: "Depending on artwork, material and process compatibility, the review can include matte or gloss protection, soft-touch effects, hot foil, embossing and selective gloss. Decoration should be planned with fine text, barcode areas, rub exposure, label curvature and the chosen facestock in mind.",
  },
  {
    q: "What information is needed to quote cosmetic label printing?",
    a: "Send the container material and shape, label size, product contents, use environment, quantity per SKU, number of versions, artwork status and application method. For roll labels, also provide core size, maximum roll diameter, unwind direction, liner or sensing needs and applicator information.",
  },
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Products", item: "https://inkolabels.com/products" },
        { "@type": "ListItem", position: 2, name: "Cosmetic & Skincare Labels", item: "https://inkolabels.com/products/cosmetic-labels" },
      ],
    },
  ],
};

const buttonPrimary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#E8A020] px-6 py-3 text-sm font-bold uppercase text-[#0F2744] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const buttonSecondary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/35 px-6 py-3 text-sm font-bold uppercase text-white transition-colors hover:border-white hover:bg-white hover:text-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const cosmeticInquiryHref = {
  pathname: "/contact",
  query: {
    preset: "cosmetic-labels",
    context: "Custom Cosmetic & Skincare Labels",
    sourcePage: "/products/cosmetic-labels",
  },
  hash: "project-form",
};

export function LegacyCosmeticLabelsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="overflow-hidden bg-[#0F2744] pb-16 pt-28 text-white lg:pb-24 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 pb-6 text-sm text-white/50">
            <Link href="/products" className="transition-colors hover:text-[#E8A020]">Products</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white/80">Cosmetic &amp; Skincare Labels</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
            <div className="lg:pt-8">
              <h1 className="max-w-3xl font-display text-4xl font-black leading-[0.96] text-white sm:text-5xl lg:text-6xl">
                Custom Cosmetic &amp; Skincare Labels for Bottles, Jars &amp; Tubes
              </h1>
              <p className="mt-6 max-w-[60ch] text-base leading-7 text-white/72 sm:text-lg sm:leading-8">
                Custom cosmetic labels should be selected around the actual bottle, jar or tube, its surface, formula exposure and application method. We review facestock, adhesive, print, protection and roll format as one construction, then define sample or container-test conditions for beauty brands serving Europe, the United States and Canada.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {heroHighlights.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/12 bg-white/5 px-4 py-4 text-sm leading-6 text-white/78">
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={cosmeticInquiryHref} className={buttonPrimary}>
                  Test labels on my container <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="#construction" className={buttonSecondary}>
                  Review selection logic <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 grid gap-px overflow-hidden rounded-[28px] border border-white/12 bg-white/10 sm:grid-cols-2">
                <div className="bg-[#133154] px-5 py-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E8A020]">Best fit</p>
                  <p className="mt-2 text-sm leading-6 text-white/78">Skincare, haircare, body care, fragrance, lip care and color-cosmetic projects.</p>
                </div>
                <div className="bg-[#133154] px-5 py-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E8A020]">What buyers usually need</p>
                  <p className="mt-2 text-sm leading-6 text-white/78">Material guidance, finish direction, application-fit roll specs and a cleaner inquiry path.</p>
                </div>
              </div>
            </div>

            <div>
              <div className="relative min-h-[360px] overflow-hidden rounded-[32px] border border-white/12 bg-[#18385D] sm:min-h-[460px] lg:min-h-[540px]">
                <Image
                  src="/manus-storage/product-hero-cosmetic.jpg"
                  alt="Custom labels shown on cosmetic and skincare bottles and jars"
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E8A020]" aria-label="Cosmetic label project priorities">
        <div className="mx-auto grid max-w-7xl gap-px bg-[#0F2744]/20 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            [Package, "Container-led selection"],
            [Droplets, "Oil and moisture review"],
            [Sparkles, "Premium finish planning"],
            [Scroll, "Machine-ready roll control"],
          ].map(([ItemIcon, label]) => {
            const Icon = ItemIcon as typeof Package;
            return (
              <div key={label as string} className="flex min-h-20 items-center gap-3 bg-[#E8A020] px-4 py-4">
                <Icon className="h-5 w-5 shrink-0 text-[#0F2744]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase leading-5 text-[#0F2744] sm:text-sm">{label as string}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-b border-gray-200 bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8730C]">Application gallery</p>
              <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">See how the label reads on-pack</h2>
            </div>
            <p className="max-w-[65ch] leading-7 text-gray-600">
              Container material, shape and product format change both appearance and performance. These visual examples show why the pack should be reviewed before material, adhesive or finish is approved.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {applicationGallery.map((item) => (
              <figure key={item.title}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-200">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className={`object-cover ${item.position}`}
                  />
                </div>
                <figcaption className="border-t-2 border-[#E8A020] pt-4">
                  <h3 className="font-bold text-[#0F2744]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{item.copy}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 grid gap-5 border-t border-gray-300 pt-6 sm:grid-cols-3">
            <p className="text-sm leading-6 text-gray-600"><strong className="block text-[#0F2744]">Compare at actual size</strong> Fine text, small labels and narrow gaps can look different on screen than on the physical container.</p>
            <p className="text-sm leading-6 text-gray-600"><strong className="block text-[#0F2744]">Review under real lighting</strong> Clear film, metallic decoration and matte surfaces respond differently to reflections and shelf lighting.</p>
            <p className="text-sm leading-6 text-gray-600"><strong className="block text-[#0F2744]">Test after filling</strong> Product contact, wet handling and bottle flex should be checked on the complete filled pack.</p>
          </div>
        </div>
      </section>

      <section id="construction" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">One label construction. Five linked decisions.</h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              A premium finish cannot compensate for the wrong adhesive, and a film name cannot guarantee field performance. Cosmetic label selection starts with the pack and follows the product through filling, application, shipping, retail and daily use.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
            <div className="rounded-[28px] bg-gray-50 p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8730C]">Decision rule</p>
              <p className="mt-4 text-xl font-black leading-8 text-[#0F2744]">The useful question is not “Which material is best?”</p>
              <p className="mt-3 text-base leading-7 text-gray-600">
                It is “Which complete construction fits this container and these defined conditions?”
              </p>
              <div className="mt-8 space-y-3">
                <Link href="/products/oil-resistant-labels" className="flex items-center gap-2 text-sm font-bold text-[#0F2744] hover:text-[#B8730C]">
                  <ChevronRight className="h-4 w-4 text-[#E8A020]" aria-hidden="true" />
                  Oil-resistant label review
                </Link>
                <Link href="/products/waterproof-condensation-resistant-labels" className="flex items-center gap-2 text-sm font-bold text-[#0F2744] hover:text-[#B8730C]">
                  <ChevronRight className="h-4 w-4 text-[#E8A020]" aria-hidden="true" />
                  Wet-use and condensation review
                </Link>
                <Link href="/capabilities/machine-ready-roll-labels" className="flex items-center gap-2 text-sm font-bold text-[#0F2744] hover:text-[#B8730C]">
                  <ChevronRight className="h-4 w-4 text-[#E8A020]" aria-hidden="true" />
                  Machine-ready roll requirements
                </Link>
              </div>
            </div>

            <ol className="border-t border-gray-200">
              {constructionDecisions.map((item, index) => (
                <li key={item.title} className="grid gap-3 border-b border-gray-200 py-5 sm:grid-cols-[64px_1fr] sm:gap-6">
                  <span className="font-display text-2xl font-black text-[#E8A020]">0{index + 1}</span>
                  <div>
                    <h3 className="font-bold text-[#0F2744]">{item.title}</h3>
                    <p className="mt-2 max-w-[62ch] text-sm leading-6 text-gray-600">{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50 py-16 sm:py-20" aria-labelledby="failure-risks-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8730C]">Application risks</p>
              <h2 id="failure-risks-heading" className="mt-3 font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">What a cosmetic label sample should reveal</h2>
            </div>
            <div>
              <p className="max-w-[65ch] leading-7 text-gray-600">
                A sample is useful when it answers a defined question on the real container. Agree on the exposure, observation time and acceptable result before treating the construction as approved.
              </p>
              <Link href={cosmeticInquiryHref} className="mt-5 inline-flex items-center gap-2 font-bold text-[#0F2744] underline decoration-[#E8A020] decoration-2 underline-offset-4 hover:text-[#B8730C]">
                Define my test conditions <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-7 border-t border-gray-300 pt-7 md:grid-cols-2">
            {failureRisks.map((item, index) => (
              <article key={item.title} className="grid gap-4 border-b border-gray-200 pb-7 sm:grid-cols-[48px_1fr] sm:gap-5">
                <span className="font-display text-2xl font-black text-[#E8A020]">0{index + 1}</span>
                <div>
                  <h3 className="font-bold text-[#0F2744]">{item.title}</h3>
                  <p className="mt-2 max-w-[58ch] text-sm leading-6 text-gray-600">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">Skincare product labels by packaging format</h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              Use the pack format to identify the selection questions before discussing facestock or decoration. Each answer still depends on the actual application.
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-6 lg:grid-cols-2">
            {packagingApplications.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="grid gap-4 border-t border-gray-200 pt-5 sm:grid-cols-[48px_1fr] sm:gap-5">
                <Icon className="h-6 w-6 text-[#E8A020]" aria-hidden="true" />
                <div>
                  <h3 className="font-bold leading-6 text-[#0F2744]">{title}</h3>
                  <p className="mt-2 max-w-[62ch] text-sm leading-6 text-gray-600">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">Material starting points for custom cosmetic labels</h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              This comparison narrows the first discussion. Adhesive, ink, finish and roll construction still need to be reviewed together against the real pack.
            </p>
          </div>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.16fr_0.84fr] lg:gap-14">
            <figure>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src="/manus-storage/product-cosmetic-labels_3696937e.jpg"
                  alt="Close view of textured cosmetic labels with gold decoration on a serum bottle, cream jar and fragrance bottle"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-[55%_58%]"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-gray-500">Visual reference: textured stock, fine black copy and metallic decoration shown across different rigid containers.</figcaption>
            </figure>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8730C]">What to compare in a sample</p>
              <div className="mt-5 border-t border-gray-200">
                {[
                  ["Opacity and color consistency", "Check whether the container changes whites, brand colors or the no-label-look effect, and record any color mismatch against the approved reference."],
                  ["Texture and decoration", "Review foil, embossing, varnish and tactile surfaces under hand contact and changing light."],
                  ["Edges and curves", "Look for edge lifting, tunnelling, trapped air or excessive stiffness around the actual label panel."],
                ].map(([title, copy]) => (
                  <div key={title} className="border-b border-gray-200 py-5">
                    <h3 className="font-bold text-[#0F2744]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 hidden overflow-hidden rounded-[28px] border border-gray-200 md:block">
            <table className="w-full border-collapse text-left">
              <thead className="bg-[#0F2744] text-white">
                <tr>
                  <th scope="col" className="w-[24%] px-6 py-4 text-xs font-bold uppercase">Material path</th>
                  <th scope="col" className="w-[38%] px-6 py-4 text-xs font-bold uppercase">Useful starting point</th>
                  <th scope="col" className="px-6 py-4 text-xs font-bold uppercase">Validate before approval</th>
                </tr>
              </thead>
              <tbody>
                {materialPaths.map((item) => (
                  <tr key={item.material} className="border-t border-gray-200 first:border-t-0">
                    <th scope="row" className="px-6 py-5 align-top">
                      <Link href={item.href} className="font-bold text-[#0F2744] underline decoration-[#E8A020] decoration-2 underline-offset-4 hover:text-[#B8730C]">
                        {item.material}
                      </Link>
                    </th>
                    <td className="px-6 py-5 align-top text-sm leading-6 text-gray-600">{item.bestFor}</td>
                    <td className="px-6 py-5 align-top text-sm leading-6 text-gray-600">{item.validate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 space-y-4 md:hidden">
            {materialPaths.map((item) => (
              <article key={item.material} className="rounded-[24px] border border-gray-200 p-5">
                <h3>
                  <Link href={item.href} className="font-bold text-[#0F2744] underline decoration-[#E8A020] decoration-2 underline-offset-4">
                    {item.material}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{item.bestFor}</p>
                <p className="mt-3 border-t border-gray-100 pt-3 text-sm leading-6 text-gray-600">
                  <strong className="text-[#0F2744]">Validate:</strong> {item.validate}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-[28px] bg-gray-50 px-6 py-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8730C]">Common finish directions</p>
            <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-[#0F2744]">
              <span>Matte or gloss protection</span>
              <span>Soft-touch effect</span>
              <span>Hot foil</span>
              <span>Embossing</span>
              <span>Selective gloss</span>
              <span>White-ink planning</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0F2744] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-black leading-tight sm:text-4xl">Built for beauty brand operations, not only the artwork</h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-white/72">
              The same visual system may need to work across shades, sizes, languages and packaging lines. Bring those variables into the project before files reach production.
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#18385D]">
                  <Image
                    src="/manus-storage/factory-production-line_3b0322fe.jpg"
                    alt="Roll-fed label printing line with operators monitoring printed label webs"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/78 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-0 left-0 right-0 p-5 text-sm font-semibold leading-6 text-white sm:p-6">
                    Roll production is only part of the job. Core, unwind, gap, liner and roll identity must match the next operation.
                  </figcaption>
                </div>
              </figure>
              <Link href="/products/multi-sku-short-run-labels" className="mt-5 inline-flex items-center gap-2 font-bold text-[#E8A020] hover:text-white">
                Explore multi-SKU label control <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {operationalControls.map(({ icon: Icon, title, copy }) => (
                <div key={title} className="border-t border-white/20 pt-5">
                  <Icon className="h-5 w-5 text-[#E8A020]" aria-hidden="true" />
                  <h3 className="mt-4 font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/62">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-black text-[#0F2744] sm:text-4xl">From container review to production-ready scope</h2>
            <p className="mt-5 max-w-[65ch] leading-7 text-gray-600">
              Keep the first inquiry simple, then turn it into a controlled recommendation, sample review or quote scope.
            </p>
          </div>

          <ol className="mt-10 grid gap-8 border-t border-gray-200 pt-8 md:grid-cols-3">
            {processSteps.map((item) => (
              <li key={item.number}>
                <span className="font-display text-3xl font-black text-[#E8A020]">{item.number}</span>
                <h3 className="mt-4 text-lg font-bold text-[#0F2744]">{item.title}</h3>
                <p className="mt-3 max-w-[38ch] text-sm leading-6 text-gray-600">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.68fr_1.32fr] lg:gap-16 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black text-[#0F2744] sm:text-4xl">Cosmetic label printing FAQ</h2>
            <p className="mt-5 max-w-[44ch] leading-7 text-gray-600">
              Practical answers for brand, packaging and operations teams comparing a cosmetic label manufacturer.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <Link href="/products/oil-resistant-labels" className="flex items-center gap-2 font-bold text-[#0F2744] hover:text-[#B8730C]">
                <ChevronRight className="h-4 w-4 text-[#E8A020]" aria-hidden="true" />
                Oil-resistant labels
              </Link>
              <Link href="/products/waterproof-condensation-resistant-labels" className="flex items-center gap-2 font-bold text-[#0F2744] hover:text-[#B8730C]">
                <ChevronRight className="h-4 w-4 text-[#E8A020]" aria-hidden="true" />
                Waterproof and condensation-resistant labels
              </Link>
              <Link href="/capabilities/machine-ready-roll-labels" className="flex items-center gap-2 font-bold text-[#0F2744] hover:text-[#B8730C]">
                <ChevronRight className="h-4 w-4 text-[#E8A020]" aria-hidden="true" />
                Machine-ready roll labels
              </Link>
            </div>
            <div className="mt-8 border-t border-gray-300 pt-6">
              <p className="text-sm font-bold text-[#0F2744]">Regulatory content stays with the brand owner</p>
              <p className="mt-2 max-w-[46ch] text-sm leading-6 text-gray-600">
                We can review print area, durability and application. Ingredient lists, warnings, languages, symbols and market-specific cosmetic compliance should be confirmed by your regulatory adviser.
              </p>
              <Link href="/blog/cosmetic-label-requirements" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0F2744] underline decoration-[#E8A020] decoration-2 underline-offset-4 hover:text-[#B8730C]">
                Review cosmetic label requirements <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="rounded-[28px] border border-gray-200 bg-white px-5 sm:px-7">
            {cosmeticFaqs.map((faq) => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      <RelatedProductsSection
        eyebrow="Related label options"
        title="Compare Other Cosmetic Label Paths"
        items={[
          {
            href: "/products/oil-resistant-labels",
            title: "Oil-Resistant Labels",
            description: "Review label construction for defined oil contact, duration and packaging conditions.",
            image: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
          },
          {
            href: "/products/waterproof-condensation-resistant-labels",
            title: "Wet-Use & Condensation Labels",
            description: "Compare options for chilled bottles, wet handling and specified condensation cycles.",
            image: "/manus-storage/product-hero-beverage.jpg",
          },
          {
            href: "/products/multi-sku-short-run-labels",
            title: "Multi-SKU Short-Run Labels",
            description: "Coordinate artwork versions, quantities and packing identity across a changing product range.",
            image: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
          },
        ]}
        viewAllHref="/products"
        viewAllLabel="View all product paths"
      />

      <section className="bg-[#E8A020] py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">Start with the container, not a generic label spec</h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#0F2744]/78">
              Share the packaging and project facts so the first recommendation is tied to a real cosmetic-label application.
            </p>
          </div>
          <Link href={cosmeticInquiryHref} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F2744] px-7 py-3 text-sm font-bold uppercase text-white transition-colors hover:bg-white hover:text-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2744]">
            Request a cosmetic label sample <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

function CosmeticSelectionGuide() {
  return (
    <section className="bg-[#F4F6F8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Construction logic</p>
          <h2
            className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            One Label Construction. Five Linked Decisions.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-gray-600">
            A premium finish cannot compensate for the wrong adhesive. Selection starts with the container and follows
            the product through filling, application, shipping, retail and daily use.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {constructionDecisions.map((item, index) => (
            <li key={item.title} className="border-t-2 border-[#E8A020] bg-white p-5 shadow-sm">
              <span className="font-display text-2xl font-black text-[#E8A020]">0{index + 1}</span>
              <h3 className="mt-4 font-bold leading-6 text-[#0F2744]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{item.copy}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 border-t border-gray-300 pt-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A5208]">Launch control</p>
            <h2
              className="mt-4 font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Built for Beauty Brand Operations, Not Only the Artwork
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              Shades, sizes, languages and packaging lines should be defined before files reach production.
            </p>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {operationalControls.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="border-t border-gray-300 pt-5">
                <Icon className="h-5 w-5 text-[#B8730C]" aria-hidden="true" />
                <h3 className="mt-4 font-bold text-[#0F2744]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const cosmeticConfig: ProductPageConfig = {
  slug: "cosmetic-labels",
  heroTitle: "Custom Cosmetic & Skincare Labels",
  heroBadge: "Container-Led Label Selection",
  heroDescription:
    "Custom cosmetic labels should be selected around the actual bottle, jar or tube, its surface, formula exposure and application method. We review facestock, adhesive, print protection and roll format as one construction before production.",
  heroHighlights,
  heroImage: "/manus-storage/product-hero-cosmetic.jpg",
  heroImageAlt: "Custom labels shown on cosmetic and skincare bottles and jars",
  heroImageCaption: "Material, decoration and adhesive reviewed against the actual cosmetic pack",
  heroBadgeIcon: Sparkles,
  heroSecondaryLabel: "View All Products",
  heroSecondaryHref: "/products",
  contactPreset: "cosmetic-labels",
  contactContext: "Custom Cosmetic & Skincare Labels",

  trustBarItems: [
    { label: "Container-led selection" },
    { label: "Oil and moisture review" },
    { label: "Premium finish planning" },
    { label: "Machine-ready roll control" },
  ],

  detailImages: [
    {
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "Close view of textured cosmetic labels with gold decoration",
      caption: "Texture, fine copy and metallic decoration",
    },
    {
      src: "/manus-storage/product-hero-cosmetic.jpg",
      alt: "Dark cosmetic label applied to a premium cream jar",
      caption: "Opacity, color and curved-container fit",
    },
    {
      src: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
      alt: "Premium label finish shown on a clear glass fragrance bottle",
      caption: "Clear glass, white ink and retail-lighting review",
    },
  ],

  painPointsTitle: "What a Cosmetic Label Sample Should Reveal",
  painPointsIntro:
    "A useful sample answers a defined question on the real container. Agree on exposure, observation time and the acceptable result before approving the construction.",
  painPoints: [
    {
      problem: failureRisks[0].title,
      consequence: "A lifted edge interrupts the premium appearance and can progress during handling.",
      cause: "Container diameter, label size, facestock stiffness, surface energy or insufficient application pressure.",
      fix: failureRisks[0].copy,
      accent: "#E8A020",
    },
    {
      problem: failureRisks[1].title,
      consequence: "Trapped air is highly visible on transparent packs and weakens the no-label-look effect.",
      cause: "Container moulding, surface coatings, outgassing or inconsistent application control.",
      fix: failureRisks[1].copy,
      accent: "#2563EB",
    },
    {
      problem: failureRisks[2].title,
      consequence: "The approved artwork can read differently once placed over tinted glass or colored plastic.",
      cause: "Container color, transparency and an incomplete white-ink plan alter the final appearance.",
      fix: failureRisks[2].copy,
      accent: "#7C3AED",
    },
    {
      problem: failureRisks[3].title,
      consequence: "Daily contact can damage print, finish or adhesion before the product reaches end of life.",
      cause: "Oil, moisture, friction or exposure conditions were not defined before material approval.",
      fix: failureRisks[3].copy,
      accent: "#059669",
    },
  ],
  extraSection: <CosmeticSelectionGuide />,

  segmentsTitle: "Cosmetic Labels by Packaging Format",
  segmentsIntro:
    "Use the pack format to identify selection questions before discussing facestock or decoration. Final suitability still depends on the actual application.",
  segments: [
    {
      title: "Serums, Oils & Creams",
      copy: "Dropper bottles, cream jars and treatment tubs need close review of curves, product residue and hand contact.",
      checklist: [
        packagingApplications[0].copy,
        packagingApplications[1].copy,
        "Confirm fine-copy readability and decoration at actual size.",
      ],
      color: "#B8730C",
    },
    {
      title: "Cleansers, Lotions & Pumps",
      copy: "Wet-use bottles, tubes, pumps and misters add squeeze, dispensing and application-line requirements.",
      checklist: [
        packagingApplications[2].copy,
        packagingApplications[3].copy,
        "Confirm roll core, unwind, liner, gap and sensing requirements.",
      ],
      color: "#2563EB",
    },
    {
      title: "Color Cosmetics & Multi-SKU Launches",
      copy: "Compact formats and variant-heavy launches require precise artwork, barcode and packing control.",
      checklist: [
        packagingApplications[4].copy,
        packagingApplications[5].copy,
        "Provide quantity per SKU, language and market before proofing.",
      ],
      color: "#7C3AED",
    },
  ],

  galleryTitle: "See How the Label Reads On-Pack",
  gallery: applicationGallery,

  materialsTitle: "Material Starting Points for Cosmetic Labels",
  materialsIntro:
    "This comparison narrows the first discussion. Adhesive, ink, finish and roll construction still need review against the real pack.",
  materials: materialPaths.map((item) => ({
    material: item.material,
    rating: "Application-led",
    ratingLabel: "Selection Basis",
    bestFor: item.bestFor,
    notes: item.validate,
  })),

  showWhySection: false,
  whyTitle: "Cosmetic Label Production Controls",
  whyIntro: "Production evidence will be published after approval.",
  differentiators: [],

  showTrustSection: false,
  trustTitle: "Cosmetic Label Documentation",
  trustIntro: "Credential claims will be published after approval.",
  trustStats: [],
  trustBadges: [],
  processSteps: processSteps.map((item) => ({ title: item.title, detail: item.copy })),

  reviewChecklist: [
    "Container material, coating, shape, diameter and usable label panel",
    "Formula contents and possible oil, alcohol, surfactant or moisture contact",
    "Application method, application temperature and expected service conditions",
    "Label size, quantity per SKU, versions, languages and artwork status",
    "Required opacity, color target, texture, foil, embossing or protective finish",
    "For roll labels: core, outside diameter, unwind, liner, gap and sensing needs",
  ],
  specItems: [
    { term: "Common facestocks", detail: "White BOPP, clear BOPP, coated paper and PET film" },
    { term: "Finish directions", detail: "Matte, gloss, soft-touch, foil, embossing and selective gloss" },
    { term: "Container formats", detail: "Bottles, jars, tubes, pumps, misters and compact packs" },
    { term: "Application", detail: "Manual or machine-applied roll labels" },
    { term: "Version control", detail: "SKU, shade, size, language and market matrices" },
    { term: "Validation", detail: "Review on the actual filled production container" },
  ],
  industriesServed: ["Skincare", "Haircare", "Body Care", "Fragrance", "Lip Care", "Color Cosmetics"],

  faqTitle: "Cosmetic Label Printing FAQ",
  faqIntro:
    "Practical answers for brand, packaging and operations teams comparing cosmetic label constructions and print options.",
  faqs: cosmeticFaqs,

  ctaTitle: "Start With the Container, Not a Generic Label Spec",
  ctaDescription:
    "Share the packaging and project facts so the first recommendation is tied to a real cosmetic-label application.",
  ctaLabel: "Request a Cosmetic Label Review",

  relatedProducts: [
    {
      href: "/products/oil-resistant-labels",
      title: "Oil-Resistant Labels",
      description: "Review label construction for defined oil contact, duration and packaging conditions.",
      image: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
      imageAlt: "Oil-resistant labels applied to essential oil bottles",
    },
    {
      href: "/products/waterproof-condensation-resistant-labels",
      title: "Wet-Use & Condensation Labels",
      description: "Compare options for chilled bottles, wet handling and specified condensation cycles.",
      image: "/manus-storage/product-hero-beverage.jpg",
      imageAlt: "Waterproof label applied to a chilled beverage bottle",
    },
    {
      href: "/products/multi-sku-short-run-labels",
      title: "Multi-SKU Short-Run Labels",
      description: "Coordinate artwork versions, quantities and packing identity across a changing product range.",
      image: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
      imageAlt: "Multiple printed label designs arranged for a product range",
    },
  ],
  relatedViewAllHref: "/products",
  relatedViewAllLabel: "View all product paths",
  breadcrumb: [
    { label: "Products", href: "/products" },
    { label: "Cosmetic & Skincare Labels", href: "/products/cosmetic-labels" },
  ],
};

export default function CosmeticLabelsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <ProductPageTemplate config={cosmeticConfig} />
    </>
  );
}
