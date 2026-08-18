import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Factory,
  FileCheck2,
  Layers3,
  PackageCheck,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CatalogGeoSections from "@/components/CatalogGeoSections";
import CatalogHubQuickQuote from "@/components/CatalogHubQuickQuote";
import WhatsAppInquiryButton from "@/components/WhatsAppInquiryButton";
import { catalogGeoContentByKey } from "@/lib/catalog-geo-content";
import type { CatalogPath } from "@/lib/label-catalog";
import { getProductCardImage, getProductCardImageAlt } from "@/lib/product-card-images";

type Props = { path: CatalogPath; icon: LucideIcon };
type ReviewInput = { icon: LucideIcon; title: string; body: string };
type HubFrame = {
  eyebrow: string;
  heroLead: string;
  featuredTitle: string;
  bannerTitle: string;
  bannerBody: string;
  inputTitle: string;
  inputIntro: string;
  sceneTitle: string;
  sceneBody: string;
  inputs: ReviewInput[];
};

const hubFrames: Record<CatalogPath["key"], HubFrame> = {
  industry: {
    eyebrow: "Industry route",
    heroLead: "Start from the packaged product your team already understands, then narrow the label route around its surface, contents, storage and application conditions.",
    featuredTitle: "Frequently reviewed industry programs",
    bannerTitle: "Custom label routes built around the packaged product",
    bannerBody: "Industry is a useful starting point because it keeps the container, contents, filling process and service environment in the same review.",
    inputTitle: "Prepare the packaging context",
    inputIntro: "These inputs help turn an industry name into a workable construction review.",
    sceneTitle: "Move from an industry name to an application brief",
    sceneBody: "The same market can contain glass, rigid plastic, flexible film and coated board. Container and use details keep the category route practical.",
    inputs: [
      { icon: Factory, title: "Pack and filling context", body: "Package type, container material, fill process and where the label is applied." },
      { icon: ShieldCheck, title: "Storage and handling", body: "Refrigeration, freezer storage, oil, moisture, abrasion and transport exposure." },
      { icon: Layers3, title: "Decoration and artwork", body: "Visual finish, small text, barcode, SKU versions and current artwork status." },
      { icon: FileCheck2, title: "Approval and quantity", body: "Expected quantities, version count, approval owner and production release needs." },
    ],
  },
  materials: {
    eyebrow: "Material route",
    heroLead: "Compare facestocks through the real packaging context instead of treating paper, BOPP or PET as automatic performance answers.",
    featuredTitle: "Common material starting points",
    bannerTitle: "Material choice begins with the package, not a swatch",
    bannerBody: "Facestock appearance matters, but adhesive, print protection, container movement and exposure conditions define the complete construction.",
    inputTitle: "Compare materials against the package",
    inputIntro: "Appearance, container behavior and exposure conditions should be reviewed together.",
    sceneTitle: "Balance appearance with construction behavior",
    sceneBody: "A clear, tactile, flexible or durable facestock direction still needs to work with the actual surface, application process and expected service conditions.",
    inputs: [
      { icon: PackageCheck, title: "Container surface", body: "Bottle, jar, pouch or carton material, shape, texture, curvature and clarity." },
      { icon: ShieldCheck, title: "Environment and service", body: "Moisture, refrigeration, oil, abrasion, outdoor exposure or cleaning contact." },
      { icon: Layers3, title: "Visual finish", body: "Matte, gloss, transparent, tactile, metallic or another presentation direction." },
      { icon: FileCheck2, title: "Print and version needs", body: "White ink, small text, barcode, variable data, laminate and SKU control." },
    ],
  },
  performance: {
    eyebrow: "Performance route",
    heroLead: "Translate a failure risk into a testable label brief by defining the medium, contact method, temperature and pass criteria.",
    featuredTitle: "Common performance review routes",
    bannerTitle: "Define the exposure before selecting the construction",
    bannerBody: "Waterproof, oil-resistant, freezer-safe and chemical-resistant become useful requirements only when test conditions and acceptable results are explicit.",
    inputTitle: "Define the exposure before the claim",
    inputIntro: "Performance language becomes useful when the test conditions and acceptable result are explicit.",
    sceneTitle: "Turn a broad durability request into a testable brief",
    sceneBody: "Record the actual surface, medium, duration, temperature, cycles and pass criteria so candidate constructions can be compared on representative packs.",
    inputs: [
      { icon: ShieldCheck, title: "Failure mode and medium", body: "Water, oil, freezer, heat, chemical, residue, tamper evidence or data durability." },
      { icon: ClipboardList, title: "Contact and duration", body: "Splash, wipe, immersion, condensation cycles, abrasion or repeated opening." },
      { icon: PackageCheck, title: "Application surface", body: "Actual substrate, surface condition, container geometry and application method." },
      { icon: FileCheck2, title: "Pass criteria", body: "Required adhesion, legibility, scuff resistance, removability or scan result." },
    ],
  },
  rolls: {
    eyebrow: "Roll format route",
    heroLead: "Start from the printer or applicator so the roll is defined around core, diameter, unwind, sensing and packing before production.",
    featuredTitle: "Common roll and printing formats",
    bannerTitle: "Machine-ready labels start with the equipment",
    bannerBody: "Core, roll diameter, unwind, liner, gap and sensing requirements should be visible before artwork and converting are released.",
    inputTitle: "Confirm the machine-ready roll brief",
    inputIntro: "Machine and packing constraints should be visible before artwork and converting are released.",
    sceneTitle: "Connect roll construction to the production line",
    sceneBody: "Printer and applicator details determine more than roll size. Web direction, sensing, release, label orientation and packing identity all affect line use.",
    inputs: [
      { icon: Factory, title: "Printer or applicator", body: "Machine model, manual or automatic use, line speed and feed limitations." },
      { icon: ClipboardList, title: "Roll dimensions", body: "Core, maximum outside diameter, unwind direction, gap, liner and sensing marks." },
      { icon: Layers3, title: "Label construction", body: "Blank, direct thermal, thermal transfer or fully printed label requirements." },
      { icon: FileCheck2, title: "SKU and replenishment", body: "Quantities, version count, reorder pattern, shipping split and carton identity." },
    ],
  },
};

