# Implementation Log

- Status: Implemented locally
- Updated: 2026-07-23
- Input: `00-knowledge-baseline.md`, `03-page-ledger.md`
- Owner: frontend implementation under build-independent-site

## PERF-07

- Added `components/VariableDataLabelsPage.tsx` and routed `/products/variable-data-labels` to the dedicated component.
- Added answer-first hero copy, field-type explanation, seven-step controlled workflow, failure/control matrix, test-batch inputs, evidence boundary, FAQs, related links and repeated test-batch CTAs.
- Added self-canonical metadata, primary/supporting keywords, Open Graph data, FAQPage and BreadcrumbList JSON-LD.
- Replaced unsupported generic product claims for universal scanner compatibility, fixed barcode dimensions, GS1 certification, fixed MOQ and fixed lead time.
- Added the `variable-data-labels` contact preset with source, code, uniqueness, scanner, waste/replacement, roll and data-retention fields.
- Fixed preset form copy and submit-button behavior so non-cosmetic presets are no longer labelled as cosmetic briefs.

## HOME-01

- Replaced internal information-architecture language with customer-facing navigation and buying guidance.
- Rewrote the hero around `custom printed labels`, package formats, qualified B2B buyers and the conditions that determine a label construction.
- Replaced the generic hero visual with the existing packaged-label showcase and converted the former image strip into linked application examples.
- Reorganized the page into four starting points, featured packaging applications, a four-step project workflow, printing/finishing context, visible FAQs and a qualified project-review CTA.
- Added project context and homepage source attribution to both primary CTA links.
- Added WebSite and FAQPage JSON-LD while preserving the global Organization schema.
- Removed heading-level markup from the compact project-input strip so the document outline reflects real page sections.
- Expanded the homepage packaging gallery from three to seven linked application images: cosmetic, food, industrial, essential oil, beverage, supplement and pet-product labels.
- Kept chemical resistance, variable data and machine-ready rolls as separate technical-entry links after the visual packaging gallery.
- Converted the remaining chemical-resistant, variable-data and machine-ready-roll entries from text-only links into image-and-copy cards using scoped local reference assets.

## Assets

Existing local application and production reference images were reused. Captions intentionally describe them as references rather than verified project or factory evidence.

## Validation

- `npm.cmd run build`: passed; 194 static pages generated.
- Internal linked pages and both image assets: HTTP 200.
- API missing-required-fields path: HTTP 400 with a clear error response.

## International Link Repair

- Replaced six duplicated locale-specific product arrays with the shared `catalogPaths` source of truth.
- Updated French, German, Portuguese, Russian, Japanese and Arabic product cards to use current canonical product titles and URLs.
- Removed unsupported legacy card ownership for pharmaceutical, candle, cannabis and holographic slugs instead of routing buyers to unrelated pages.
- Replaced redirect-dependent legacy links for food, beverage, pet, industrial, automotive and film-material categories with direct canonical destinations supplied by the central catalog.
- Preserved the localized product-list routes while keeping product-detail ownership on existing global pages until translated detail routes are implemented.

### International Validation

- `npm.cmd run build`: passed; 194 static pages generated.
- Followed-link crawl across 15 home and product-list sources: zero final 404 results.
- Recursive crawl from all eight language homepages: 102 reachable internal HTML routes, zero final 404 results.

## ES Product Gallery

- Rebuilt `/es/products` as a Spanish product gallery with image-and-copy cards for nine industry applications and eight material/performance paths.
- Added stable 4:3 image windows, descriptive alt text, Spanish application copy, visible category labels and direct detail actions.
- Reused the existing local packaging image library through `getProductCardImage`, adding material aliases for paper, kraft, BOPP, clear and metallic entries.
- Replaced fixed trust-bar claims with four project-input prompts: container, exposure, finish and roll/application format.
- Set an absolute page title to prevent the root layout from duplicating the brand suffix.

### ES Gallery Validation

