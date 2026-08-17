const previewPort = process.env.INKO_PREVIEW_PORT ?? "3111";

const routes = [
  "/products/by-industry",
  "/products/materials",
  "/products/performance",
  "/products/roll-labels",
];

for (const route of routes) {
  const response = await fetch(`http://127.0.0.1:${previewPort}${route}`);

  if (!response.ok) {
    throw new Error(`${route} returned ${response.status}`);
  }

  const html = await response.text();
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? html;
  const encodedRoute = encodeURIComponent(route);

  const requiredMarkers = [
    'data-catalog-hub="reference-adapted"',
    'data-catalog-nav="true"',
    'data-featured-routes="true"',
    'data-value-banner="true"',
    'data-catalog-route-grid="true"',
    'data-application-scenes="true"',
    'data-project-inputs="true"',
    'data-project-inquiry="true"',
    'data-order-process="true"',
    'data-selection-options="true"',
    'data-project-gallery="true"',
    'data-category-strengths="true"',
    'name="catalog-name"',
    'name="catalog-email"',
    'name="catalog-message"',
    'preset=custom-label-project',
    `sourcePage=${encodedRoute}`,
    `data-source-page="${route}"`,
    'scroll-mt-24',
    'aria-label="Product category navigation"',
    'min-h-11',
  ];

  const missing = requiredMarkers.filter((marker) => !main.includes(marker));
  if (missing.length > 0) {
    throw new Error(`${route} is missing: ${missing.join(", ")}`);
  }

  const forbiddenMarkers = [
    'href="/contact"',
    "Latest category routes",
    "most active routes",
    "transition-all",
    "rounded-[22px]",
  ];

  const forbidden = forbiddenMarkers.filter((marker) => main.includes(marker));
  if (forbidden.length > 0) {
    throw new Error(`${route} still contains: ${forbidden.join(", ")}`);
  }

  const routeCards = [...main.matchAll(/data-route-href="([^"]+)"/g)].map((match) => match[1]);
  if (new Set(routeCards).size !== routeCards.length) {
    throw new Error(`${route} repeats a product route in the complete category grid.`);
  }
}

const rollResponse = await fetch(`http://127.0.0.1:${previewPort}/products/roll-labels`);
const rollHtml = await rollResponse.text();
const rollMain = rollHtml.match(/<main[\s\S]*?<\/main>/)?.[0] ?? rollHtml;

if (rollMain.includes('data-route-href="/products/roll-labels"')) {
  throw new Error("Roll-label hub still renders a card linking to itself.");
}

if (rollMain.includes('href="#more-routes"')) {
  throw new Error("Roll-label hub still renders the obsolete More routes anchor.");
}

if (!rollMain.includes("WhatsApp Wendy. Contact Wendy on WhatsApp")) {
  throw new Error("WhatsApp accessible name does not include the visible label.");
}

console.log("Catalog hub contract passed.");