const orderSteps = [
  { number: "01", title: "Send the working brief", body: "Share the package, use conditions, size, quantity and artwork status already known." },
  { number: "02", title: "Review the construction", body: "Align facestock, adhesive, print protection and finishing with the application." },
  { number: "03", title: "Confirm artwork and sample", body: "Control SKU versions and use the appropriate proof or sample route before release." },
  { number: "04", title: "Approve roll and packing", body: "Confirm unwind, core, roll quantity, carton identity and delivery details." },
] as const;

const fallbackGallery = [
  { src: "/manus-storage/hero-labels-showcase_bfe5db00.webp", alt: "Printed label samples across bottles, jars and packaged products" },
  { src: "/manus-storage/product-hero-cosmetic.webp", alt: "Printed cosmetic labels on bottles and jars" },
  { src: "/manus-storage/product-hero-food.webp", alt: "Printed labels on food bottles, jars and packaging" },
  { src: "/manus-storage/product-hero-beverage.webp", alt: "Printed labels on beverage bottles" },
  { src: "/manus-storage/product-industrial-labels_6294141b.webp", alt: "Durable printed labels on industrial containers" },
  { src: "/manus-storage/factory-production-line_3b0322fe.webp", alt: "Printed roll labels running through label production equipment" },
] as const;

