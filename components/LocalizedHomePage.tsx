import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Barcode,
  Box,
  CheckCircle2,
  ClipboardCheck,
  ScanLine,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import FaqItem from "@/components/FaqItem";
import { getTranslations, type Locale } from "@/lib/i18n";
import { getLocalizedHomeCopy } from "@/lib/localized-home";

const briefIcons = [Box, ShieldCheck, ScanLine, Barcode];
const catalogHrefs = ["/products/by-industry", "/products/materials", "/products/performance", "/products/roll-labels"];
const catalogImages = [
  { src: "/manus-storage/hero-labels-showcase_bfe5db00.jpg", alt: "Custom labels across bottles, jars and packaging applications" },
  { src: "/manus-storage/product-cosmetic-labels_3696937e.jpg", alt: "Printed labels on cosmetic packaging with varied materials and finishes" },
  { src: "/manus-storage/product-industrial-labels_6294141b.jpg", alt: "Durable printed labels applied to industrial containers" },
  { src: "/manus-storage/factory-production-line_3b0322fe.jpg", alt: "Printed roll labels running through label production equipment" },
] as const;

const applications = [
  { titleKey: "beverageLabels", href: "/products/beverage-bottle-labels", image: "/manus-storage/product-hero-beverage.jpg", alt: "Custom labels on beverage bottles", descriptionIndex: 4 },
  { titleKey: "foodLabels", href: "/products/food-packaging-labels", image: "/manus-storage/product-food-labels_1701c8ab.jpg", alt: "Custom labels on food packaging", descriptionIndex: 1 },
  { titleKey: "supplementLabels", href: "/products/supplement-labels", image: "/manus-storage/product-supplement-labels_0b224cc0.jpg", alt: "Custom labels on supplement bottles", descriptionIndex: 5 },
  { titleKey: "cosmeticLabels", href: "/products/cosmetic-labels", image: "/manus-storage/product-cosmetic-labels_3696937e.jpg", alt: "Custom labels on cosmetic and skincare packaging", descriptionIndex: 0 },
  { titleKey: "petFoodLabels", href: "/products/pet-product-labels", image: "/manus-storage/product-petfood-labels_ecc6466e.jpg", alt: "Custom labels on pet product packaging", descriptionIndex: 6 },
  { titleKey: "essentialOilLabels", href: "/products/essential-oil-labels", image: "/manus-storage/product-essential-oil-labels_ba7458ab.jpg", alt: "Custom labels on essential oil bottles", descriptionIndex: 3 },
  { titleKey: "industrialLabels", href: "/products/industrial-chemical-labels", image: "/manus-storage/product-industrial-labels_6294141b.jpg", alt: "Durable labels on industrial packaging", descriptionIndex: 2 },
] as const;

function localizedPageHref(locale: Locale, path: string) {
  if (locale === "en") return path;
  if (path === "/products" || path === "/contact" || path === "/") return `/${locale}${path === "/" ? "" : path}`;
  if (locale === "es" && path.startsWith("/products/") && !catalogHrefs.includes(path)) return `/es${path}`;
  return path;
}