- `npm.cmd run build`: passed; 194 static pages generated.
- Browser DOM: 17 product cards, 17 image alts and all 17 images loaded after scrolling.
- Product detail URLs: 17/17 returned HTTP 200.
- Mobile viewport: 390 px viewport and 390 px document width.
- Browser console: zero errors and zero warnings.
- No screenshots were captured, following the user preference.

## Multilingual Product Galleries

- Added one shared image-catalog component for French, German, Portuguese, Russian, Japanese and Arabic product hubs.
- Added localized metadata, hero copy, project-input prompts, section copy, 17 product descriptions, card labels, detail actions and CTAs for each locale.
- Replaced the previous English text-only cards with nine localized industry cards and eight localized material/performance cards per page.
- Kept product-detail ownership on the existing global canonical routes because only Spanish currently has localized detail pages.
- Added logical start-side positioning and spacing so the same component supports LTR and Arabic RTL layouts.

### Multilingual Gallery Validation

- `npm.cmd run build`: passed; 194 static pages generated.
- All six product hubs returned HTTP 200 with unique localized absolute titles.
- Each hub rendered 17 product links and 18 total images including the site logo; no English product-card title remained.
- All 17 unique product destinations returned HTTP 200.
- Browser checks confirmed 17/17 gallery images loaded in French and Arabic.
- French and Arabic mobile viewports: 390 px viewport and 390 px document width.
- Arabic H1 and card headings computed as RTL.
- Browser console: zero errors and zero warnings.
- No screenshots were captured, following the user preference.
- Real-browser product-card navigation: passed.
- Mobile horizontal overflow and browser console checks: passed.

## 2026-07-25 Product and Customer Layer Optimization

- Updated the homepage, products hub, OEM/ODM solution, contract-manufacturer solution and contact flow from the current product-layer and ICP documents.
- Added multi-brand, machine-ready supply as the dominant repeat-supply route for factories managing multiple customers, SKUs, languages and approval chains.
- Prioritized custom printed roll labels plus beverage, food, supplement and cosmetic application routes in the high-intent product list.
- Kept tamper-evident and chemical-resistant routes evidence-first: the page asks for test conditions and does not make unconditional performance claims.
- Added dedicated supply-review contact presets, source attribution and buyer-specific CTA labels for OEM/ODM and contract-manufacturing paths.
- Updated the knowledge baseline, page ledger and homepage design specification with the 2026-07-25 source revisions and public-language boundary.

### Layer-Update Validation

- `tsc --noEmit`, lint and the Node 24 production build passed; 194 static pages generated.
- Six affected English/global and Arabic routes returned HTTP 200.
- Playwright verified desktop and 390px mobile layouts, supply-review prefill, high-intent route order, image loading and a clean browser console.
- Mobile document width matched client width; no horizontal overflow was detected.
- Mechanical CRO audit: 90/100. The score is directional and is not treated as proof of conversion uplift.

## 2026-07-25 Three-Level Product Presentation

- Extended the homepage image-and-copy treatment through the complete English buying path: homepage, `/products`, four aggregation hubs and product-detail pages.
- Kept the homepage selective: repeat-supply and high-priority buyer routes lead, while the products hub carries the broader product-family choice.
- Rebuilt `/products` with four visual ownership paths plus eight high-intent image-and-copy routes. Each route pairs the offer with the operating condition a buyer should review.
- Rebuilt the industry, material, performance and roll-label hubs as visual catalogs covering all 31 owned routes, with stable 4:3 media, descriptive alt text and responsive one/two/three-column layouts.
- Ordered the industry hub around the current customer priority: beverage, food, supplement, cosmetic, pet, essential oil and industrial buyers, followed by secondary applications.
- Added aggregation ownership to product breadcrumbs and kept detail pages focused on construction, use conditions, proof boundaries and the next specification action.
- Corrected the secondary detail-page action so `Explore product paths` returns to `/products` instead of opening an unrelated contact flow.
- Excluded the three dedicated support-page slugs from the generic `[slug]` static parameter list. This prevents generated generic pages from overwriting the multi-SKU, oil-resistant and waterproof dedicated routes during the production build.

### Three-Level Validation

