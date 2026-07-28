/**
 * ProductPageTemplate
 * ──────────────────
 * Data-driven product detail page used by all performance/specialty label pages.
 * Pass a `config` object with all copy and data; the JSX structure is shared.
 *
 * To add a product-specific section (e.g. temperature chart for freezer labels),
 * pass it as `extraSection` — it is inserted between the pain-points block and
 * the audience-segments block.
 *
 * Usage:
 *   import ProductPageTemplate, { type ProductPageConfig } from "@/components/ProductPageTemplate";
 *   export default function MyLabelsPage() {
 *     return <ProductPageTemplate config={myConfig} />;
 *   }
 */

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Barcode,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck,
  Gauge,
  Package,
  Printer,
  Scroll,
  Shield,
  Snowflake,
  Users,
} from "lucide-react";
import FaqItem from "@/components/FaqItem";
import ProductHeroCarousel, { type ProductHeroSlide } from "@/components/ProductHeroCarousel";
import RelatedProductsSection from "@/components/RelatedProductsSection";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface PainPoint {
  /** Short problem statement shown as card title */
  problem: string;
  /** Business consequence — shown in red "The cost" box */
  consequence: string;
  /** Technical root cause */
  cause: string;
  /** How INKO addresses it */
  fix: string;
  /** Accent hex colour for the top bar and "how we address it" box */
  accent: string;
}

export interface AudienceSegment {
  title: string;
  copy: string;
  checklist: readonly string[];
  /** Hex accent colour for icon and checklist marks */
  color: string;
}

export interface GalleryItem {
  title: string;
  copy: string;
  src: string;
  alt: string;
  /** Tailwind object-position class e.g. "object-center" */
  position: string;
}

export interface DetailImage {
  src: string;
  alt: string;
  /** Short caption shown below the image */
  caption: string;
}

export interface MaterialRow {
  material: string;
  /** Key performance rating e.g. "−40 °C" or "IP68" */
  rating: string;
  /** Friendly rating column header e.g. "Temp. Rating" or "Water Rating" */
  ratingLabel?: string;
  bestFor: string;
  notes: string;
  recommended?: boolean;
}

export interface Differentiator {
  title: string;
  copy: string;
  /** Typical competitor approach (shown with ✕) */
  contrast: string;
  /** INKO approach (shown with ✓) */
  inko: string;
}

export interface QcStep {
  step: string;
  phase: string;
  detail: string;
}

export interface TrustStat {
  value: string;
  label: string;
}

export interface TrustBadge {
  label: string;
}

