import { locales, type Locale } from "@/lib/i18n";

export const localizedLocales = locales.filter((locale): locale is Exclude<Locale, "en"> => locale !== "en");

export const spanishProductSlugs = [
  "cosmetic-labels",
  "essential-oil-labels",
  "peptide-labels",
  "food-labels",
  "beverage-labels",
  "wine-spirits-labels",
  "supplement-labels",
  "pet-food-labels",
  "household-labels",
  "automotive-labels",
  "industrial-labels",
  "electronics-labels",
  "agricultural-labels",
  "paper-labels",
  "kraft-labels",
  "bopp-labels",
  "clear-labels",
  "metallic-labels",
  "pe-film-labels",
  "pet-film-labels",
  "thermal-labels",
  "waterproof-labels",
  "oil-resistant-labels",
  "freezer-labels",
  "chemical-resistant-labels",
  "high-temp-labels",
  "high-tack-labels",
  "removable-labels",
  "tamper-evident-labels",
  "resealable-labels",
  "barcode-labels",
  "roll-labels",
  "short-run-labels",
] as const;

export type SpanishProductSlug = (typeof spanishProductSlugs)[number];

export const englishToSpanishProductSlug: Record<string, SpanishProductSlug> = {
  "cosmetic-labels": "cosmetic-labels",
  "essential-oil-labels": "essential-oil-labels",
  "peptide-vial-labels": "peptide-labels",
  "food-packaging-labels": "food-labels",
  "beverage-bottle-labels": "beverage-labels",
  "wine-spirits-labels": "wine-spirits-labels",
  "supplement-labels": "supplement-labels",
  "pet-product-labels": "pet-food-labels",
  "household-cleaning-labels": "household-labels",
  "automotive-lubricant-labels": "automotive-labels",
  "industrial-chemical-labels": "industrial-labels",
  "electronics-labels": "electronics-labels",
  "agricultural-labels": "agricultural-labels",
  "paper-labels": "paper-labels",
  "kraft-paper-labels": "kraft-labels",
  "white-bopp-labels": "bopp-labels",
  "clear-bopp-labels": "clear-labels",
  "metallic-specialty-labels": "metallic-labels",
  "pe-film-labels": "pe-film-labels",
  "pet-durable-film-labels": "pet-film-labels",
  "thermal-labels": "thermal-labels",
  "waterproof-condensation-resistant-labels": "waterproof-labels",
  "oil-resistant-labels": "oil-resistant-labels",
  "freezer-labels": "freezer-labels",
  "chemical-resistant-labels": "chemical-resistant-labels",
  "high-temp-labels": "high-temp-labels",
  "high-tack-labels": "high-tack-labels",
  "removable-labels": "removable-labels",
  "tamper-evident-labels": "tamper-evident-labels",
  "resealable-wet-wipes-labels": "resealable-labels",
  "variable-data-labels": "barcode-labels",
  "custom-printed-roll-labels": "roll-labels",
  "multi-sku-short-run-labels": "short-run-labels",
};

const spanishToEnglishProductSlug = Object.fromEntries(
  Object.entries(englishToSpanishProductSlug).map(([englishSlug, spanishSlug]) => [spanishSlug, englishSlug]),
) as Record<SpanishProductSlug, string>;

const localizedStaticPaths = new Set(["/", "/about", "/blog", "/contact", "/products"]);
const productCatalogPaths = new Set([
  "/products/by-industry",
  "/products/materials",
  "/products/performance",
  "/products/roll-labels",
]);

function splitPathSuffix(path: string) {
  const suffixIndex = path.search(/[?#]/);
  return suffixIndex === -1
    ? { pathname: path, suffix: "" }
    : { pathname: path.slice(0, suffixIndex), suffix: path.slice(suffixIndex) };
}

export function getLocaleFromPathname(pathname: string): Locale {
  const locale = localizedLocales.find(
    (candidate) => pathname === `/${candidate}` || pathname.startsWith(`/${candidate}/`),
  );
  return locale ?? "en";
}

export function stripLocalePrefix(pathname: string) {
  const locale = getLocaleFromPathname(pathname);
  if (locale === "en") return pathname || "/";
  return pathname.slice(locale.length + 1) || "/";
}

export function isProductDetailPath(pathname: string) {
  return /^\/products\/[^/]+$/.test(pathname) && !productCatalogPaths.has(pathname);
}

export function getEnglishProductPathFromSpanishSlug(spanishSlug: string) {
  const englishSlug = spanishToEnglishProductSlug[spanishSlug as SpanishProductSlug];
  return englishSlug ? `/products/${englishSlug}` : undefined;
}

export function getSpanishProductPathFromEnglishPath(englishPath: string) {
  const match = englishPath.match(/^\/products\/([^/]+)$/);
  if (!match) return undefined;
  const spanishSlug = englishToSpanishProductSlug[match[1]];
  return spanishSlug ? `/es/products/${spanishSlug}` : undefined;
}

export function getProductHref(locale: Locale, englishPath: string) {
  if (locale === "en") return englishPath;
  if (locale === "es") return getSpanishProductPathFromEnglishPath(englishPath) ?? "/es/products";
  // Canonical product detail pages are English-owned until a locale has its own detail route.
  return englishPath;
}

export function getLocalizedHref(locale: Locale, path: string) {
  const { pathname, suffix } = splitPathSuffix(path);
  if (locale === "en") return path;
  if (localizedStaticPaths.has(pathname)) {
    return `/${locale}${pathname === "/" ? "" : pathname}${suffix}`;
  }
  if (productCatalogPaths.has(pathname)) {
    return `/${locale}/products${suffix}`;
  }
  if (isProductDetailPath(pathname)) {
    return `${getProductHref(locale, pathname)}${suffix}`;
  }
  return path;
}

export function getLanguageTarget(pathname: string, targetLocale: Locale) {
  const currentLocale = getLocaleFromPathname(pathname);
  let canonicalPath = stripLocalePrefix(pathname);

  if (currentLocale === "es" && isProductDetailPath(canonicalPath)) {
    canonicalPath = getEnglishProductPathFromSpanishSlug(canonicalPath.slice("/products/".length)) ?? "/products";
  }

  if (isProductDetailPath(canonicalPath)) {
    return getProductHref(targetLocale, canonicalPath);
  }

  if (/^\/blog\/[^/]+$/.test(canonicalPath)) {
    return targetLocale === currentLocale ? pathname : getLocalizedHref(targetLocale, "/blog");
  }

  return getLocalizedHref(targetLocale, canonicalPath);
}