- `tsc --noEmit`: passed.
- `next lint`: passed with one pre-existing raw `<img>` warning in `components/WhatsAppFloat.tsx`; newly added product media uses `next/image`.
- Node 24 production build: passed; 194 static pages generated.
- The homepage, products hub, four aggregation hubs, a representative generic detail page and all three dedicated support pages returned HTTP 200.
- Dedicated-copy checks confirmed that all three support pages render their own content and do not contain the generic product-page introduction.
- Browser checks confirmed the product hub, all four aggregation hubs, a generic detail page and a dedicated detail page load their image sets without failed images.
- Desktop and 390px mobile checks found no horizontal overflow; checked browser sessions reported zero console errors and zero warnings.

## 2026-07-25 PERF-01 Detail-Page Method Pass

- Fresh-read `独立站详情页设计技巧-视频文案整理` revision 2 and translated only its transferable method: five-second first-screen clarity, scenario framing, pain-to-control comparison and long-tail placement.
- Rejected DTC-only checkout patterns and unsupported video claims (`10x`, `6%`, `3,000+`, factory years, certifications, review counts and free samples) because they do not belong to the label knowledge or evidence register.
- Added optional `heroSignals` and `riskMatrix` capabilities to `ProductSupportPage`; only PERF-01 passes these props, so other product pages keep their existing content path.
- Added three first-screen decision signals: exposure, real test object and approval boundary.
- Added a responsive failure-to-control comparison covering chilled edge lift, wet-handling print damage, ice-water movement and film-only false confidence.
- Reordered the hero CTA block on mobile so the primary and secondary actions appear before the signal strip; desktop retains the signal-first scan order.

### Detail-Page Method Validation

- `tsc --noEmit`: passed.
- Node 24 production build: passed; 194 static pages generated.
- Existing lint warning only: `components/WhatsAppFloat.tsx:28` raw `<img>`.
- Local page returned HTTP 200 after the final build.
- Temporary browser inspection confirmed 390px client/document width, one H1, 7/7 loaded images, four schemas, four desktop risk rows, CTA routing, `#review` scroll and anonymous `cta_clicked` event; console errors/warnings: zero.

## PERF-01 Waterproof and Condensation-Resistant Labels

- Implemented the existing canonical owner at `/products/waterproof-condensation-resistant-labels`; no competing waterproof URL was created.
- Fresh-read the 2026-07-25 product-layer and customer-layer records plus the current waterproof knowledge, SEO allocation, page card and evidence register before changing the page.
- Reworked the U.S. English page around the buyer task: define the water source, application state, temperature cycle, package, exposure duration and pass criteria before recommending a construction.
- Replaced broad waterproof positioning with four distinct wet-use scenarios: humidity, chilled condensation, splash/wiping and ice-water or immersion exposure.
- Added a four-stage `Apply -> Expose -> Inspect -> Approve` validation strip and retained the EVD-02 `Needs Validation` boundary. The page does not promise universal waterproof, ice-bucket, immersion, dishwasher or outdoor performance.
- Added page-specific title, description, H1, Product, FAQPage and three-level BreadcrumbList data while preserving the global Organization schema.
- Added anonymous CTA and form events through `window.dataLayer`. Event payloads contain event names, page/context labels and validation field names only; message content and contact values are not included.
- Expanded the waterproof contact preset to collect the six decision inputs and added required privacy consent. The inquiry API rejects submissions that do not carry `privacyConsent=accepted`.
- Reused the existing chilled-beverage packaging image as a real product/application reference and kept related routes as image-and-copy cards.

### PERF-01 Validation

- `tsc --noEmit`: passed.
- `next lint`: passed with one pre-existing raw `<img>` warning in `components/WhatsAppFloat.tsx`.
- Node 24 production build: passed; 194 static pages generated.
- Product and contact routes returned HTTP 200; an empty inquiry returned the expected HTTP 400.
- Desktop and 390px mobile browser checks found no horizontal overflow, console errors or console warnings.
- CTA routing, wet-use preset content, privacy consent and anonymous `dataLayer` events were verified in a real browser.
- A successful production email/CRM handoff was not tested because the local environment does not contain `RESEND_API_KEY`.

