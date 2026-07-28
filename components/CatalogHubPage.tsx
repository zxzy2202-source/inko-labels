import type { LucideIcon } from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CatalogGeoSections from "@/components/CatalogGeoSections";
import { catalogGeoContentByKey } from "@/lib/catalog-geo-content";
import type { CatalogPath } from "@/lib/label-catalog";
import { getProductCardImage, getProductCardImageAlt } from "@/lib/product-card-images";

type Props = {
  path: CatalogPath;
  icon: LucideIcon;
};

export default function CatalogHubPage({ path, icon: Icon }: Props) {
  const geoContent = catalogGeoContentByKey[path.key];
  const pageUrl = `https://inkolabels.com${path.href}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Products", item: "https://inkolabels.com/products" },
          { "@type": "ListItem", position: 2, name: path.shortTitle, item: pageUrl },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: path.title,
        description: path.description,
        mainEntity: { "@id": `${pageUrl}#item-list` },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#item-list`,
        name: path.title,
        numberOfItems: path.items.length,
        itemListElement: path.items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          url: `https://inkolabels.com${item.href}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: geoContent.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="bg-[#0F2744] pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-white/55">
            <Link href="/products" className="hover:text-[#E8A020]">Products</Link>
            <span>/</span>
            <span className="text-white">{path.shortTitle}</span>
          </nav>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_360px]">
            <div>
              <Icon className="mb-6 h-10 w-10 text-[#E8A020]" aria-hidden="true" />
              <h1 className="max-w-4xl font-display text-5xl font-black uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl">
                {path.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{path.description}</p>
            </div>
            <div className="border-l border-white/20 pl-6 text-white/80">
              <p className="text-sm leading-6">{path.prompt}</p>
              <Link href="/contact" className="mt-5 inline-flex items-center gap-2 font-bold text-[#E8A020] hover:text-white">
                Review my project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <h2 className="font-display text-4xl font-black uppercase text-[#0F2744]">Choose the closest buying task</h2>
            <p className="mt-3 text-gray-600">Each route starts with candidate constructions. Final material, adhesive and process choices are confirmed against the actual package and use conditions.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {path.items.map((item, index) => (
              <Link key={item.href} href={item.href} className="group overflow-hidden rounded-lg border border-gray-200 bg-white transition-all hover:-translate-y-1 hover:border-[#E8A020] hover:shadow-[0_18px_44px_rgba(15,39,68,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8A020] motion-reduce:transform-none">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image src={getProductCardImage(item.href)} alt={getProductCardImageAlt(item.href)} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </div>
                <div className="flex min-h-[245px] flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-xl font-black text-[#E8A020]">{String(index + 1).padStart(2, "0")}</span>
                    <ArrowRight className="mt-1 h-5 w-5 text-[#0F2744] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-bold text-[#0F2744] group-hover:text-[#B8730C]">{item.title}</h2>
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
      </section>

      <CatalogGeoSections content={geoContent} />

      <section className="bg-[#E8A020] py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black uppercase text-[#0F2744]">Not sure which route fits?</h2>
            <p className="mt-2 max-w-2xl text-[#0F2744]/75">Send the container, environment, quantity, artwork status and roll requirements. We will identify the missing specifications first.</p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 bg-[#0F2744] px-6 py-3 font-bold text-white transition-colors hover:bg-white hover:text-[#0F2744]">
            Start a specification review <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