export default function LocalizedHomePage({ locale }: { locale: Locale }) {
  const copy = getLocalizedHomeCopy(locale);
  const t = getTranslations(locale);
  const sourcePath = locale === "en" ? "/" : `/${locale}`;
  const projectReviewHref = `${localizedPageHref(locale, "/contact")}?preset=custom-label-project&context=Custom%20Label%20Project&sourcePage=${encodeURIComponent(sourcePath)}#project-form`;
  const supplyReviewHref = `/contact?preset=multi-brand-supply-review&context=Multi-Brand%20Machine-Ready%20Label%20Supply&sourcePage=%2F#project-form`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pb-10 pt-32 sm:pb-16 lg:pb-20">
        <Image
          src="/hero-banner-optimized.webp"
          alt="Printed label rolls on a converting line beside finished custom label samples"
          fill
          className="-z-30 object-cover object-[42%_center] lg:object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 -z-20 bg-[#07192D]/72" />
        <div className="absolute inset-y-0 start-0 -z-10 w-full bg-[#07192D]/28 lg:w-[68%]" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-[760px]">
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F]">
              <span className="h-px w-10 bg-[#F1B94F]" aria-hidden="true" />{copy.eyebrow}
            </p>
            <h1 className="font-display text-5xl font-black leading-[0.98] text-white sm:text-6xl lg:text-[4.5rem]">{copy.heroTitle}</h1>
            <p className="mt-7 max-w-[680px] text-lg leading-8 text-white/80">{copy.heroDescription}</p>
            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Link href={projectReviewHref} className="inline-flex min-h-12 items-center gap-2 rounded bg-[#E8A020] px-6 py-3.5 font-bold text-[#0F2744] shadow-[0_12px_35px_rgba(0,0,0,0.2)] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                {copy.primaryCta}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link href="/products/by-industry" className="inline-flex min-h-11 items-center gap-2 border-b border-white/50 py-2 font-bold text-white transition-colors hover:border-[#F1B94F] hover:text-[#F1B94F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                {copy.secondaryCta}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E8A020]" aria-label={copy.reviewAriaLabel}>
        <dl className="mx-auto grid max-w-7xl divide-y divide-[#0F2744]/20 px-4 sm:px-6 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4 lg:px-8 rtl:md:divide-x-reverse">
          {copy.briefInputs.map(({ label, detail }, index) => {
            const Icon = briefIcons[index];
            return (
              <div key={label} className="flex gap-3 py-5 md:px-5 md:first:ps-0 md:last:pe-0">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#0F2744]" aria-hidden="true" />
                <div><dt className="text-sm font-bold text-[#0F2744]">{label}</dt><dd className="mt-1 text-xs leading-5 text-[#0F2744]/70">{detail}</dd></div>
              </div>
            );
          })}
        </dl>
      </section>

      {locale === "en" && <SupplyPathSection supplyReviewHref={supplyReviewHref} />}

      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">{copy.chooserEyebrow}</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">{copy.chooserTitle}</h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">{copy.chooserDescription}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.paths.map((path, index) => {
              const media = catalogImages[index];
              return (
                <Link key={catalogHrefs[index]} href={catalogHrefs[index]} className="group overflow-hidden rounded-lg border border-[#0F2744]/10 bg-white shadow-[0_1px_0_rgba(15,39,68,0.08)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(15,39,68,0.13)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8A020] motion-reduce:transform-none">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                    <Image src={media.src} alt={media.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/25 to-transparent" />
                  </div>
                  <div className="flex min-h-[190px] flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold text-[#0F2744] transition-colors group-hover:text-[#B8730C]">{path.title}</h3>
                      <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[#B8730C] transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-gray-600">{path.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
          <Link href={localizedPageHref(locale, "/products")} className="mt-8 inline-flex items-center gap-2 font-bold text-[#B8730C] hover:text-[#0F2744]">{copy.chooserLink}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">{copy.applicationsEyebrow}</p>
              <h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">{copy.applicationsTitle}</h2>
              <p className="mt-4 max-w-2xl text-gray-600">{copy.applicationsDescription}</p>
            </div>
            <Link href="/products/by-industry" className="inline-flex items-center gap-2 font-bold text-[#B8730C] hover:text-[#0F2744]">{copy.applicationsLink}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((item, index) => (
              <ApplicationCard key={item.href} item={item} title={t.nav.navItems[item.titleKey]} summary={copy.applicationDescriptions[item.descriptionIndex]} label={copy.viewApplication} href={localizedPageHref(locale, item.href)} wide={index === 6} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0F2744] py-20 text-white sm:py-24">
        <div className="absolute inset-y-0 end-0 w-1/3 bg-[linear-gradient(135deg,transparent_0%,rgba(232,160,32,0.08)_100%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid gap-7 lg:grid-cols-2">
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F]">{copy.workflowEyebrow}</p><h2 className="mt-4 font-display text-4xl font-black leading-none sm:text-5xl">{copy.workflowTitle}</h2></div>
            <p className="max-w-xl text-lg leading-8 text-white/70 lg:justify-self-end">{copy.workflowDescription}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {copy.steps.map((step, index) => (
              <div key={step.title} className="min-h-[250px] rounded-lg border border-white/12 bg-white/[0.045] p-6 transition-colors hover:border-[#E8A020]/45 hover:bg-white/[0.07]">
                <span className="font-display text-3xl font-black text-[#F1B94F]">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-200 shadow-[0_20px_55px_rgba(15,39,68,0.16)]">
            <Image src="/factory.jpg" alt="Label printing and converting equipment" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 52vw" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0F2744]/65 to-transparent" />
          </div>
          <div>
            <Workflow className="h-10 w-10 text-[#B8730C]" aria-hidden="true" />
            <h2 className="mt-6 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">{copy.capabilityTitle}</h2>
            <p className="mt-6 leading-7 text-gray-600">{copy.capabilityDescription}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {copy.capabilityBullets.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#0F2744]"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#B8730C]" aria-hidden="true" />{item}</li>)}
            </ul>
            <Link href="/capabilities/printing-finishing" className="mt-8 inline-flex items-center gap-2 font-bold text-[#B8730C] hover:text-[#0F2744]">{copy.capabilityLink}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">{copy.faqEyebrow}</p><h2 className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">{copy.faqTitle}</h2><p className="mt-5 max-w-md leading-7 text-gray-600">{copy.faqDescription}</p></div>
          <div className="border-t border-gray-300">{copy.faqs.map((faq) => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}</div>
        </div>
      </section>

      <section className="bg-[#E8A020] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.65fr] lg:px-8">
          <div><ClipboardCheck className="h-10 w-10 text-[#0F2744]" aria-hidden="true" /><h2 className="mt-5 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">{copy.ctaTitle}</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-[#0F2744]/80">{copy.ctaDescription}</p></div>
          <div className="lg:text-end"><Link href={projectReviewHref} className="inline-flex items-center gap-2 rounded bg-[#0F2744] px-7 py-4 font-bold text-white shadow-[0_12px_30px_rgba(15,39,68,0.18)] transition-colors hover:bg-white hover:text-[#0F2744] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2744]">{copy.ctaLabel}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></Link></div>
        </div>
      </section>
    </>
  );
}

function SupplyPathSection({ supplyReviewHref }: { supplyReviewHref: string }) {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="supply-path-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Supply routes</p>
          <h2 id="supply-path-title" className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl">Start with the way your team buys labels</h2>
          <p className="mt-5 max-w-2xl leading-7 text-gray-600">A repeat production program needs different controls from a single packaging project. Choose the route that matches your approval chain, application method and next production decision.</p>
        </div>

        <div className="mt-12 grid border-y border-[#0F2744]/15 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="py-9 lg:border-e lg:border-[#0F2744]/15 lg:pe-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-gray-200">
              <Image src="/manus-storage/factory-production-line_3b0322fe.jpg" alt="Label production line supporting multi-brand roll label programs" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 54vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/45 via-transparent to-transparent" />
            </div>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">For OEM, ODM and contract manufacturing</p>
            <h3 className="mt-3 max-w-xl font-display text-3xl font-black leading-tight text-[#0F2744]">Multi-brand, machine-ready label supply</h3>
            <p className="mt-4 max-w-xl leading-7 text-gray-600">Organize customer approvals, SKU versions, roll specifications and packing identity around the production schedule. The first review defines the controls and evidence still required for your project.</p>
            <ul className="mt-6 grid gap-3 text-sm text-[#0F2744] sm:grid-cols-2">
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8730C]" aria-hidden="true" />SKU and artwork version matrix</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8730C]" aria-hidden="true" />Applicator and roll requirements</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8730C]" aria-hidden="true" />Approval and change ownership</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8730C]" aria-hidden="true" />Trial-to-production handoff</li>
            </ul>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href={supplyReviewHref} className="inline-flex min-h-12 items-center gap-2 rounded bg-[#0F2744] px-6 py-3.5 font-bold text-white transition-colors hover:bg-[#B8730C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2744]">
                Set up a supply review<ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/solutions/oem-odm-label-supply" className="inline-flex items-center gap-2 font-bold text-[#B8730C] hover:text-[#0F2744]">See the supply program<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>

          <div className="divide-y divide-[#0F2744]/15 lg:ps-12">
            <SupplyRoute href="/products/custom-printed-roll-labels" image="/manus-storage/hero-labels-showcase_bfe5db00.jpg" alt="Custom printed roll label samples for packaged products" title="Custom printed roll labels" detail="Start here when the package, quantity and artwork are defined and you need the roll construction reviewed." />
            <SupplyRoute href="/products/by-industry" image="/manus-storage/product-hero-beverage.jpg" alt="Printed labels on beverage bottles" title="Labels for bottles and packaging" detail="Use the application route for beverage, food, supplement, cosmetic and pet-product packaging." />
            <SupplyRoute href="/products/performance" image="/manus-storage/product-industrial-labels_6294141b.jpg" alt="Performance-focused labels on industrial packaging" title="Performance review projects" detail="Define the medium, temperature, contact time and pass criteria before any durability claim or production quote." />
          </div>
        </div>
      </div>
    </section>
  );
}

function SupplyRoute({ href, image, alt, title, detail }: { href: string; image: string; alt: string; title: string; detail: string }) {
  return (
    <Link href={href} className="group grid gap-5 py-7 outline-none focus-visible:ring-2 focus-visible:ring-[#E8A020] focus-visible:ring-offset-4 sm:grid-cols-[160px_1fr] sm:items-center">
      <span className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-200">
        <Image src={image} alt={alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" sizes="(max-width: 640px) 100vw, 160px" />
      </span>
      <span>
        <span className="flex items-start justify-between gap-3">
          <span className="block text-lg font-bold text-[#0F2744] group-hover:text-[#B8730C]">{title}</span>
          <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[#B8730C] transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
        </span>
        <span className="mt-2 block text-sm leading-6 text-gray-600">{detail}</span>
      </span>
    </Link>
  );
}

type ApplicationItem = (typeof applications)[number];

function ApplicationCard({ item, title, summary, label, href, wide }: { item: ApplicationItem; title: string; summary: string; label: string; href: string; wide: boolean }) {
  if (wide) {
    // Last card: full-width horizontal layout on lg+
    return (
      <Link href={href} className="group sm:col-span-2 lg:col-span-3 overflow-hidden rounded-lg border border-[#0F2744]/10 bg-white shadow-[0_1px_0_rgba(15,39,68,0.08)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(15,39,68,0.13)] motion-reduce:transform-none lg:flex lg:items-stretch">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:w-2/5 overflow-hidden bg-gray-200 flex-shrink-0">
          <Image src={item.image} alt={item.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 40vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/35 to-transparent lg:bg-gradient-to-r" />
        </div>
        <div className="flex flex-col justify-center p-6 lg:p-10">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="text-lg font-bold text-[#0F2744] group-hover:text-[#B8730C] lg:text-xl">{title}</h3>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#B8730C] transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
          </div>
          <p className="text-sm leading-6 text-gray-600 max-w-xl">{summary}</p>
          <span className="mt-5 text-xs font-bold uppercase tracking-wide text-[#B8730C]">{label}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={href} className="group overflow-hidden rounded-lg border border-[#0F2744]/10 bg-white shadow-[0_1px_0_rgba(15,39,68,0.08)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(15,39,68,0.13)] motion-reduce:transform-none">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
        <Image src={item.image} alt={item.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/35 to-transparent" />
      </div>
      <div className="flex min-h-[170px] flex-col p-5">
        <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-bold text-[#0F2744] group-hover:text-[#B8730C]">{title}</h3><ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#B8730C] transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" /></div>
        <p className="mt-2 text-sm leading-6 text-gray-600">{summary}</p>
        <span className="mt-auto pt-4 text-xs font-bold uppercase tracking-wide text-[#B8730C]">{label}</span>
      </div>
    </Link>
  );
}
