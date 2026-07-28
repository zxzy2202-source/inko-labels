import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Droplets, Layers3, Package, Settings2 } from "lucide-react";
import { getTranslations, type Translations } from "@/lib/i18n";
import { getProductCardImage } from "@/lib/product-card-images";
import { localizedProductCatalogCopy, type LocalizedCatalogLocale } from "@/lib/localized-product-catalog";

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

function ProductCard({ product, label, description, tag, viewDetails, sizes }: {
  product: ProductDefinition;
  label: string;
  description: string;
  tag: string;
  viewDetails: string;
  sizes: string;
}) {
  return (
    <Link href={product.href} className="group flex h-full flex-col overflow-hidden border border-[#0F2744]/10 bg-white shadow-[0_1px_0_rgba(15,39,68,0.08)] outline-none transition-shadow hover:shadow-[0_14px_34px_rgba(15,39,68,0.14)] focus-visible:ring-2 focus-visible:ring-[#E8A020] focus-visible:ring-offset-2">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
        <Image src={getProductCardImage(product.imageKey)} alt={label} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" sizes={sizes} />
        <span className="absolute start-3 top-3 bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0F2744]">{tag}</span>
      </div>
      <div className="flex min-h-[156px] flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-bold text-[#0F2744] group-hover:text-[#B8730C]">{label}</h3>
          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#B8730C] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
        </div>
        <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
        <span className="mt-auto pt-4 text-xs font-bold uppercase tracking-wide text-[#B8730C]">{viewDetails}</span>
      </div>
    </Link>
  );
}

export default function LocalizedProductCatalogPage({ locale }: { locale: LocalizedCatalogLocale }) {
  const t = getTranslations(locale);
  const copy = localizedProductCatalogCopy[locale];

  return (
    <>
      <section className="bg-[#0F2744] pb-16 pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-white/50" aria-label="Breadcrumb">
            <Link href={`/${locale}`} className="hover:text-white">{t.nav.home}</Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span className="text-white">{t.nav.products}</span>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F1B94F]">{copy.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-white lg:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>{copy.heroTitle}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">{copy.heroDescription}</p>
        </div>
      </section>

      <section className="border-b border-[#0F2744]/10 bg-[#F4F6F8] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 text-sm text-[#0F2744] sm:grid-cols-2 lg:grid-cols-4">
            {copy.briefInputs.map((item, index) => {
              const Icon = briefIcons[index];
              return (
                <div key={item.label} className="flex items-start gap-3 border-s-2 border-[#E8A020] ps-3">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#B8730C]" aria-hidden="true" />
                  <div>
                    <p className="font-bold">{item.label}</p>
                    <p className="mt-0.5 text-xs leading-5 text-gray-600">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B8730C]">{copy.industryEyebrow}</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-[#0F2744]" style={{ fontFamily: "var(--font-barlow)" }}>{copy.industryTitle}</h2>
            <p className="mt-3 leading-7 text-gray-600">{copy.industryDescription}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industryProducts.map((product, index) => (
              <ProductCard key={product.href} product={product} label={t.nav.navItems[product.labelKey]} description={copy.industryDescriptions[index]} tag={copy.industryTag} viewDetails={copy.viewDetails} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B8730C]">{copy.materialEyebrow}</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-[#0F2744]" style={{ fontFamily: "var(--font-barlow)" }}>{copy.materialTitle}</h2>
            <p className="mt-3 leading-7 text-gray-600">{copy.materialDescription}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {materialProducts.map((product, index) => (
              <ProductCard key={product.href} product={product} label={t.nav.navItems[product.labelKey]} description={copy.materialDescriptions[index]} tag={copy.materialTag} viewDetails={copy.viewDetails} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0F2744] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-barlow)" }}>{copy.ctaTitle}</h2>
          <p className="mt-4 leading-7 text-white/70">{copy.ctaDescription}</p>
          <Link href={`/${locale}/contact`} className="mt-8 inline-flex items-center gap-2 bg-[#E8A020] px-8 py-4 font-bold text-[#0F2744] outline-none transition-colors hover:bg-[#d4911c] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2744]">
            {copy.ctaLabel}<ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
