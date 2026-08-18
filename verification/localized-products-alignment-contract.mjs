const previewPort = process.env.INKO_PREVIEW_PORT ?? "3111";
const locales = ["es", "fr", "de", "pt", "ru", "ja", "ar"];

const requiredMarkers = [
  'data-localized-catalog="english-aligned"',
  'data-catalog-hero="reference-adapted"',
  'data-catalog-nav="true"',
  'data-latest-programs="true"',
  'data-category-paths="true"',
  'data-requirement-review="true"',
  'data-order-process="true"',
  'id="category-faqs"',
  'data-inquiry-band="true"',
];

for (const locale of locales) {
  const route = `/${locale}/products`;
  const response = await fetch(`http://127.0.0.1:${previewPort}${route}`);

  if (!response.ok) {
    throw new Error(`${route} request failed with status ${response.status}`);
  }

  const html = await response.text();
  const missing = requiredMarkers.filter((marker) => !html.includes(marker));
  if (missing.length > 0) {
    throw new Error(`${route} is missing English-aligned catalog markers: ${missing.join(", ")}`);
  }

  const h1Count = (html.match(/<h1\b/g) ?? []).length;
  if (h1Count !== 1) {
    throw new Error(`${route} must render exactly one h1; found ${h1Count}`);
  }

  const sourcePage = encodeURIComponent(route);
  const inquiryMarker = `/${locale}/contact?preset=custom-label-project&amp;context=product-catalog&amp;sourcePage=${sourcePage}#project-form`;
  if (!html.includes(inquiryMarker)) {
    throw new Error(`${route} is missing its qualified localized inquiry link.`);
  }

  const expectedFirstProductHref = locale === "es"
    ? "/es/products/cosmetic-labels"
    : "/products/cosmetic-labels";
  if (!html.includes(`href="${expectedFirstProductHref}"`)) {
    throw new Error(`${route} must link product cards to ${expectedFirstProductHref}.`);
  }
}

console.log("Localized product catalog alignment contract passed for all seven locales.");
