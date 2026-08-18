import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Layers3,
  Package,
  PackageCheck,
  ScanLine,
  Settings2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import WhatsAppInquiryButton from "@/components/WhatsAppInquiryButton";
import { getTranslations, type Translations } from "@/lib/i18n";
import { getProductCardImage } from "@/lib/product-card-images";
import { localizedProductCatalogCopy, type LocalizedCatalogLocale } from "@/lib/localized-product-catalog";
import { localizedProductCatalogUi } from "@/lib/localized-product-catalog-ui";
import { getProductHref } from "@/lib/localized-routes";

type LabelKey = keyof Translations["nav"]["navItems"];

type ProductDefinition = {
  href: string;
  imageKey: string;
  labelKey: LabelKey;
};

const industryProducts: ProductDefinition[] = [
  { href: "/products/cosmetic-labels", imageKey: "cosmetic-labels", labelKey: "cosmeticLabels" },
  { href: "/products/essential-oil-labels", imageKey: "essential-oil-labels", labelKey: "essentialOilLabels" },
  { href: "/products/food-packaging-labels", imageKey: "food-packaging-labels", labelKey: "foodLabels" },
  { href: "/products/beverage-bottle-labels", imageKey: "beverage-bottle-labels", labelKey: "beverageLabels" },
  { href: "/products/supplement-labels", imageKey: "supplement-labels", labelKey: "supplementLabels" },
  { href: "/products/pet-product-labels", imageKey: "pet-product-labels", labelKey: "petFoodLabels" },
  { href: "/products/household-cleaning-labels", imageKey: "household-cleaning-labels", labelKey: "householdLabels" },
  { href: "/products/industrial-chemical-labels", imageKey: "industrial-chemical-labels", labelKey: "industrialLabels" },
  { href: "/products/automotive-lubricant-labels", imageKey: "automotive-lubricant-labels", labelKey: "automotiveLabels" },
];

const materialProducts: ProductDefinition[] = [
  { href: "/products/paper-labels", imageKey: "paper-labels", labelKey: "paperLabels" },
  { href: "/products/white-bopp-labels", imageKey: "white-bopp-labels", labelKey: "boppLabels" },
  { href: "/products/clear-bopp-labels", imageKey: "clear-bopp-labels", labelKey: "clearLabels" },
  { href: "/products/metallic-specialty-labels", imageKey: "metallic-specialty-labels", labelKey: "metallicLabels" },
  { href: "/products/kraft-paper-labels", imageKey: "kraft-paper-labels", labelKey: "kraftLabels" },
  { href: "/products/waterproof-condensation-resistant-labels", imageKey: "waterproof-condensation-resistant-labels", labelKey: "waterprofLabels" },
  { href: "/products/freezer-labels", imageKey: "freezer-labels", labelKey: "freezerLabels" },
  { href: "/products/chemical-resistant-labels", imageKey: "chemical-resistant-labels", labelKey: "chemicalLabels" },
];

const briefIcons = [Package, Droplets, Layers3, Settings2];
const pathIcons: LucideIcon[] = [PackageCheck, Layers3, ShieldCheck, ScanLine];

function ProductCard({ product, label, description, tag, viewDetails, locale, sizes }: {
  product: ProductDefinition;
  label: string;
  description: string;
  tag: string;
  viewDetails: string;
  locale: LocalizedCatalogLocale;
  sizes: string;
}) {
  const href = getProductHref(locale, product.href);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#DCE3EA] bg-white">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-[#E8EDF2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6FED]">
        <Image src={getProductCardImage(product.imageKey)} alt={label} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none" sizes={sizes} />
        <span className="absolute start-3 top-3 rounded-sm bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0F2744]">{tag}</span>
      </Link>
      <div className="flex min-h-[190px] flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-[#0F2744]"><Link href={href} className="hover:text-[#245BC5]">{label}</Link></h3>
        <p className="mt-3 text-sm leading-6 text-[#5A697A]">{description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <Link href={href} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#245BC5] hover:text-[#0F2744]">{viewDetails}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          <WhatsAppInquiryButton productName={label} />
        </div>
      </div>
    </article>
  );
}

