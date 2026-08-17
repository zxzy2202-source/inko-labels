import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Factory,
  FileCheck2,
  Layers3,
  PackageCheck,
  ScanLine,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import CatalogGeoSections from "@/components/CatalogGeoSections";
import HomeLatestArticles from "@/components/HomeLatestArticles";
import { productsGeoContent } from "@/lib/catalog-geo-content";
import { catalogPaths, priorityApplications } from "@/lib/label-catalog";
import { getProductCardImage, getProductCardImageAlt } from "@/lib/product-card-images";

export const metadata: Metadata = {
  title: "Custom Labels by Industry, Material, Performance and Roll Format",
  description: "Find custom labels by packaging industry, facestock, exposure condition or roll format, then confirm the construction against your actual application.",
  keywords: ["custom labels", "product labels", "label materials", "performance labels", "custom roll labels"],
  alternates: { canonical: "https://inkolabels.com/products" },
};

const projectReviewHref = "/contact?preset=custom-label-project&context=Product%20catalog%20review&sourcePage=%2Fproducts#project-form";

const categoryFrames: Array<{ number: string; label: string; icon: LucideIcon }> = [
  { number: "01", label: "Package-led", icon: PackageCheck },
  { number: "02", label: "Material-led", icon: Layers3 },
  { number: "03", label: "Risk-led", icon: ShieldCheck },
  { number: "04", label: "Line-led", icon: ScanLine },
];

const briefInputs = [
  { title: "Package surface", description: "Glass, PET, HDPE, flexible film, coated board or another application surface.", icon: PackageCheck },
  { title: "Application method", description: "Hand-applied, printer-fed or automatically dispensed on a production line.", icon: Factory },
  { title: "Artwork / SKU status", description: "Finished files, version count, variable data and the approval owner.", icon: FileCheck2 },
  { title: "Roll format", description: "Core, maximum roll diameter, unwind, gap, liner and sensing requirements.", icon: ScanLine },
] as const;

const orderSteps = [
  { step: "01", title: "Choose a category", description: "Start with the route that best matches what your team already knows about the package or production task." },
  { step: "02", title: "Share the working brief", description: "Send dimensions, package surface, use conditions, quantity, artwork status and application method." },
  { step: "03", title: "Review construction fit", description: "Align facestock, adhesive, finish and roll setup with the actual package and operating conditions." },
  { step: "04", title: "Approve production details", description: "Confirm artwork versions, critical specifications, roll direction and packing identity before release." },
] as const;

const productionChecks = [
  "Artwork files and SKU versions are controlled against the approved matrix.",
  "Material, adhesive and finish choices are tied to the stated application conditions.",
  "Core, unwind, roll diameter and packing identity are confirmed before converting.",
] as const;

