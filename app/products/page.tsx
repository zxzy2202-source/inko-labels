import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Box, CheckCircle2 } from "lucide-react";
import CatalogGeoSections from "@/components/CatalogGeoSections";
import { productsGeoContent } from "@/lib/catalog-geo-content";
import { catalogPaths, priorityApplications } from "@/lib/label-catalog";
import { getProductCardImage, getProductCardImageAlt } from "@/lib/product-card-images";

export const metadata: Metadata = {
  title: "Custom Labels by Industry, Material, Performance and Roll Format",
  description: "Find custom labels by packaging industry, facestock, exposure condition or roll format, then confirm the construction against your actual application.",
  keywords: ["custom labels", "product labels", "label materials", "performance labels", "custom roll labels"],
  alternates: { canonical: "https://inkolabels.com/products" },
};

const selectionRows = [
  ["You know the packaged product", "Start by industry", "Package, contents, storage and application method", "/products/by-industry"],
  ["You are comparing facestocks", "Start by material", "Container surface, moisture, appearance and finish", "/products/materials"],
  ["You are solving a failure risk", "Start by performance", "Exposure medium, temperature, time and pass criteria", "/products/performance"],
  ["You need labels for a line or printer", "Start by roll format", "Core, OD, unwind, liner, gap, sensor and line speed", "/products/roll-labels"],
];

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

      <section className="bg-[#0F2744] pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/55">
            <Link href="/" className="hover:text-[#E8A020]">Home</Link> <span className="px-2">/</span> <span className="text-white">Products</span>
          </nav>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_360px]">
            <div>
              <h1 className="max-w-5xl font-display text-5xl font-black uppercase leading-[0.95] text-white sm:text-7xl">
                Find the Right Custom Label Path
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                Start with your industry, material question, performance risk or roll requirement. The final facestock, adhesive and process are confirmed against the real package and use conditions.
              </p>
            </div>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#E8A020] px-6 py-4 font-bold text-[#0F2744] transition-colors hover:bg-white">
              Review my application <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <h2 className="font-display text-4xl font-black uppercase text-[#0F2744]">Four ways to enter the catalog</h2>
            <p className="mt-3 text-gray-600">Each hub owns one buying intent and routes to focused application pages without duplicating the same generic product copy.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {catalogPaths.map((path) => (
              <Link key={path.key} href={path.href} className="group grid overflow-hidden rounded-lg border border-gray-200 bg-white transition-all hover:-translate-y-1 hover:border-[#E8A020] hover:shadow-[0_18px_44px_rgba(15,39,68,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8A020] motion-reduce:transform-none sm:grid-cols-[0.82fr_1.18fr]">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 sm:aspect-auto">
                  <Image src={getProductCardImage(path.href)} alt={getProductCardImageAlt(path.href)} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none" sizes="(max-width: 640px) 100vw, 40vw" />
                </div>
                <div className="flex min-h-[250px] flex-col p-6">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#B8730C]">{path.items.length} routes</span>
                  <h2 className="mt-4 font-display text-3xl font-black uppercase text-[#0F2744] group-hover:text-[#B8730C]">{path.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{path.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#0F2744]">Open this path <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <div className="max-w-3xl">
              <h2 className="font-display text-4xl font-black uppercase leading-none text-[#0F2744]">Common high-intent starting points</h2>
              <p className="mt-5 leading-7 text-gray-600">Use these routes when the buyer already knows the application or the production issue that needs to be solved.</p>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {priorityApplications.map((item, index) => (
                <Link key={item.href} href={item.href} className="group overflow-hidden rounded-lg border border-gray-200 bg-white transition-all hover:-translate-y-1 hover:border-[#E8A020] hover:shadow-[0_18px_44px_rgba(15,39,68,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8A020] motion-reduce:transform-none">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    <Image src={getProductCardImage(item.href)} alt={getProductCardImageAlt(item.href)} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none" sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" />
                  </div>
                  <div className="flex min-h-[230px] flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-display text-xl font-black text-[#E8A020]">{String(index + 1).padStart(2, "0")}</span>
                      <ArrowRight className="mt-1 h-5 w-5 text-[#0F2744] transition-transform group-hover:translate-x-1" />
                    </div>
                    <h3 className="mt-4 font-bold text-[#0F2744] group-hover:text-[#B8730C]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{item.summary}</p>
                    <div className="mt-auto flex items-start gap-2 border-t border-gray-200 pt-4 text-xs leading-5 text-gray-500">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A020]" aria-hidden="true" />
                      <span>{item.review}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex items-start gap-4">
            <Box className="mt-1 h-8 w-8 shrink-0 text-[#E8A020]" />
            <div>
              <h2 className="font-display text-4xl font-black uppercase text-[#0F2744]">Which route should I use?</h2>
              <p className="mt-2 text-gray-600">Choose the row that best describes what your team already knows.</p>
            </div>
          </div>
          <div className="divide-y divide-gray-200 border-y border-gray-200 sm:hidden">
            {selectionRows.map(([known, route, prepare, href]) => (
              <Link key={route} href={href} className="block py-5">
                <p className="text-xs font-bold uppercase text-[#B8730C]">{route}</p>
                <h3 className="mt-2 font-bold text-[#0F2744]">{known}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">Prepare: {prepare}</p>
              </Link>
            ))}
          </div>
          <div className="hidden overflow-x-auto border-y border-gray-200 sm:block">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-[#0F2744] text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold">What you know</th>
                  <th className="px-5 py-4 font-semibold">Best route</th>
                  <th className="px-5 py-4 font-semibold">Information to prepare</th>
                  <th className="px-5 py-4"><span className="sr-only">Open</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {selectionRows.map(([known, route, prepare, href]) => (
                  <tr key={route} className="hover:bg-gray-50">
                    <td className="px-5 py-5 font-medium text-[#0F2744]">{known}</td>
                    <td className="px-5 py-5 text-gray-700">{route}</td>
                    <td className="px-5 py-5 text-gray-600">{prepare}</td>
                    <td className="px-5 py-5 text-right"><Link href={href} aria-label={`Open ${route}`} className="inline-flex text-[#B8730C] hover:text-[#0F2744]"><ArrowRight className="h-5 w-5" /></Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CatalogGeoSections content={productsGeoContent} />

      <section className="bg-[#E8A020] py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black uppercase text-[#0F2744]">Need a construction recommendation?</h2>
            <p className="mt-2 max-w-2xl text-[#0F2744]/75">Send the package, contents, environment, quantity, artwork status and roll requirements. Critical performance should be confirmed under defined conditions.</p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 bg-[#0F2744] px-6 py-3.5 font-bold text-white transition-colors hover:bg-white hover:text-[#0F2744]">
            Start the review <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