## 2026-07-28 Multi-SKU Page and Preview Recovery

- Migrated `/products/multi-sku-short-run-labels` from the legacy support renderer to the shared product-detail template with a dedicated version-control configuration.
- Added SKU/version matrix guidance, per-SKU quantities, artwork revision and approval ownership, barcode and language mapping, roll/carton separation, release gates and repeat-order identity.
- Removed fixed MOQ, fixed turnaround, sample-time and unconditional production-method claims; quantity, timing and production path remain project-review decisions.
- Added page-specific canonical, Open Graph, Twitter and FAQ metadata while preserving the existing inquiry preset and source attribution.
- Corrected a duplicate Products breadcrumb found during independent review.
- Diagnosed a production-only React hydration failure after the initial preview. The same route rendered without errors in development mode, identifying inconsistent production assets rather than a stable component error.
- Stopped concurrent preview processes, rebuilt the complete production output and restarted the production preview so HTML and client chunks came from one build.

### Multi-SKU and Preview Validation

- `tsc --noEmit`: passed.
- `git diff --check`: passed for the Multi-SKU component and route.
- Production build: passed; 194 static pages generated.
- Production route returned HTTP 200 with one H1, one canonical and one FAQPage schema.
- Desktop and 390px mobile checks passed before handoff with all images loaded and no horizontal overflow or clipping.
- Post-recovery browser verification: complete page rendered, zero JavaScript exceptions, zero console errors and no failed resources.
- Independent verification: passed after the breadcrumb correction.
- Optimization commit: `393706c` (`feat: standardize product pages and inquiry flows`).
- Repository push and production deployment were not requested.

## 2026-07-28 Optional Product Hero Carousel Pilot

- Extended the shared product-detail template with an optional application-image carousel while preserving the existing static Hero as the default for every page without carousel configuration.
- Enabled the three-image pilot only on `/products/oil-resistant-labels`, reusing local cosmetic, essential-oil and industrial-label application images with descriptive alt text and exposure-context captions.
- Removed the oil-resistant page's duplicate Product detail image block because its essential-oil image is now represented in the Hero carousel.
- Added accessible previous, pause/resume, next and direct-slide controls, plus six-second automatic rotation, reduced-motion handling and automatic pause during hover or keyboard focus.
- Moved the desktop WeChat/WhatsApp controls above the Hero trust bar so the global contact actions no longer cover product-review prompts.
- Kept the original static Hero configuration in place as a fallback and verified the waterproof/condensation-resistant page still renders one Hero image without carousel controls.

### Hero Carousel Validation

- `tsc --noEmit`: passed.
- Production build: passed; 194 static pages generated.
- Exact desktop viewport `1440x900`: one carousel, six controls and three loaded images; no horizontal overflow or clipped controls.
- Manual navigation changed image 1 to image 2 and the pause control changed to the resume state; automatic rotation also changed image 1 to image 2 after 6.5 seconds.
- Hover, keyboard focus and reduced-motion tests each remained on image 1 after 6.5 seconds. The focus test also moved the pointer outside the carousel while a control retained focus, confirming the independent pause states do not clear each other.
- Desktop geometry confirmed a 90.25 px gap between the floating contact group (`bottom: 740`) and trust bar (`top: 830.25`); rectangle intersection was false.
- Exact mobile viewport `390x844`: document width matched the 390 px viewport, the 358 px carousel and every control remained inside the viewport, and all three images loaded.
- The desktop floating contact group remained hidden on mobile, and the oil-resistant page rendered no duplicate Product detail block.
- Static fallback verification: zero carousels, zero carousel controls and one loaded Hero image on `/products/waterproof-condensation-resistant-labels`.
- Browser verification reported no blocking console errors; both checked product routes returned HTTP 200.
- Local production preview: `http://127.0.0.1:3001/products/oil-resistant-labels`.
- No commit, repository push or production deployment was requested for this pilot.

## 2026-07-28 English Homepage Project-Routing Optimization