export interface RelatedProduct {
  href: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProductPageConfig {
  // ── Hero ──────────────────────────────────────────────────────────────────
  slug: string;
  heroTitle: string;
  heroBadge: string;
  heroDescription: string;
  heroHighlights: readonly string[];
  heroImage: string;
  heroImageAlt: string;
  heroImageCaption: string;
  /** Optional rotating application images. Static hero fields remain the fallback. */
  heroSlides?: readonly ProductHeroSlide[];
  /** Lucide icon component for the hero badge. Defaults to Snowflake if omitted. */
  heroBadgeIcon?: React.ComponentType<{ className?: string }>;
  /** Label for the secondary hero button. Defaults to "All Performance Labels". */
  heroSecondaryLabel?: string;
  /** Href for the secondary hero button. Defaults to "/products/performance". */
  heroSecondaryHref?: string;
  /** Contact-form preset used by the primary CTAs. */
  contactPreset?: string;
  /** Contact-form context. Defaults to the product title plus "Application Review". */
  contactContext?: string;

  // ── Trust bar ─────────────────────────────────────────────────────────────
  trustBarItems: readonly { label: string }[];

  // ── Pain points ───────────────────────────────────────────────────────────
  painPointsTitle: string;
  painPointsIntro: string;
  painPoints: readonly PainPoint[];

  // ── Optional extra section (product-specific, e.g. temp chart) ───────────
  /** Rendered between pain-points and audience-segments sections */
  extraSection?: React.ReactNode;

  // ── Audience segments ─────────────────────────────────────────────────────
  segmentsTitle: string;
  segmentsIntro: string;
  segments: readonly AudienceSegment[];

  // ── Product detail images (optional) ─────────────────────────────────────
  /** Close-up shots of print quality, material finish, edge treatment, etc.
   *  Rendered between the Trust Bar and the Pain Points section. */
  detailImages?: readonly DetailImage[];

  // ── Gallery ───────────────────────────────────────────────────────────────
  galleryTitle: string;
  gallery: readonly GalleryItem[];

  // ── Material guide ────────────────────────────────────────────────────────
  materialsTitle: string;
  materialsIntro: string;
  materials: readonly MaterialRow[];

  // ── Why INKO ──────────────────────────────────────────────────────────────
  /** Set false while differentiator, factory and QC evidence is not approved. */
  showWhySection?: boolean;
  whyTitle: string;
  whyIntro: string;
  differentiators: readonly Differentiator[];

  // ── Factory capabilities (optional) ──────────────────────────────────────
  factoryTitle?: string;
  factoryIntro?: string;
  factoryCapabilities?: readonly {
    title: string;
    lines: readonly string[];
  }[];

  // ── QC steps (optional) ───────────────────────────────────────────────────
  qcTitle?: string;
  qcIntro?: string;
  qcSteps?: readonly QcStep[];

  // ── Trust / credentials ───────────────────────────────────────────────────
  /** Set false while credential claims are not approved for publication. */
  showTrustSection?: boolean;
  trustTitle: string;
  trustIntro: string;
  trustStats: readonly TrustStat[];
  trustBadges: readonly TrustBadge[];
  processSteps: readonly { title: string; detail: string }[];

  // ── Project review ────────────────────────────────────────────────────────
  reviewChecklist: readonly string[];
  specItems: readonly { term: string; detail: string }[];
  industriesServed: readonly string[];

  // ── FAQ ───────────────────────────────────────────────────────────────────
  faqTitle: string;
  faqIntro: string;
  faqs: readonly { q: string; a: string }[];

  // ── CTA ───────────────────────────────────────────────────────────────────
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;

  // ── Related ───────────────────────────────────────────────────────────────
  relatedProducts: readonly RelatedProduct[];
  relatedViewAllHref: string;
  relatedViewAllLabel: string;

  // ── Breadcrumb ────────────────────────────────────────────────────────────
  breadcrumb: readonly { label: string; href: string }[];
}

// ─── Shared icon maps ─────────────────────────────────────────────────────────
// Trust-bar icons cycle through these if not overridden
const TB_ICONS = [ClipboardCheck, Shield, Gauge, Barcode] as const;

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProductPageTemplate({ config }: { config: ProductPageConfig }) {
  const contactPreset = config.contactPreset ?? "custom-label-project";
  const contactContext = config.contactContext ?? `${config.heroTitle} Application Review`;
  const contactHref = `/contact?preset=${encodeURIComponent(contactPreset)}&context=${encodeURIComponent(contactContext)}&sourcePage=${encodeURIComponent("/products/" + config.slug)}#project-form`;
  const HeroBadgeIcon = config.heroBadgeIcon ?? Snowflake;
  const heroSecondaryLabel = config.heroSecondaryLabel ?? "All Performance Labels";
  const heroSecondaryHref = config.heroSecondaryHref ?? "/products/performance";

  const faqPageSchema = config.faqs.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: config.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }
    : null;

