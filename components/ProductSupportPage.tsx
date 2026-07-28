import type { Metadata } from "next";
import type { ComponentProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import FaqItem from "@/components/FaqItem";
import RelatedProductsSection from "@/components/RelatedProductsSection";
import TrackedLink from "@/components/TrackedLink";
import { catalogPaths } from "@/lib/label-catalog";
import { getProductCardImage, getProductCardImageAlt } from "@/lib/product-card-images";

export type SupportPageLink = {
  label: string;
  href: string;
};

export type ProductSupportConfig = {
  slug: string;
  title: string;
  titleSuffix?: string;
  metadataTitle?: string;
  description: string;
  intro: string;
  answer: string;
  image: string;
  imageAlt: string;
  audienceLine: string;
  heroSignals?: readonly { label: string; value: string }[];
  scenariosTitle: string;
  scenariosIntro?: string;
  scenarios: readonly { title: string; detail: string }[];
  riskMatrix?: {
    eyebrow: string;
    title: string;
    intro: string;
    rows: readonly { risk: string; cause: string; control: string }[];
  };
  reviewTitle: string;
  reviewIntro?: string;
  reviewItems: readonly string[];
  validation?: {
    title: string;
    intro: string;
    items: readonly { title: string; detail: string }[];
    evidenceNote: string;
  };
  processTitle: string;
  processItems: readonly { title: string; detail: string }[];
  faqs: readonly { q: string; a: string }[];
  relatedLinks: readonly SupportPageLink[];
  ctaHref: ComponentProps<typeof Link>["href"];
  ctaLabel: string;
  ctaNote: string;
  secondaryCtaLabel?: string;
  faqIntro?: string;
  finalHeading?: string;
  keywords?: readonly string[];
};

export function getProductSupportMetadata(config: ProductSupportConfig): Metadata {
  const title = config.titleSuffix ? `${config.title} ${config.titleSuffix}` : config.title;
  const metadataTitle = config.metadataTitle ?? title;

  return {
    title: config.metadataTitle ? { absolute: config.metadataTitle } : title,
    description: config.description,
    keywords: config.keywords ? [...config.keywords] : undefined,
    alternates: {
      canonical: `https://inkolabels.com/products/${config.slug}`,
    },
    openGraph: {
      title: metadataTitle,
      description: config.description,
      url: `https://inkolabels.com/products/${config.slug}`,
      type: "article",
      images: [
        {
          url: `https://inkolabels.com${config.image}`,
          width: 2560,
          height: 1440,
          alt: config.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metadataTitle,
      description: config.description,
      images: [`https://inkolabels.com${config.image}`],
    },
  };
}

export default function ProductSupportPage({ config }: { config: ProductSupportConfig }) {
  const productHref = `/products/${config.slug}`;
  const ownerPath = catalogPaths.find((path) => path.items.some((item) => item.href === productHref));
  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "Products", item: "https://inkolabels.com/products" },
    ...(ownerPath
      ? [{ "@type": "ListItem", position: 2, name: ownerPath.shortTitle, item: `https://inkolabels.com${ownerPath.href}` }]
      : []),
    {
      "@type": "ListItem",
      position: ownerPath ? 3 : 2,
      name: config.title,
      item: `https://inkolabels.com/products/${config.slug}`,
    },
  ];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
      {
        "@type": "Product",
        name: config.title,
        description: config.description,
        image: `https://inkolabels.com${config.image}`,
        url: `https://inkolabels.com/products/${config.slug}`,
        category: "Custom printed pressure-sensitive labels",
        brand: { "@type": "Brand", name: "INKO Custom Labels" },
      },
      {
        "@type": "FAQPage",
        mainEntity: config.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="overflow-hidden bg-[#0F2744] pt-28 text-white lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 pb-6 text-sm text-white/50">
            <Link href="/products" className="transition-colors hover:text-[#E8A020]">Products</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            {ownerPath ? (
              <>
                <Link href={ownerPath.href} className="transition-colors hover:text-[#E8A020]">{ownerPath.shortTitle}</Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            ) : null}
            <span className="text-white/80">{config.title}</span>
          </nav>

          <div className="grid items-end gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <div className="pb-14 lg:pb-20">
              <h1 className="max-w-3xl font-display text-4xl font-black leading-[0.96] text-white sm:text-5xl lg:text-6xl">
                {config.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
                {config.intro}
              </p>
              <div className="flex flex-col">
                {config.heroSignals ? (
                  <dl className="order-2 mt-7 grid overflow-hidden rounded-lg border border-white/15 bg-white/15 sm:order-1 sm:grid-cols-3">
                    {config.heroSignals.map((signal) => (
                      <div key={signal.label} className="border-b border-white/15 bg-[#133154] px-4 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                        <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8A020]">{signal.label}</dt>
                        <dd className="mt-2 text-sm leading-5 text-white/80">{signal.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                <div className="order-1 mt-8 flex flex-col gap-3 sm:order-2 sm:flex-row">
                  <TrackedLink href={config.ctaHref} eventName="cta_clicked" eventProperties={{ page_id: config.slug, source_page: productHref, cta_location: "hero_primary", cta_label: config.ctaLabel, preset: config.slug }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-[#E8A020] px-6 py-3 text-sm font-bold uppercase text-[#0F2744] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    {config.ctaLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </TrackedLink>
                  <TrackedLink href="#review" eventName="cta_clicked" eventProperties={{ page_id: config.slug, source_page: productHref, cta_location: "hero_secondary", cta_label: config.secondaryCtaLabel ?? "Review required inputs", preset: config.slug }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded border border-white/35 px-6 py-3 text-sm font-bold uppercase text-white transition-colors hover:border-white hover:bg-white hover:text-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    {config.secondaryCtaLabel ?? "Review required inputs"} <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </TrackedLink>
                </div>
              </div>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-white/50">{config.audienceLine}</p>
            </div>

            <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[520px]">
              <Image
                src={config.image}
                alt={config.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E8A020] py-8">
        <div className="mx-auto max-w-5xl px-4 text-center text-lg font-medium leading-8 text-[#0F2744] sm:px-6 lg:px-8">
          {config.answer}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-[0.74fr_1.26fr] lg:items-end">
            <h2 className="font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">{config.scenariosTitle}</h2>
            <p className="max-w-2xl leading-7 text-gray-600 lg:justify-self-end">{config.scenariosIntro ?? "Use these scenarios to identify the packaging or workflow risk. The recommendation still depends on the exact container, contents, environment and pass criteria."}</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {config.scenarios.map((scenario) => (
              <article key={scenario.title} className="rounded-lg border border-gray-200 bg-gray-50 p-5">
                <h3 className="font-bold leading-6 text-[#0F2744]">{scenario.title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{scenario.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {config.riskMatrix ? (
        <section className="border-y border-gray-200 bg-gray-50 py-16 sm:py-20" aria-labelledby="risk-matrix-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B8730C]">{config.riskMatrix.eyebrow}</p>
                <h2 id="risk-matrix-heading" className="mt-3 font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">{config.riskMatrix.title}</h2>
              </div>
              <p className="max-w-2xl leading-7 text-gray-600 lg:justify-self-end">{config.riskMatrix.intro}</p>
            </div>

            <div className="mt-10 hidden overflow-hidden rounded-lg border border-gray-200 bg-white md:block">
              <table className="w-full border-collapse text-left">
                <thead className="bg-[#0F2744] text-white">
                  <tr>
                    <th scope="col" className="w-[25%] px-6 py-4 text-xs font-bold uppercase">Visible failure</th>
                    <th scope="col" className="w-[34%] px-6 py-4 text-xs font-bold uppercase">What may be missing</th>
                    <th scope="col" className="px-6 py-4 text-xs font-bold uppercase">Control to define</th>
                  </tr>
                </thead>
                <tbody>
                  {config.riskMatrix.rows.map((row) => (
                    <tr key={row.risk} className="border-t border-gray-200 first:border-t-0">
                      <th scope="row" className="px-6 py-5 align-top font-bold text-[#0F2744]">{row.risk}</th>
                      <td className="px-6 py-5 align-top text-sm leading-6 text-gray-600">{row.cause}</td>
                      <td className="px-6 py-5 align-top text-sm leading-6 text-gray-600">{row.control}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 space-y-4 md:hidden">
              {config.riskMatrix.rows.map((row) => (
                <article key={row.risk} className="rounded-lg border border-gray-200 bg-white p-5">
                  <h3 className="font-bold text-[#0F2744]">{row.risk}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600"><strong className="text-[#0F2744]">What may be missing:</strong> {row.cause}</p>
                  <p className="mt-3 border-t border-gray-100 pt-3 text-sm leading-6 text-gray-600"><strong className="text-[#0F2744]">Control:</strong> {row.control}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="review" className="border-y border-gray-200 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">{config.reviewTitle}</h2>
            <p className="mt-5 leading-7 text-gray-600">{config.reviewIntro ?? "The fastest way to lose time is to request a performance answer without the exposure details that define success or failure. A useful first review starts with the facts below."}</p>
          </div>
          <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
            {config.reviewItems.map((item) => (
              <div key={item} className="flex items-start gap-3 px-5 py-4 sm:px-6">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E8A020]" />
                <span className="text-sm leading-6 text-[#0F2744]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {config.validation ? (
        <section className="bg-[#0F2744] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
              <h2 className="font-display text-3xl font-black leading-tight sm:text-4xl">{config.validation.title}</h2>
              <p className="max-w-2xl leading-7 text-white/70 lg:justify-self-end">{config.validation.intro}</p>
            </div>
            <ol className="mt-10 grid border border-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {config.validation.items.map((item, index) => (
                <li key={item.title} className="border-b border-white/15 p-5 last:border-b-0 sm:border-r sm:[&:nth-child(2)]:border-r-0 sm:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:[&:nth-child(2)]:border-r lg:last:border-r-0">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E8A020]">Stage {index + 1}</span>
                  <h3 className="mt-3 font-display text-2xl font-black">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">{item.detail}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-l-2 border-[#E8A020] pl-4 text-sm leading-6 text-white/65">{config.validation.evidenceNote}</p>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-black text-[#0F2744] sm:text-4xl">{config.processTitle}</h2>
          <ol className="mt-10 grid gap-8 border-t border-gray-200 pt-8 md:grid-cols-3">
            {config.processItems.map((item, index) => (
              <li key={item.title}>
                <span className="font-display text-3xl font-black text-[#E8A020]">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-[#0F2744]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.68fr_1.32fr] lg:gap-16 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black text-[#0F2744] sm:text-4xl">Frequently asked questions</h2>
            <p className="mt-5 leading-7 text-gray-600">{config.faqIntro ?? "These answers explain the decision path, not a universal promise. Critical projects should always be confirmed on the actual pack under defined conditions."}</p>
            <div className="mt-8 space-y-3 text-sm">
              {config.relatedLinks.map((link) => (
                <Link key={link.href} href={link.href} className="flex items-center gap-2 font-bold text-[#0F2744] hover:text-[#B8730C]">
                  <ChevronRight className="h-4 w-4 text-[#E8A020]" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white px-5 sm:px-7">
            {config.faqs.map((faq) => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      <RelatedProductsSection
        eyebrow="Related product paths"
        title="Compare the Next Label Option"
        items={config.relatedLinks.map((link) => ({
          href: link.href,
          title: link.label,
          description: "Review the application, construction and production inputs that change this label choice.",
          image: getProductCardImage(String(link.href)),
          imageAlt: getProductCardImageAlt(String(link.href)),
        }))}
        viewAllHref="/products"
        viewAllLabel="View all product paths"
      />

      <section className="bg-[#0F2744] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black leading-tight sm:text-4xl">{config.finalHeading ?? "Send the project facts that change the answer"}</h2>
            <p className="mt-3 max-w-2xl leading-7 text-white/70">{config.ctaNote}</p>
          </div>
          <TrackedLink href={config.ctaHref} eventName="cta_clicked" eventProperties={{ page_id: config.slug, source_page: productHref, cta_location: "final", cta_label: config.ctaLabel, preset: config.slug }} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded bg-[#E8A020] px-7 py-3 text-sm font-bold uppercase text-[#0F2744] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            {config.ctaLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TrackedLink>
        </div>
      </section>
    </>
  );
}