export default function LocalizedProductCatalogPage({ locale }: { locale: LocalizedCatalogLocale }) {
  const t = getTranslations(locale);
  const copy = localizedProductCatalogCopy[locale];
  const ui = localizedProductCatalogUi[locale];
  const route = `/${locale}/products`;
  const pageUrl = `https://inkolabels.com${route}`;
  const inquiryHref = `/${locale}/contact?preset=custom-label-project&context=product-catalog&sourcePage=${encodeURIComponent(route)}#project-form`;
  const featuredProducts = industryProducts.slice(0, 4);
  const remainingIndustryProducts = industryProducts.slice(4);
  const faqItems = copy.briefInputs.map((item) => ({ question: item.label, answer: item.detail }));
  const pathTargets = ["#industry-catalog", "#material-catalog", "#requirement-review", "#order-process"];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.nav.home, item: `https://inkolabels.com/${locale}` },
          { "@type": "ListItem", position: 2, name: t.nav.products, item: pageUrl },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: copy.metaTitle,
        description: copy.metaDescription,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div data-localized-catalog="english-aligned">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section data-catalog-hero="reference-adapted" className="relative isolate min-h-[620px] overflow-hidden bg-[#0F2744] pt-24 text-white sm:pt-28">
        <Image src="/manus-storage/hero-labels-showcase_bfe5db00.webp" alt="" fill priority className="-z-20 object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 -z-10 bg-[#07192b]/75" aria-hidden="true" />
        <div className="mx-auto flex min-h-[520px] max-w-7xl flex-col px-4 pb-16 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href={`/${locale}`} className="transition-colors hover:text-white">{t.nav.home}</Link>
            <span className="px-2" aria-hidden="true">/</span>
            <span className="text-white">{t.nav.products}</span>
          </nav>
          <div className="my-auto max-w-3xl py-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F1B94F]">{copy.eyebrow}</p>
            <h1 className="mt-5 font-display text-5xl font-black leading-[1.02] text-white sm:text-6xl lg:text-7xl">{copy.heroTitle}</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">{copy.heroDescription}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={inquiryHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#2F6FED] px-6 py-3 font-bold text-white transition-colors hover:bg-[#245BC5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{copy.ctaLabel}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
              <Link href="#category-paths" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white hover:text-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{ui.browseCategories}</Link>
            </div>
          </div>
        </div>
      </section>

      <section data-catalog-nav="true" aria-label={ui.onThisPage} className="sticky top-16 z-20 border-b border-[#DCE3EA] bg-white/95 backdrop-blur lg:top-20">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex min-w-max items-center gap-4 text-sm font-semibold text-[#0F2744] sm:gap-6">
            <span className="hidden text-xs font-bold uppercase tracking-[0.14em] text-[#245BC5] sm:block">{ui.onThisPage}</span>
            <a href="#latest-programs" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">{ui.featured}</a>
            <a href="#category-paths" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">{ui.catalog}</a>
            <a href="#requirement-review" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">{ui.brief}</a>
            <a href="#order-process" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">{ui.order}</a>
            <a href="#category-faqs" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">{ui.faqs}</a>
            <a href="#inquiry-band" className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-[#245BC5]">{ui.quote}</a>
          </nav>
        </div>
      </section>

      <section id="latest-programs" data-latest-programs="true" className="scroll-mt-24 bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">{copy.industryEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">{copy.industryTitle}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#536477]">{copy.industryDescription}</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.href} product={product} label={t.nav.navItems[product.labelKey]} description={copy.industryDescriptions[index]} tag={copy.industryTag} viewDetails={copy.viewDetails} locale={locale} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
            ))}
          </div>
        </div>
      </section>

      <section id="category-paths" data-category-paths="true" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">{ui.pathsEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.04] text-[#0F2744] sm:text-5xl">{ui.pathsTitle}</h2>
            <p className="mt-5 leading-7 text-[#536477]">{ui.pathsDescription}</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ui.pathLabels.map((label, index) => {
              const Icon = pathIcons[index];
              return (
                <a key={label} href={pathTargets[index]} className="group border-t-4 border-[#2F6FED] bg-[#F4F7FA] p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6FED]">
                  <div className="flex items-center justify-between gap-4"><Icon className="h-6 w-6 text-[#245BC5]" aria-hidden="true" /><span className="text-xs font-bold text-[#8090A0]">0{index + 1}</span></div>
                  <h3 className="mt-7 text-xl font-bold text-[#0F2744] group-hover:text-[#245BC5]">{label}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#5A697A]">{ui.pathDescriptions[index]}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="industry-catalog" className="scroll-mt-24 bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">{copy.industryEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744]">{copy.industryTitle}</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {remainingIndustryProducts.map((product, index) => (
              <ProductCard key={product.href} product={product} label={t.nav.navItems[product.labelKey]} description={copy.industryDescriptions[index + 4]} tag={copy.industryTag} viewDetails={copy.viewDetails} locale={locale} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
            ))}
          </div>
        </div>
      </section>

      <section id="material-catalog" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">{copy.materialEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-none text-[#0F2744]">{copy.materialTitle}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#536477]">{copy.materialDescription}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {materialProducts.map((product, index) => (
              <ProductCard key={product.href} product={product} label={t.nav.navItems[product.labelKey]} description={copy.materialDescriptions[index]} tag={copy.materialTag} viewDetails={copy.viewDetails} locale={locale} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
            ))}
          </div>
        </div>
      </section>

      <section id="requirement-review" data-requirement-review="true" className="scroll-mt-24 bg-[#2F6FED] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">{ui.reviewEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.04] sm:text-5xl">{copy.ctaTitle}</h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/80">{copy.ctaDescription}</p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg bg-white/20 sm:grid-cols-2 lg:grid-cols-4">
            {copy.briefInputs.map((item, index) => {
              const Icon = briefIcons[index];
              return <div key={item.label} className="bg-[#245BC5] p-6"><Icon className="h-6 w-6 text-white" aria-hidden="true" /><h3 className="mt-5 font-bold">{item.label}</h3><p className="mt-2 text-sm leading-6 text-white/75">{item.detail}</p></div>;
            })}
          </div>
        </div>
      </section>

      <section id="order-process" data-order-process="true" className="scroll-mt-24 bg-[#0F2744] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F1B94F]">{ui.orderEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.04] sm:text-5xl">{ui.orderTitle}</h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/70">{ui.orderDescription}</p>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {ui.orderSteps.map((step, index) => (
              <li key={step} className="border-t border-white/20 pt-5"><span className="text-sm font-black text-[#F1B94F]">0{index + 1}</span><h3 className="mt-4 text-xl font-bold">{step}</h3><p className="mt-3 text-sm leading-6 text-white/65">{copy.briefInputs[index].detail}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="category-faqs" className="scroll-mt-24 bg-[#F4F7FA] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">{ui.faqEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.04] text-[#0F2744]">{ui.faqTitle}</h2>
            <p className="mt-5 leading-7 text-[#536477]">{ui.faqDescription}</p>
          </div>
          <div className="divide-y divide-[#DCE3EA] border-y border-[#DCE3EA]">
            {faqItems.map((faq, index) => (
              <details key={faq.question} className="group py-5" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-[#0F2744]"><span>{faq.question}</span><span className="text-xl text-[#245BC5] group-open:rotate-45" aria-hidden="true">+</span></summary>
                <p className="mt-3 max-w-2xl pe-8 text-sm leading-6 text-[#536477]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="inquiry-band" data-inquiry-band="true" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-s-4 border-[#2F6FED] bg-[#EEF4FF] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">{ui.inquiryEyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-black leading-tight text-[#0F2744] sm:text-4xl">{copy.ctaTitle}</h2>
              <p className="mt-4 leading-7 text-[#536477]">{copy.ctaDescription}</p>
            </div>
            <Link href={inquiryHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#2F6FED] px-6 py-3 font-bold text-white transition-colors hover:bg-[#245BC5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6FED]">{copy.ctaLabel}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
