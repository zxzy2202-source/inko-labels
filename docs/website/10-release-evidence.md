# Release Evidence

- Status: Local candidate verified; production release not performed
- Updated: 2026-07-25
- Preview: `http://localhost:3000/products/variable-data-labels`

## Passed

- Production build completed with lint and type checks; 194 static pages generated.
- Page, contact route, related pages and both referenced images return HTTP 200.
- Browser DOM confirms one H1, all major sections, six visible FAQs and the primary CTA.
- CTA navigates to the page-specific contact preset.
- Preset selects `Variable data / barcode`, loads scanner/environment context and includes source, range, verification, waste/replacement, roll and data-retention prompts.
- Submit button reads `Submit variable-data test brief`.
- Desktop browser console: zero errors and zero warnings during the checked flow.
- Mobile viewport: 390 px viewport and 390 px document width on both product and contact pages.
- Invalid API submission returns HTTP 400 and `Please complete the required project fields.`
- No screenshots were captured, following the user preference.
- Homepage packaging gallery now contains seven linked application images. Browser checks confirmed all seven loaded with non-zero natural width.
- The four added image assets and their essential-oil, beverage, supplement and pet-product destination pages return HTTP 200.
- After the gallery expansion, the 390 px mobile viewport still has a 390 px document width and the browser console remains free of errors and warnings.
- The three remaining specialty/production entries were also converted to image-and-copy cards, bringing the homepage application display to ten visual entries.
- Chemical-resistant, variable-data and machine-ready-roll reference images loaded with non-zero natural width; their assets and destination pages return HTTP 200.

## Not Proven

- Successful production email/CRM delivery was not triggered in this task.
- Production HTTPS, canonical, image delivery and form behavior were not fresh-read from a deployed URL.
- GA4/GTM events, CRM qualification and sales acceptance are not configured or verified here.
- GSC ranking and index coverage are unavailable.

These gaps prevent describing the local candidate as a verified production release.

## HOME-01 Local Candidate

- Production build passed with lint and type checks; 194 static pages generated.
- Local homepage returns HTTP 200 with the expected title, description, H1, canonical and Organization/WebSite/FAQPage schemas.
- Desktop viewport: 1440 px viewport and 1440 px document width.
- Mobile viewport: 390 px viewport and 390 px document width.
- The primary hero CTA opens `/contact` with `context=Custom Label Project`, `sourcePage=/` and the form anchor.
- The first FAQ expands and exposes its answer in the browser DOM.
- Browser console: zero errors and zero warnings.
- Twelve key internal destinations return HTTP 200.
- No screenshots were captured, following the user preference.

Production deployment, successful email/CRM delivery, analytics events and GSC results were not verified in this homepage pass.

## International Link Repair

- Production build passed with lint and type checks; 194 static pages generated.
- Fifteen local source pages were crawled: eight homepages and seven localized product lists.
- Before repair, five retired product slugs produced 30 final 404 results across six locale product lists.
- After repair, every source page returned HTTP 200 and the followed internal-link crawl reported zero final 404 results.
- A broader recursive crawl discovered 102 reachable internal HTML routes from the eight language homepages and also reported zero final 404 results.
- Browser verification on `/fr/products` confirmed the canonical product cards and successful navigation to `/products/cosmetic-labels`.
- At 390 px, the French product list and destination product page both retained a 390 px document width.
- Browser console reported zero errors and zero warnings.
- No screenshots were captured, following the user preference.

The production domain, deployed hreflang graph and search-engine index state were not verified in this local pass.

## ES Product Gallery

- Local preview `/es/products` returns HTTP 200 with the title `Catálogo de Etiquetas Personalizadas | INKO`.
- The gallery renders 17 image-and-copy product cards: nine by industry and eight by material/performance.
- All 17 card images have non-zero natural width after the page is scrolled and every card includes descriptive alt text.
- All 17 Spanish product-detail destinations return HTTP 200.
- Mobile browser check: 390 px viewport and 390 px document width.
- Browser console: zero errors and zero warnings.
- No screenshots were captured, following the user preference.

Production image delivery, deployed metadata and GSC performance remain unverified.

## Multilingual Product Galleries

- Local routes `/fr/products`, `/de/products`, `/pt/products`, `/ru/products`, `/ja/products` and `/ar/products` returned HTTP 200.
- Each page rendered 17 localized image-and-copy product cards with no English product-card titles.
- All 17 unique linked product destinations returned HTTP 200.
- French and Arabic browser checks loaded all 17 gallery images with non-zero natural width.
- Mobile checks at 390 px showed no horizontal overflow in either LTR or RTL layouts.
- Arabic product content computed as RTL for both the H1 and card headings.
- Browser console reported zero errors and zero warnings.
- No screenshots were captured, following the user preference.

Production delivery, translated product-detail ownership, deployed hreflang reciprocity and GSC performance remain unverified.