const latestPrograms = priorityApplications.slice(0, 4);
const popularPrograms = priorityApplications.slice(4, 8);
const productsUrl = "https://inkolabels.com/products";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://inkolabels.com" },
        { "@type": "ListItem", position: 2, name: "Products", item: productsUrl },
      ],
    },
    {
      "@type": "CollectionPage",
      "@id": `${productsUrl}#collection`,
      url: productsUrl,
      name: "Custom Labels by Industry, Material, Performance and Roll Format",
      description: "Find custom labels by packaging industry, facestock, exposure condition or roll format, then confirm the construction against the actual application.",
      mainEntity: { "@id": `${productsUrl}#item-list` },
    },
    {
      "@type": "ItemList",
      "@id": `${productsUrl}#item-list`,
      name: "Custom label catalog paths",
      numberOfItems: catalogPaths.length,
      itemListElement: catalogPaths.map((path, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: path.title,
        url: `https://inkolabels.com${path.href}`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: productsGeoContent.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function ProductsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section data-catalog-hero="reference-adapted" className="relative isolate min-h-[620px] overflow-hidden bg-[#0F2744] pt-24 text-white sm:pt-28">
        <Image src="/manus-storage/hero-labels-showcase_bfe5db00.webp" alt="Printed custom labels across bottles, jars and packaged products" fill priority className="-z-20 object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 -z-10 bg-[#07192b]/75" aria-hidden="true" />
        <div className="mx-auto flex min-h-[520px] max-w-7xl flex-col px-4 pb-16 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <span className="px-2" aria-hidden="true">/</span>
            <span className="text-white">Products</span>
          </nav>
          <div className="my-auto max-w-3xl py-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F1B94F]">Custom label catalog</p>
            <h1 className="mt-5 font-display text-5xl font-black leading-[0.98] text-white sm:text-6xl lg:text-7xl">Labels built around your packaging brief</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">Explore label programs by application, material, performance requirement or roll format, then confirm the construction against the package and production method.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={projectReviewHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#2F6FED] px-6 py-3 font-bold text-white transition-colors hover:bg-[#245bc5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Get a project review <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link href="#category-paths" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white hover:text-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Browse categories</Link>
            </div>
          </div>
        </div>
      </section>

      <section data-catalog-nav="true" aria-label="Product catalog navigation" className="sticky top-16 z-20 border-b border-[#DCE3EA] bg-white/95 backdrop-blur lg:top-20">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex min-w-max items-center gap-4 text-sm font-semibold text-[#0F2744] sm:gap-6">
            <span className="hidden text-xs font-bold uppercase tracking-[0.14em] text-[#245BC5] sm:block">On this page</span>
            <a href="#latest-programs" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">Featured</a>
            <a href="#category-paths" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">Categories</a>
            <a href="#order-process" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">Order</a>
            <a href="#category-faqs" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">FAQs</a>
            <a href="#inquiry-band" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">Quote</a>
          </nav>
        </div>
      </section>

      <section id="latest-programs" data-latest-programs="true" className="scroll-mt-24 bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">Featured routes</p>
              <h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">Latest label programs</h2>
              <p className="mt-4 max-w-2xl leading-7 text-[#536477]">Start with a common packaging or supply program when the application is already clear.</p>
            </div>
            <Link href={projectReviewHref} className="inline-flex items-center gap-2 font-bold text-[#245BC5] hover:text-[#0F2744]">Send your requirements <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latestPrograms.map((item) => (
              <article key={item.href} className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#DCE3EA] bg-white">
                <Link href={item.href} className="relative block aspect-[4/3] overflow-hidden bg-[#E8EDF2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6FED]">
                  <Image src={getProductCardImage(item.href)} alt={getProductCardImageAlt(item.href)} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold leading-snug text-[#0F2744]"><Link href={item.href} className="hover:text-[#2F6FED]">{item.title}</Link></h3>
                  <p className="mt-3 text-sm leading-6 text-[#5A697A]">{item.summary}</p>
                  <Link href={item.href} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-[#245BC5] hover:text-[#0F2744]">View program <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-8">
          <div className="relative aspect-[16/11] overflow-hidden rounded-lg bg-[#E8EDF2]">
            <Image src="/manus-storage/product-cosmetic-labels_3696937e.webp" alt="Custom printed labels applied to different packaging formats" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 52vw" />
          </div>
          <div className="max-w-xl lg:pl-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">One catalog, four ways in</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.02] text-[#0F2744] sm:text-5xl">Custom labels for the way your team specifies packaging</h2>
            <p className="mt-5 leading-7 text-[#536477]">A useful starting point depends on the project. Choose by packaged product, compare materials, define a performance risk or begin with printer and applicator requirements.</p>
            <div className="mt-7 space-y-4">
              {["Package and use conditions guide the construction.", "Material names are not treated as performance guarantees.", "Critical requirements stay visible through artwork and roll review."].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm font-semibold leading-6 text-[#0F2744]"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#245BC5]" aria-hidden="true" /><span>{item}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="category-paths" data-category-paths="true" aria-label="Product category paths" className="bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">Browse the catalog</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">Popular custom label categories</h2>
            <p className="mt-4 leading-7 text-[#536477]">Open the path that matches the information already available in your brief.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {catalogPaths.map((path, index) => {
              const frame = categoryFrames[index];
              const Icon = frame.icon;
              return (
                <article key={path.key} className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#DCE3EA] bg-white">
                  <Link href={path.href} className="relative block aspect-[5/4] overflow-hidden bg-[#E8EDF2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6FED]">
                    <Image src={getProductCardImage(path.href)} alt={getProductCardImageAlt(path.href)} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw" />
                    <span className="absolute left-4 top-4 inline-flex h-10 min-w-10 items-center justify-center rounded-md bg-white px-3 text-xs font-black text-[#0F2744] shadow-sm">{frame.number}</span>
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-3 text-[#245BC5]"><Icon className="h-5 w-5" aria-hidden="true" /><span className="text-[10px] font-bold uppercase tracking-[0.14em]">{frame.label}</span></div>
                    <h3 className="mt-5 text-xl font-bold leading-snug text-[#0F2744]">{path.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#5A697A]">{path.description}</p>
                    <div className="mt-auto pt-6">
                      <p className="text-xs font-semibold text-[#5A697A]">{path.items.length} catalog routes</p>
                      <Link href={path.href} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#245BC5] hover:text-[#0F2744]">Explore category <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section data-requirement-review="true" className="bg-[#2F6FED] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-8">
          <div className="max-w-lg">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">Custom to the working brief</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.02] text-white sm:text-5xl">Match the label to your requirements</h2>
            <p className="mt-5 leading-7 text-white">Four inputs help narrow the route before material, adhesive, finish and roll details are reviewed.</p>
            <Link href={projectReviewHref} className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-bold text-[#0F2744] transition-colors hover:bg-[#0F2744] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start a project review <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="rounded-lg bg-white px-6 py-2 text-[#0F2744] sm:px-8">
            {briefInputs.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="grid gap-3 border-b border-[#DCE3EA] py-5 last:border-b-0 sm:grid-cols-[44px_180px_1fr] sm:items-start">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#EAF0FF] text-[#245BC5]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm leading-6 text-[#5A697A]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">Specialty applications</p>
              <h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">More label programs to explore</h2>
            </div>
            <Link href="#category-paths" className="inline-flex items-center gap-2 font-bold text-[#245BC5] hover:text-[#0F2744]">View all catalog paths <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularPrograms.map((item) => (
              <article key={item.href} className="group flex h-full flex-col border-t-4 border-[#2F6FED] bg-[#F4F7FA] p-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#E8EDF2]">
                  <Image src={getProductCardImage(item.href)} alt={getProductCardImageAlt(item.href)} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug text-[#0F2744]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5A697A]">{item.summary}</p>
                <Link href={item.href} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-[#245BC5] hover:text-[#0F2744]">View details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="order-process" data-order-process="true" className="scroll-mt-24 bg-[#0F2744] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F1B94F]">Order workflow</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-none text-white sm:text-5xl">How to start your label order</h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/70">Move from a suitable catalog route to a reviewed construction and controlled production brief.</p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {orderSteps.map((item, index) => (
              <li key={item.step} className="relative border-t border-white/20 pt-6">
                {index < orderSteps.length - 1 && <ArrowRight className="absolute -right-5 top-5 hidden h-4 w-4 text-[#F1B94F] lg:block" aria-hidden="true" />}
                <span className="text-3xl font-black text-[#F1B94F]">{item.step}</span>
                <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/68">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-8">
          <div className="relative aspect-[16/11] overflow-hidden rounded-lg bg-[#DCE3EA]">
            <Image src="/manus-storage/factory-production-line_3b0322fe.webp" alt="Printed roll labels moving through label production equipment" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 52vw" />
          </div>
          <div className="max-w-xl lg:pl-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">Production and packing</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.02] text-[#0F2744] sm:text-5xl">Keep approved details connected to the finished rolls</h2>
            <p className="mt-5 leading-7 text-[#536477]">The final release should connect artwork, construction and roll-format decisions to the way labels will be received and applied.</p>
            <div className="mt-7 space-y-5">
              {productionChecks.map((item) => (
                <div key={item} className="flex items-start gap-3 border-b border-[#DCE3EA] pb-5 text-sm font-semibold leading-6 text-[#0F2744] last:border-b-0"><ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6FED]" aria-hidden="true" /><span>{item}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CatalogGeoSections content={productsGeoContent} />
      <HomeLatestArticles />

      <section id="inquiry-band" data-inquiry-band="true" className="scroll-mt-24 bg-[#2F6FED] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black text-white sm:text-4xl">Need help choosing the right label route?</h2>
            <p className="mt-3 max-w-2xl leading-7 text-white">Send the package, contents, environment, quantity, artwork status and roll requirements for a focused review.</p>
          </div>
          <Link href={projectReviewHref} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-bold text-[#0F2744] transition-colors hover:bg-[#0F2744] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start the review <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