export default function CatalogHubPage({ path, icon: Icon }: Props) {
  const geoContent = catalogGeoContentByKey[path.key];
  const pageUrl = `https://inkolabels.com${path.href}`;
  const frame = hubFrames[path.key];
  const routeItems = path.items.filter((item) => item.href !== path.href);
  const featuredItems = routeItems.slice(0, 4);
  const additionalItems = routeItems.slice(featuredItems.length);
  const heroImageHref = path.href;
  const sceneImageHref = path.key === "rolls" ? path.href : routeItems.at(-1)?.href ?? heroImageHref;
  const projectReviewHref = `/contact?preset=custom-label-project&context=${encodeURIComponent(`${path.title} project review`)}&sourcePage=${encodeURIComponent(path.href)}#project-form`;
  const galleryImages = [...routeItems.map((item) => ({ src: getProductCardImage(item.href), alt: getProductCardImageAlt(item.href) })), ...fallbackGallery]
    .filter((item, index, items) => items.findIndex((candidate) => candidate.src === item.src) === index)
    .slice(0, 6);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://inkolabels.com" },
          { "@type": "ListItem", position: 2, name: "Products", item: "https://inkolabels.com/products" },
          { "@type": "ListItem", position: 3, name: path.shortTitle, item: pageUrl },
        ],
      },
      { "@type": "CollectionPage", "@id": `${pageUrl}#collection`, url: pageUrl, name: path.title, description: path.description, mainEntity: { "@id": `${pageUrl}#item-list` } },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#item-list`,
        name: path.title,
        numberOfItems: routeItems.length,
        itemListElement: routeItems.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.title, url: `https://inkolabels.com${item.href}` })),
      },
      {
        "@type": "FAQPage",
        mainEntity: geoContent.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section data-catalog-hub="reference-adapted" className="relative isolate min-h-[600px] overflow-hidden bg-[#0F2744] pt-24 text-white sm:pt-28">
        <Image src={getProductCardImage(heroImageHref)} alt={getProductCardImageAlt(heroImageHref)} fill priority className="-z-20 object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 -z-10 bg-[#07192b]/82" aria-hidden="true" />
        <div className="mx-auto flex min-h-[500px] max-w-7xl flex-col px-4 pb-14 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/75">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span>
            <Link href="/products" className="hover:text-white">Products</Link><span aria-hidden="true">/</span>
            <span className="text-white">{path.shortTitle}</span>
          </nav>
          <div className="my-auto max-w-3xl py-12">
            <div className="flex items-center gap-3 text-[#F1B94F]"><span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/10"><Icon className="h-5 w-5" aria-hidden="true" /></span><p className="text-xs font-bold uppercase tracking-[0.16em]">{frame.eyebrow}</p></div>
            <h1 className="mt-5 max-w-4xl font-display text-5xl font-black leading-[0.98] text-white sm:text-6xl lg:text-7xl">{path.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">{frame.heroLead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={projectReviewHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#2F6FED] px-6 py-3 font-bold text-white transition-colors hover:bg-[#245BC5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Get a quick quote <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <a href="#featured-routes" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white hover:text-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Browse products</a>
            </div>
          </div>
        </div>
      </section>

      <section data-catalog-nav="true" aria-label="Product category navigation" className="sticky top-16 z-20 border-b border-[#DCE3EA] bg-white/95 backdrop-blur lg:top-20">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8"><nav className="flex min-w-max items-center gap-4 text-sm font-semibold text-[#0F2744] sm:gap-6"><span className="hidden text-xs font-bold uppercase tracking-[0.14em] text-[#245BC5] sm:block">On this page</span><a href="#featured-routes" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">Featured</a><a href="#category-routes" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">More products</a><a href="#project-inputs" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">Project brief</a><a href="#category-faqs" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">FAQs</a></nav></div>
      </section>

      <section id="featured-routes" data-featured-routes="true" className="scroll-mt-24 bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Featured routes" title={frame.featuredTitle} body="Open a close starting point, then confirm the package and production details before approval." actionHref={projectReviewHref} actionLabel="Send your brief" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featuredItems.map((item) => <ProductCard key={item.href} item={item} compact />)}</div>
        </div>
      </section>

      <section data-value-banner="true" className="relative isolate overflow-hidden py-20 text-white sm:py-24">
        <Image src={getProductCardImage(routeItems[1]?.href ?? heroImageHref)} alt={getProductCardImageAlt(routeItems[1]?.href ?? heroImageHref)} fill className="-z-20 object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 -z-10 bg-[#0F2744]/78" aria-hidden="true" />
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"><h2 className="font-display text-4xl font-black leading-none sm:text-5xl">{frame.bannerTitle}</h2><p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-white/82">{frame.bannerBody}</p></div>
      </section>

      <section id="category-routes" data-catalog-route-grid="true" aria-label={`${path.title} routes`} className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="More category routes" title={`More ${path.title}`} body={path.description} actionHref={projectReviewHref} actionLabel="Discuss a specification" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">{additionalItems.map((item, index) => <ProductCard key={item.href} item={item} index={index + featuredItems.length} />)}</div>
        </div>
      </section>

      <section data-application-scenes="true" className="bg-[#F4F7FA] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <SceneImage href={heroImageHref} />
            <div className="max-w-xl lg:pl-8"><Eyebrow>Application review</Eyebrow><h2 className="mt-3 font-display text-4xl font-black leading-[1.02] text-[#0F2744] sm:text-5xl">{frame.sceneTitle}</h2><p className="mt-5 leading-7 text-[#536477]">{frame.sceneBody}</p><PrimaryLink href={projectReviewHref}>Send your application</PrimaryLink></div>
          </div>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="max-w-xl lg:pr-8"><Eyebrow>Production fit</Eyebrow><h2 className="mt-3 font-display text-4xl font-black leading-[1.02] text-[#0F2744] sm:text-5xl">Keep the approved brief connected to finished rolls</h2><p className="mt-5 leading-7 text-[#536477]">Artwork, construction and roll-format decisions should remain identifiable through converting, packing and repeat orders.</p><div className="mt-7 space-y-4">{["Control artwork and SKU versions against the approved matrix.", "Confirm critical material, exposure and roll requirements before release.", "Identify rolls and cartons for receiving, application and repeat ordering."].map((item) => <div key={item} className="flex items-start gap-3 text-sm font-semibold leading-6 text-[#0F2744]"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#245BC5]" aria-hidden="true" /><span>{item}</span></div>)}</div></div>
            <SceneImage href={sceneImageHref} />
          </div>
        </div>
      </section>

      <section id="project-inputs" data-project-inputs="true" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl"><Eyebrow>Project inputs</Eyebrow><h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">{frame.inputTitle}</h2><p className="mt-5 max-w-2xl leading-7 text-[#536477]">{frame.inputIntro}</p></div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-[#DCE3EA] bg-[#DCE3EA] sm:grid-cols-2 xl:grid-cols-4">{frame.inputs.map((item) => { const InputIcon = item.icon; return <article key={item.title} className="bg-[#F8FAFC] p-6"><span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#EAF0FF] text-[#245BC5]"><InputIcon className="h-5 w-5" aria-hidden="true" /></span><h3 className="mt-5 text-lg font-bold text-[#0F2744]">{item.title}</h3><p className="mt-3 text-sm leading-6 text-[#5A697A]">{item.body}</p></article>; })}</div>
        </div>
      </section>

      <section className="bg-[#2F6FED] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-8">
          <CatalogHubQuickQuote categoryTitle={path.title} sourcePage={path.href} />
          <div data-order-process="true" className="lg:pl-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">Order workflow</p><h2 className="mt-3 font-display text-4xl font-black leading-none text-white sm:text-5xl">How to start your label order</h2><ol className="mt-8 space-y-5">{orderSteps.map((step) => <li key={step.number} className="grid grid-cols-[42px_1fr] gap-4 border-b border-white/20 pb-5 last:border-b-0"><span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white text-xs font-black text-[#245BC5]">{step.number}</span><div><h3 className="font-bold text-white">{step.title}</h3><p className="mt-2 text-sm leading-6 text-white/78">{step.body}</p></div></li>)}</ol></div>
        </div>
      </section>

      <section data-selection-options="true" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center"><Eyebrow>Two ways to begin</Eyebrow><h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">Start with the evidence already available</h2></div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">{[
            { title: "Start from a catalog route", body: "Choose the closest product route and identify the details that still need confirmation.", href: routeItems[0]?.href ?? path.href, cta: "Open a product route" },
            { title: "Start from your package or sample", body: "Send a current label, container photo, machine details or incomplete brief for a focused review.", href: projectReviewHref, cta: "Get a project review" },
          ].map((option) => <article key={option.title} className="grid overflow-hidden rounded-lg border-2 border-[#2F6FED] sm:grid-cols-[0.9fr_1.1fr]"><div className="relative min-h-[240px] bg-[#E8EDF2]"><Image src={getProductCardImage(option.href)} alt={getProductCardImageAlt(option.href)} fill className="object-cover" sizes="(max-width: 640px) 100vw, 45vw" /></div><div className="flex flex-col justify-center p-6 sm:p-8"><h3 className="font-display text-3xl font-black leading-none text-[#0F2744]">{option.title}</h3><p className="mt-4 text-sm leading-6 text-[#5A697A]">{option.body}</p><Link href={option.href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#245BC5] hover:text-[#0F2744]">{option.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div></article>)}</div>
        </div>
      </section>

      <section data-project-gallery="true" className="bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Application gallery" title="Labels across packaging and production" actionHref={projectReviewHref} actionLabel="Send a reference image" /><div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-5">{galleryImages.map((image) => <figure key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#DCE3EA]"><Image src={image.src} alt={image.alt} fill className="object-cover transition-transform duration-500 hover:scale-[1.025] motion-reduce:transform-none" sizes="(max-width: 768px) 50vw, 33vw" /></figure>)}</div></div>
      </section>

      <section data-category-strengths="true" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start"><div><Eyebrow>Procurement clarity</Eyebrow><h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">Why use a specification-led category page?</h2><p className="mt-5 leading-7 text-[#536477]">It keeps the buyer&apos;s task, missing evidence and next action visible without treating a catalog name as final approval.</p></div><div className="grid gap-px overflow-hidden rounded-lg border border-[#DCE3EA] bg-[#DCE3EA] sm:grid-cols-2">{[
            { icon: PackageCheck, title: "Package-led review", body: "Container, contents and handling remain connected to the route." },
            { icon: ClipboardCheck, title: "Explicit review inputs", body: "Missing specifications are surfaced before material or roll approval." },
            { icon: ShieldCheck, title: "Conditional performance", body: "Durability claims stay tied to defined exposure and pass criteria." },
            { icon: ScanLine, title: "Machine-ready release", body: "Core, unwind, sensing and packing details remain visible through production." },
          ].map((item) => { const StrengthIcon = item.icon; return <article key={item.title} className="bg-[#F8FAFC] p-6"><StrengthIcon className="h-6 w-6 text-[#245BC5]" aria-hidden="true" /><h3 className="mt-5 text-lg font-bold text-[#0F2744]">{item.title}</h3><p className="mt-3 text-sm leading-6 text-[#5A697A]">{item.body}</p></article>; })}</div></div></div>
      </section>

      <CatalogGeoSections content={geoContent} />

      <section id="category-cta" className="scroll-mt-24 bg-[#2F6FED] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8"><div><h2 className="font-display text-3xl font-black text-white sm:text-4xl">Not sure which route fits?</h2><p className="mt-3 max-w-2xl leading-7 text-white">Send the package, environment, quantity, artwork status and roll requirements for a focused review.</p></div><div className="flex flex-wrap gap-3"><WhatsAppInquiryButton productName={path.title} label="WhatsApp Wendy" /><Link href={projectReviewHref} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-bold text-[#0F2744] transition-colors hover:bg-[#0F2744] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start the review <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div></div>
      </section>
    </>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">{children}</p>;
}

function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#2F6FED] px-6 py-3 font-bold text-white transition-colors hover:bg-[#0F2744]">{children}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>;
}

function SceneImage({ href }: { href: string }) {
  return <div className="relative aspect-[16/11] overflow-hidden rounded-lg bg-[#DCE3EA]"><Image src={getProductCardImage(href)} alt={getProductCardImageAlt(href)} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" /></div>;
}

function SectionHeading({ eyebrow, title, body, actionHref, actionLabel }: { eyebrow: string; title: string; body?: string; actionHref: string; actionLabel: string }) {
  return <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div className="max-w-3xl"><Eyebrow>{eyebrow}</Eyebrow><h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">{title}</h2>{body ? <p className="mt-4 max-w-2xl leading-7 text-[#536477]">{body}</p> : null}</div><Link href={actionHref} className="inline-flex items-center gap-2 font-bold text-[#245BC5] hover:text-[#0F2744]">{actionLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>;
}

function ProductCard({ item, index, compact = false }: { item: CatalogPath["items"][number]; index?: number; compact?: boolean }) {
  return <article data-route-href={item.href} className={`group flex h-full flex-col overflow-hidden rounded-lg ${compact ? "border border-[#DCE3EA] bg-white" : "bg-[#F4F7FA]"}`}><Link href={item.href} className="relative block aspect-[4/3] overflow-hidden bg-[#E8EDF2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245BC5]"><Image src={getProductCardImage(item.href)} alt={getProductCardImageAlt(item.href)} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none" sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" />{index !== undefined ? <span className="absolute left-4 top-4 inline-flex h-10 min-w-10 items-center justify-center rounded-md bg-white px-3 text-xs font-black text-[#0F2744] shadow-sm">{String(index + 1).padStart(2, "0")}</span> : null}</Link><div className={`flex flex-1 flex-col p-5 ${compact ? "" : "min-h-[210px]"}`}><h3 className={`${compact ? "text-lg" : "text-xl"} font-bold leading-snug text-[#0F2744]`}><Link href={item.href} className="hover:text-[#245BC5]">{item.title}</Link></h3><p className="mt-3 text-sm leading-6 text-[#5A697A]">{item.summary}</p><Link href={item.href} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-[#245BC5] hover:text-[#0F2744]">View route <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" /></Link></div></article>;
}