## Three-Level Product Presentation

- Local preview: `http://localhost:3010`.
- The verified path now uses image-and-copy presentation across homepage, `/products`, aggregation hubs and product-detail pages.
- `/products` renders four visual product-family paths and eight visual high-intent routes.
- Aggregation coverage: 13 industry routes, six material routes, seven performance routes and five roll-label routes.
- The first seven industry cards follow the current customer priority: beverage, food, supplement, cosmetic, pet, essential oil and industrial.
- Generic detail-page breadcrumbs identify their owning aggregation hub, and the secondary exploration action returns to `/products`.
- The generic dynamic route excludes the three dedicated support slugs; production HTML confirms dedicated content for multi-SKU short runs, oil resistance and waterproof/condensation use.
- HTTP 200 matrix passed for the homepage, products hub, four aggregation hubs, representative generic detail route and all three dedicated support routes.
- Node 24 production build passed with 194 static pages. TypeScript passed, and lint reported only the existing `components/WhatsAppFloat.tsx` raw `<img>` warning.
- Browser image checks passed on the products hub, each aggregation family, the representative generic detail page and the oil-resistant dedicated page.
- Desktop and 390px mobile checks found no horizontal overflow. Checked sessions reported zero console errors and zero warnings.
- Evidence images: `output/playwright/products-hub-image-text-1440-20260725.png`, `output/playwright/products-hub-image-text-390-20260725.png`, `output/playwright/products-by-industry-image-text-1440-20260725.png`, `output/playwright/products-by-industry-image-text-390-20260725.png` and `output/playwright/product-detail-image-text-1440-20260725.png`.

This remains a local production candidate. Production deployment, live inquiry delivery, analytics/CRM attribution and conversion uplift were not verified or claimed.

## PERF-01 Waterproof and Condensation-Resistant Labels

- Local preview: `http://localhost:3010/products/waterproof-condensation-resistant-labels`.
- Existing canonical ownership was preserved; no second waterproof-label page or URL was introduced.
- Fresh source records used: waterproof knowledge revision 5, SEO ledger revision 35, six-page card revision 5, ICP revision 41, product-layer revision 3 and evidence register revision 7.
- Node 24 production build passed with 194 static pages. TypeScript passed; lint reported only the pre-existing `components/WhatsAppFloat.tsx` raw `<img>` warning.
- Product and contact routes returned HTTP 200. The page rendered one H1 and Organization, BreadcrumbList, Product and FAQPage schemas.
- Title, meta description and self-canonical matched the PERF-01 ledger. The canonical appears in the sitemap, and robots references that sitemap.
- Desktop and 390px mobile checks found no horizontal overflow, content overlap, console errors or console warnings.
- All seven page images loaded with non-zero natural width after normal scrolling. Full-page screenshot capture can retain lazy-load placeholders for below-viewport related cards; browser scrolling verified the underlying resources.
- The primary CTA opened the waterproof contact preset with source attribution. The form contained all six wet-use inputs, the page-specific submit label and required privacy consent.
- Anonymous `dataLayer` checks captured CTA clicks, form start and validation failure without sending form values or contact information.
- An empty API request returned HTTP 400. A valid synthetic local request reached the delivery branch and returned the expected HTTP 503 because `RESEND_API_KEY` is absent; no external message was sent.
- Evidence images: `output/playwright/waterproof-condensation-page-1440-20260725.png` and `output/playwright/waterproof-condensation-page-390-20260725.png`.

This is a verified local production candidate, not a verified production release. Successful production email/CRM delivery, deployed analytics tags, GA4/GTM receipt, consent-mode behavior, production HTTPS/canonical delivery and GSC index/query data remain P0 release checks. No conversion uplift is claimed.

## 2026-07-25 Detail-Page Method Pass

- Preview: `http://localhost:3010/products/waterproof-condensation-resistant-labels`.
- Screenshots: `output/playwright/waterproof-design-v2-1440x900-20260725.png`, `output/playwright/waterproof-design-v2-final-390-20260725.png` and `output/playwright/waterproof-design-v2-risk-390-20260725.png`.
- Desktop screenshot shows the three decision signals, chilled bottle image and both hero actions in the first viewport.
- Mobile screenshot shows primary CTA before the signal strip; the risk matrix becomes stacked records without horizontal overflow.
- Browser result: client width 390, document width 390, one H1, 7 images and 7 loaded images, schema types Organization/BreadcrumbList/Product/FAQPage, four risk rows and zero console errors/warnings.
- Secondary CTA scrolled to `#review` and recorded `cta_clicked` with page, source, location, label and preset properties only.
- Build and type checks passed; lint has only the pre-existing `WhatsAppFloat.tsx` warning.

This remains a local candidate. Production email/CRM delivery, deployed analytics receipt, consent-mode behavior, HTTPS/canonical delivery and GSC data remain unverified; no conversion uplift is claimed.