- Replaced the English homepage's overlapping supply-route, product-category and packaging-application entry sections with one compact project router while leaving every localized homepage on its existing translated structure.
- Added a two-mode route selector for label requirements and packaging applications. The interface exposes four substantiated local-image routes in each mode without introducing new product claims or external media dependencies.
- Added three project-status entry points for artwork-ready projects, material guidance and construction comparison. Each route carries a dedicated contact preset, context and source-page value into the existing inquiry form.
- Added a buyer-side readiness checklist and a four-step review sequence covering project details, artwork and construction, sample/specification review and production release.
- Kept the existing navy/amber visual language, Barlow Condensed and DM Sans typography, local product photography, square-edged operational controls and cautious review-based copy.
- Preserved the existing Hero, project-input trust band, capability evidence, FAQ and final inquiry CTA rather than rebuilding the established homepage system.

### Homepage Validation

- `npx.cmd tsc --noEmit`: passed.
- Production build: passed; compilation, lint/type validation and generation of 194/194 static pages completed.
- Exact desktop viewport `1440x900`: document width was 1425 px after scrollbar allocation, the router rendered once, all controls and route content stayed within the viewport, and all visible images loaded.
- Desktop interaction: switching from `By label need` to `By application` changed all four route titles and images; the selected state changed through `aria-pressed`; the readiness checkbox changed from zero to one selected item.
- Exact mobile viewport `390x844`: document width matched the viewport, no checked element extended outside the viewport, both route modes rendered in a single-column card layout, and all eight mode-specific images loaded after their sections entered the viewport.
- All three project-status links preserved the expected `/contact` target, `preset`, `context`, `sourcePage=%2F` and `#project-form` fragment.
- Contact-flow verification opened all three destinations and confirmed that `artwork-ready`, `material-guidance` and `construction-comparison` each loaded the matching project label, dedicated message scaffold and submit action rather than falling back to the general form.
- Each verified contact route also retained its expected project context and `/` source-page value, with zero runtime errors and zero `console.error` calls.
- Spanish homepage regression: the English project router count remained zero while the translated category chooser and packaging-application sections remained present; document width stayed within the desktop viewport.
- Browser checks recorded zero runtime errors and zero `console.error` calls for the checked English desktop, English mobile and Spanish desktop scenarios.
- Verification evidence: `verification/homepage-verify.ps1` and `verification/homepage-results.json`.
- Local production preview: `http://127.0.0.1:3001/`.
- No commit, repository push or production deployment was requested for this homepage update.

## 2026-07-28 English Contact Inquiry-Flow Optimization

- Reorganized the English `/contact` inquiry into three continuous sections: contact and company, application and package, and order and production. The page remains one native form so buyers can review all fields without a locked multi-step flow.
- Added persistent section status (`Not started`, `In progress`, `Complete`), active-step navigation, a desktop project summary and a final review panel derived entirely from the existing required fields.
- Added clear request-focus feedback for the homepage `artwork-ready`, `material-guidance` and `construction-comparison` presets, including their dedicated guidance, default values, message scaffolds and submit labels.
- Initialized the client summary from the form's actual preset defaults so prefilled application method, environment and message values are represented before the buyer edits the form.
- Kept all existing field names, `/api/inquiry` payload behavior, Zod validation, honeypot, privacy consent, analytics events and cautious material/performance wording unchanged.
- Preserved localized Contact pages independently; the new English modules do not render on `/es/contact`.
- Added an isolated Edge/CDP verification workflow with a temporary profile and browser translation disabled to prevent translated option values or stale browser state from contaminating results.
- Made the section navigator sticky on mobile while retaining the desktop summary-led layout, so progress remains visible during long-form completion.
- Keyed the form by the active preset so client-side preset clearing remounts the uncontrolled fields and removes stale default values.
- Upgraded the verification workflow from observation-only JSON capture to an assertion gate that returns a non-zero exit code for any contract failure.

### Contact Validation