  return (
    <>
      {/* JSON-LD FAQ schema — auto-generated from config.faqs */}
      {faqPageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
        />
      )}

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#0F2744] pt-32 pb-0 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#1D4ED8]/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-[#2563EB]/8 blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/50 text-sm mb-8 flex-wrap">
            <Link href="/products" className="hover:text-[#E8A020] transition-colors">Products</Link>
            {config.breadcrumb.map((crumb) => (
              <React.Fragment key={crumb.href}>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <Link href={crumb.href} className="hover:text-[#E8A020] transition-colors">{crumb.label}</Link>
              </React.Fragment>
            ))}
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-white/80">{config.heroTitle}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            {/* Left */}
            <div className="pb-16">
              <div className="inline-flex items-center gap-2 bg-[#2563EB]/20 border border-[#2563EB]/30 rounded-full px-4 py-1.5 mb-6">
                <HeroBadgeIcon className="w-3.5 h-3.5 text-[#93C5FD]" />
                <span className="text-[#93C5FD] text-xs font-bold uppercase tracking-widest">{config.heroBadge}</span>
              </div>
              <h1
                className="font-display text-5xl lg:text-6xl font-black text-white uppercase leading-tight mb-5"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                {config.heroTitle}
              </h1>
              <p className="text-white/70 text-lg mb-6 leading-relaxed max-w-xl">{config.heroDescription}</p>
              <ul className="mb-8 space-y-2">
                {config.heroHighlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-white/80 text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#93C5FD]" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link
                  href={contactHref}
                  className="inline-flex items-center gap-2 bg-[#E8A020] hover:bg-[#d4911c] text-[#0F2744] font-bold px-8 py-4 rounded text-sm uppercase tracking-wide transition-all duration-200 hover:scale-[1.02]"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  Review My Application <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={heroSecondaryHref}
                  className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-bold px-8 py-4 rounded text-sm uppercase tracking-wide transition-all duration-200"
                >
                  {heroSecondaryLabel}
                </Link>
              </div>
            </div>

            {/* Right: static image or optional application carousel */}
            {config.heroSlides && config.heroSlides.length > 0 ? (
              <ProductHeroCarousel slides={config.heroSlides} />
            ) : (
              <div className="relative h-[420px] lg:h-[480px] rounded-t-2xl overflow-hidden">
                <Image
                  src={config.heroImage}
                  alt={config.heroImageAlt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-[center_30%]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="inline-flex items-center gap-2 bg-[#0F2744]/80 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-2.5">
                    <Shield className="w-4 h-4 text-[#93C5FD]" />
                    <span className="text-white text-xs font-semibold">{config.heroImageCaption}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Trust bar ────────────────────────────────────────────────────── */}
      <section className="bg-[#E8A020] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {config.trustBarItems.map((item, i) => {
              const Icon = TB_ICONS[i % TB_ICONS.length];
              return (
                <div key={item.label} className="flex items-center justify-center gap-2">
                  <Icon className="w-4 h-4 text-[#0F2744]" />
                  <span className="text-[#0F2744] text-xs font-bold uppercase tracking-wide">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Product detail images (optional) ─────────────────────────────── */}
      {config.detailImages && config.detailImages.length > 0 && (
        <section className="bg-white pt-16 pb-4 sm:pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C] mb-8">
              Product detail
            </p>
            <div
              className={[
                "grid gap-4",
                config.detailImages.length === 2
                  ? "sm:grid-cols-2"
                  : config.detailImages.length === 3
                  ? "sm:grid-cols-3"
                  : "sm:grid-cols-2 lg:grid-cols-4",
              ].join(" ")}
            >
              {config.detailImages.map((img) => (
                <div key={img.src} className="group flex flex-col gap-2">
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <p className="text-xs text-gray-500 text-center leading-5 px-1">{img.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Pain points ──────────────────────────────────────────────────── */}
      <section className="bg-white pt-20 pb-12 sm:pt-24 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Why labels fail</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {config.painPointsTitle}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">{config.painPointsIntro}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {config.painPoints.map((pt) => (
              <div
                key={pt.problem}
                className="rounded-2xl border border-gray-100 bg-white shadow-[0_2px_16px_rgba(15,39,68,0.06)] overflow-hidden"
              >
                <div className="h-1 w-full" style={{ backgroundColor: pt.accent }} />
                <div className="p-7">
                  <div className="flex items-start gap-3 mb-5">
                    <div
                      className="mt-0.5 w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${pt.accent}18` }}
                    >
                      <AlertTriangle className="w-4 h-4" style={{ color: pt.accent }} />
                    </div>
                    <h3 className="font-bold text-[#0F2744] text-lg leading-snug">{pt.problem}</h3>
                  </div>
                  <div className="mb-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#B91C1C] mb-1">The cost</p>
                    <p className="text-sm text-[#7F1D1D] leading-5">{pt.consequence}</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-1.5">Why it happens</p>
                    <p className="text-sm text-gray-600 leading-6">{pt.cause}</p>
                  </div>
                  <div className="rounded-lg px-4 py-3" style={{ backgroundColor: `${pt.accent}0f`, border: `0.5px solid ${pt.accent}30` }}>
                    <p className="text-xs font-bold uppercase tracking-wide mb-1.5" style={{ color: pt.accent }}>How we address it</p>
                    <p className="text-sm leading-6" style={{ color: pt.accent === "#B8730C" ? "#78350F" : "#1e3a5f" }}>{pt.fix}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* bridge CTA */}
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl bg-[#F4F6F8] border border-gray-200 px-7 py-6">
            <div className="flex-1">
              <p className="font-bold text-[#0F2744] text-base">Seen one of these problems before?</p>
              <p className="text-sm text-gray-600 mt-1">Send us the failure description and packaging details. We will identify the likely cause and recommend the correct construction.</p>
            </div>
            <Link
              href={`/contact?preset=${encodeURIComponent(contactPreset)}&context=${encodeURIComponent(config.heroTitle + " Failure Review")}&sourcePage=${encodeURIComponent("/products/" + config.slug)}#project-form`}
              className="shrink-0 inline-flex items-center gap-2 bg-[#0F2744] hover:bg-[#1a3a5c] text-white font-bold px-6 py-3 rounded text-sm uppercase tracking-wide transition-colors"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Describe the Failure <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Extra section (product-specific) ─────────────────────────────── */}
      {config.extraSection}

      {/* ── Audience segments ────────────────────────────────────────────── */}
      <section className="bg-white pt-12 pb-20 sm:pt-14 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">By application type</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {config.segmentsTitle}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">{config.segmentsIntro}</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {config.segments.map((seg) => (
              <div
                key={seg.title}
                className="rounded-2xl border border-gray-100 bg-white shadow-[0_2px_16px_rgba(15,39,68,0.07)] p-7 flex flex-col"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${seg.color}15` }}
                >
                  <Package className="w-5 h-5" style={{ color: seg.color }} />
                </div>
                <h3 className="font-bold text-[#0F2744] text-lg mb-3">{seg.title}</h3>
                <p className="text-gray-600 text-sm leading-6 mb-6">{seg.copy}</p>
                <ul className="mt-auto space-y-2.5">
                  {seg.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F2744]">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: seg.color }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────────────────── */}
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Application examples</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {config.galleryTitle}
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {config.gallery.map((item) => (
              <div
                key={item.title}
                className="group rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-[0_12px_30px_rgba(15,39,68,0.12)] transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className={`object-cover ${item.position} group-hover:scale-[1.04] transition-transform duration-500`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/40 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0F2744] text-base mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-6">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Material guide table ──────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Construction guide</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {config.materialsTitle}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">{config.materialsIntro}</p>
          </div>
          <div className="space-y-4 md:hidden">
            {config.materials.map((row) => (
              <article
                key={row.material}
                className={`rounded-2xl border p-5 shadow-sm ${
                  row.recommended ? "border-[#E8A020]/40 bg-[#E8A020]/[0.06]" : "border-gray-100 bg-white"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="min-w-0 flex-1 font-semibold leading-6 text-[#0F2744]">{row.material}</h3>
                  {row.recommended && (
                    <span className="shrink-0 rounded-full bg-[#E8A020] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#0F2744]">
                      Most Common
                    </span>
                  )}
                </div>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-widest text-gray-500">
                      {row.ratingLabel ?? config.materials[0]?.ratingLabel ?? "Rating"}
                    </dt>
                    <dd className="mt-1 font-bold leading-6 text-[#2563EB]">{row.rating}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-widest text-gray-500">Best For</dt>
                    <dd className="mt-1 leading-6 text-gray-700">{row.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-widest text-gray-500">Notes</dt>
                    <dd className="mt-1 leading-6 text-gray-600">{row.notes}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <div className="hidden overflow-x-auto rounded-2xl border border-gray-100 shadow-sm md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#0F2744] text-white">
                  <th className="text-left font-bold text-xs uppercase tracking-widest px-6 py-4">Construction</th>
                  <th className="text-left font-bold text-xs uppercase tracking-widest px-6 py-4">
                    {config.materials[0]?.ratingLabel ?? "Rating"}
                  </th>
                  <th className="text-left font-bold text-xs uppercase tracking-widest px-6 py-4">Best For</th>
                  <th className="text-left font-bold text-xs uppercase tracking-widest px-6 py-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {config.materials.map((row) => (
                  <tr key={row.material} className={row.recommended ? "bg-[#E8A020]/8" : "bg-white hover:bg-gray-50"}>
                    <td className="px-6 py-4 font-semibold text-[#0F2744] align-top">
                      {row.material}
                      {row.recommended && (
                        <span className="ml-2 inline-block bg-[#E8A020] text-[#0F2744] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                          Most Common
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 font-bold text-[#2563EB] align-top whitespace-nowrap">{row.rating}</td>
                    <td className="px-6 py-4 text-gray-700 align-top">{row.bestFor}</td>
                    <td className="px-6 py-4 text-gray-500 align-top">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Why INKO ─────────────────────────────────────────────────────── */}
      {config.showWhySection !== false && (
      <section className="bg-[#0F2744] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F]">Why choose INKO</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-white sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {config.whyTitle}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/65">{config.whyIntro}</p>
          </div>

          {/* differentiator cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {config.differentiators.map((d) => (
              <div
                key={d.title}
                className="rounded-2xl border border-white/10 bg-white/[0.045] p-7 hover:border-[#E8A020]/40 hover:bg-white/[0.07] transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E8A020]/15 flex items-center justify-center mb-5">
                  <ClipboardCheck className="w-5 h-5 text-[#F1B94F]" />
                </div>
                <h3 className="font-bold text-white text-lg mb-3 leading-snug">{d.title}</h3>
                <p className="text-white/60 text-sm leading-6 mb-5">{d.copy}</p>
                <div className="space-y-2 border-t border-white/10 pt-5">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-[#FEF2F2] flex items-center justify-center shrink-0 text-[10px] font-black text-[#B91C1C]">✕</span>
                    <p className="text-xs text-white/45 leading-5">{d.contrast}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-[#E8A020]/20 flex items-center justify-center shrink-0 text-[10px] font-black text-[#F1B94F]">✓</span>
                    <p className="text-xs text-[#F1B94F] leading-5">{d.inko}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* factory capabilities */}
          {config.factoryCapabilities && config.factoryCapabilities.length > 0 && (
            <div className="mt-16 pt-14 border-t border-white/10">
              <div className="mb-10">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F] mb-3">Factory capabilities</p>
                <h3
                  className="font-display text-3xl font-black text-white sm:text-4xl"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {config.factoryTitle ?? "Built to Produce Performance Labels Consistently"}
                </h3>
                {config.factoryIntro && (
                  <p className="mt-4 max-w-2xl text-white/60 text-sm leading-7">{config.factoryIntro}</p>
                )}
              </div>
              <div className="grid gap-5 lg:grid-cols-3">
                {config.factoryCapabilities.map((cap) => (
                  <div key={cap.title} className="rounded-xl border border-white/10 bg-white/[0.035] p-6">
                    <div className="w-9 h-9 rounded-lg bg-[#E8A020]/15 flex items-center justify-center mb-4">
                      <Printer className="w-4 h-4 text-[#F1B94F]" />
                    </div>
                    <h4 className="font-bold text-white text-sm leading-snug mb-4">{cap.title}</h4>
                    <ul className="space-y-2.5">
                      {cap.lines.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-[#F1B94F] shrink-0" />
                          <span className="text-white/55 text-xs leading-5">{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* QC steps */}
          {config.qcSteps && config.qcSteps.length > 0 && (
            <div className="mt-14 pt-14 border-t border-white/10">
              <div className="mb-10">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F] mb-3">Quality control</p>
                <h3
                  className="font-display text-3xl font-black text-white sm:text-4xl"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {config.qcTitle ?? "Checkpoints From Material to Shipment"}
                </h3>
                {config.qcIntro && (
                  <p className="mt-4 max-w-2xl text-white/60 text-sm leading-7">{config.qcIntro}</p>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {config.qcSteps.map((s) => (
                  <div key={s.step} className="rounded-xl border border-white/10 bg-white/[0.035] p-5 flex flex-col">
                    <span
                      className="font-display text-3xl font-black text-[#E8A020]/60 mb-3 leading-none"
                      style={{ fontFamily: "var(--font-barlow)" }}
                    >
                      {s.step}
                    </span>
                    <p className="font-bold text-white text-xs leading-snug mb-2">{s.phase}</p>
                    <p className="text-white/45 text-xs leading-5 mt-auto">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      )}

      {/* ── Trust / credentials ───────────────────────────────────────────── */}
      {config.showTrustSection !== false && (
      <section className="bg-white pt-14 pb-20 sm:pt-16 sm:pb-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Supplier credentials</p>
            <h2
              className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {config.trustTitle}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-gray-600">{config.trustIntro}</p>
          </div>

          {/* stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {config.trustStats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-[#F4F6F8] border border-gray-100 p-6 text-center">
                <div
                  className="font-display text-4xl font-black text-[#0F2744] mb-2"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {s.value}
                </div>
                <p className="text-xs text-gray-500 leading-5">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            {/* compliance badges */}
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <FileCheck className="w-5 h-5 text-[#B8730C]" />
                <h3 className="font-bold text-[#0F2744] text-base">Compliance documents available</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {config.trustBadges.map((b) => (
                  <span
                    key={b.label}
                    className="inline-flex items-center gap-1.5 bg-[#F0FDF4] border border-[#86EFAC] text-[#15803D] text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {b.label}
                  </span>
                ))}
              </div>
            </div>

            {/* process steps */}
            <div className="rounded-2xl bg-[#F4F6F8] border border-gray-100 p-7">
              <div className="flex items-center gap-2.5 mb-5">
                <Users className="w-5 h-5 text-[#B8730C]" />
                <h3 className="font-bold text-[#0F2744] text-base">How a project moves forward</h3>
              </div>
              <ol className="space-y-4">
                {config.processSteps.map((item, i) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <span
                      className="font-display text-xl font-black text-[#E8A020] shrink-0 w-8 leading-tight"
                      style={{ fontFamily: "var(--font-barlow)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-bold text-[#0F2744] text-sm mb-0.5">{item.title}</p>
                      <p className="text-xs text-gray-500 leading-5">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link
                href={contactHref}
                className="mt-6 inline-flex items-center gap-2 bg-[#E8A020] hover:bg-[#d4911c] text-[#0F2744] font-bold px-5 py-3 rounded text-sm uppercase tracking-wide transition-colors"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Start Step 01 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ── Project review + sticky CTA ──────────────────────────────────── */}
      <section className="bg-[#F4F6F8] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C] mb-4">Before we quote</p>
              <h2
                className="font-display text-3xl font-black text-[#0F2744] uppercase mb-6"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                What We Review in Every Project
              </h2>
              <div className="space-y-3">
                {config.reviewChecklist.map((item) => (
                  <div key={item} className="flex items-start gap-3 bg-white rounded-lg p-3.5 border border-gray-100 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#E8A020] shrink-0 mt-0.5" />
                    <span className="text-[#0F2744] text-sm leading-6">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-24 space-y-5">
              <div className="bg-[#0F2744] rounded-2xl p-8 text-white">
                <Scroll className="w-9 h-9 text-[#93C5FD] mb-5" />
                <h3
                  className="font-display text-2xl font-black uppercase text-white mb-3"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  Start With an Application Review
                </h3>
                <p className="text-white/70 text-sm leading-6 mb-6">
                  Send us your packaging details and we will recommend the right construction before quoting.
                </p>
                <Link
                  href={contactHref}
                  className="block w-full text-center bg-[#E8A020] hover:bg-[#d4911c] text-[#0F2744] font-bold px-6 py-3.5 rounded text-sm uppercase tracking-wide transition-all duration-200 mb-3"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  Review My Application
                </Link>
                <Link
                  href={contactHref}
                  className="block w-full text-center border border-white/30 hover:border-white text-white font-bold px-6 py-3.5 rounded text-sm uppercase tracking-wide transition-all duration-200"
                >
                  Send Project Details
                </Link>
              </div>

              {/* spec summary */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-[#0F2744] text-sm uppercase tracking-widest mb-4">Common Specifications</h4>
                <dl className="space-y-3 text-sm">
                  {config.specItems.map(({ term, detail }) => (
                    <div key={term} className="flex justify-between gap-3 py-2 border-b border-gray-100 last:border-0">
                      <dt className="font-semibold text-[#0F2744] shrink-0">{term}</dt>
                      <dd className="text-gray-500 text-right min-w-0 break-words">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* industries */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-[#0F2744] text-sm uppercase tracking-widest mb-4">Industries Served</h4>
                <div className="flex flex-wrap gap-2">
                  {config.industriesServed.map((ind) => (
                    <span key={ind} className="bg-gray-50 border border-gray-200 text-[#0F2744] text-xs font-medium px-3 py-1.5 rounded-full">
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Common questions</p>
              <h2
                className="mt-4 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                {config.faqTitle}
              </h2>
              <p className="mt-5 leading-7 text-gray-600">{config.faqIntro}</p>
            </div>
            <div className="border-t border-gray-200">
              {config.faqs.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────────── */}
      <section className="bg-[#E8A020] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto grid items-end gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.65fr] lg:px-8">
          <div>
            <Shield className="h-10 w-10 text-[#0F2744]" aria-hidden="true" />
            <h2
              className="mt-5 font-display text-4xl font-black leading-none text-[#0F2744] sm:text-5xl"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {config.ctaTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#0F2744]/80">{config.ctaDescription}</p>
          </div>
          <div className="lg:text-end">
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2 rounded bg-[#0F2744] px-7 py-4 font-bold text-white shadow-[0_12px_30px_rgba(15,39,68,0.18)] transition-colors hover:bg-white hover:text-[#0F2744]"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {config.ctaLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Related products ─────────────────────────────────────────────── */}
      <RelatedProductsSection
        eyebrow="Related label products"
        title="Other Performance Labels to Consider"
        items={config.relatedProducts}
        viewAllHref={config.relatedViewAllHref}
        viewAllLabel={config.relatedViewAllLabel}
      />
    </>
  );
}
