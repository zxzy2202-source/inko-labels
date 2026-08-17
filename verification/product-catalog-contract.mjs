const previewPort = process.env.INKO_PREVIEW_PORT ?? "3111";
const response = await fetch(`http://127.0.0.1:${previewPort}/products`);

if (!response.ok) {
  throw new Error(`Product catalog request failed with status ${response.status}`);
}

const html = await response.text();

const requiredMarkers = [
  'data-catalog-hero="reference-adapted"',
  'data-catalog-nav="true"',
  'Latest label programs',
  'data-latest-programs="true"',
  'data-category-paths="true"',
  'Popular custom label categories',
  'data-requirement-review="true"',
  'data-order-process="true"',
  'How to start your label order',
  'data-inquiry-band="true"',
  'aria-label="Product category paths"',
  '/products/by-industry',
  '/products/materials',
  '/products/performance',
  '/products/roll-labels',
  'preset=custom-label-project',
  'sourcePage=%2Fproducts',
  'min-h-11',
  '>Order<',
  '>Quote<',
];

const missingMarkers = requiredMarkers.filter((marker) => !html.includes(marker));

if (missingMarkers.length > 0) {
  throw new Error(`Missing product catalog markers: ${missingMarkers.join(", ")}`);
}

console.log("Product catalog contract passed.");