- `npx.cmd tsc --noEmit`: passed.
- Production build: passed; compilation, lint/type validation and generation of 194/194 static pages completed.
- External-font scan: no `fonts.googleapis.com`, `fonts.gstatic.com` or external CSS `@import` references found.
- Final assertion-gate run: passed with exit code 0 and an empty `failures` array.
- Exact desktop viewport `1440x900`: three fieldsets rendered, the document stayed within the viewport, and no visible form control was clipped.
- All three homepage presets loaded the expected request focus, submit action, source-page value and preset-specific default content; an unknown preset safely fell back to the general form.
- Filling the required fields changed all three sections to `Complete`, updated the summary to `3 of 3 sections complete`, and reflected company, application and quantity values in the review interface.
- Navigation verification confirmed both direct section-button clicks and field focus update `aria-current="step"` to the active section.
- Native privacy validation blocked submission while unchecked and moved focus to the consent field. With consent accepted and local mail configuration absent, the API error remained visible while the entered company and quantity values were preserved.
- Exact mobile viewport `390x844`: document width matched the viewport, no checked control was clipped, and the 540 px section track remained intentionally available through horizontal scrolling inside its 358 px navigation container.
- After scrolling to the final section on mobile, the navigation remained `position: sticky` at 80 px from the viewport top.
- Client-side `Clear focus` verification restored the general submit action and cleared the preset-owned application method, environment and message defaults.
- Spanish Contact regression: `/es/contact` retained its Spanish heading, matched the 390 px viewport and rendered none of the new English modules.
- Browser verification recorded zero runtime exceptions and zero `console.error` calls.
- Verification evidence: `verification/contact-page-verify.mjs` and `verification/contact-page-results.json`.
- Local production preview: `http://127.0.0.1:3001/contact`.
- No commit, repository push or production deployment was requested for this contact update.

## 2026-07-29 English Capabilities Buyer-Path Optimization

- Rebuilt the English `/capabilities` page from an equipment-led promotion page into a buyer-facing production-control map covering print and color, construction and protection, die cutting and matrix removal, inspection, slitting and finished-roll delivery.
- Added six required project inputs, four documented control routes, eight machine-ready roll inputs, a five-stage project workflow and an explicit evidence boundary for construction, application and acceptance criteria.
- Reused two existing local production images as process context and stated that the images do not establish throughput, defect rate or application performance.
- Removed unsupported absolute quality claims, fixed delivery timing, free-sample wording and public video placeholders. No unverified speed, tolerance, capacity or defect-rate number was introduced.
- Routed both specification-review actions to the existing `material-guidance` Contact preset with the capability context and source page retained in the form.
- Preserved the dedicated printing/finishing and machine-ready roll detail pages as the next specification layer.
- Removed the obsolete permanent redirect that previously made the new `/capabilities` owner unreachable, while retaining legacy capability-detail redirects.
- Set an absolute page title to prevent the root metadata template from duplicating the brand suffix.

### Capabilities Validation

- `npx.cmd tsc --noEmit`: passed.
- Production build: passed; compilation, lint/type validation and generation of 194/194 static pages completed.
- Canonical route `/capabilities`: HTTP 200 with one H1, the expected canonical URL and the non-duplicated absolute title.
- Exact desktop viewport `1440x900`: both production images loaded, document width remained within the viewport, the required-input strip appeared in the first viewport and no checked content was clipped.
- Exact mobile viewport `390x844`: document width matched the viewport, both production images loaded and no checked content was clipped.
- Both related capability routes returned HTTP 200.
- Both specification-review CTAs loaded `Label material guidance`, the `Submit material review brief` action, `Label Production Capability Review` context and `/capabilities` source attribution in Contact.
- Forbidden-claim and placeholder scan passed; browser verification recorded zero runtime exceptions and zero `console.error` calls.
- Independent review found two unsupported Tailwind text-opacity classes in the Hero and evidence boundary. They were replaced with generated `80%` and `70%` white treatments, and the assertion gate now verifies their computed colors in both target viewports.
- Verification evidence: `verification/capabilities-page-verify.mjs` and `verification/capabilities-page-results.json`.
- Local production preview remains available at `http://127.0.0.1:3001/capabilities`.
- No commit, repository push or production deployment was requested for this capability update.
