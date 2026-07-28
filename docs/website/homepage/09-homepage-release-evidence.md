# HOME-01 Homepage Release Evidence

- Status: Local production candidate verified
- Updated: 2026-07-25
- Owner: playwright fallback because `webapp-testing` is not installed
- Preview: `http://localhost:3010`

## Build and Static Checks

- `next lint`: passed with one pre-existing `WhatsAppFloat.tsx` `<img>` warning.
- `tsc --noEmit`: passed.
- `next build`: passed; 194 static pages generated; homepage first-load JS 145 kB.
- `/`, `/robots.txt` and `/sitemap.xml`: HTTP 200.

## Browser Evidence

- Desktop 1440x1000: `output/playwright/home-after-desktop-final.png`.
- English mobile 390x844: `output/playwright/home-after-mobile-release.png`; document scroll width equals client width (375 CSS px after scrollbar exclusion).
- Arabic RTL mobile 390x844: `output/playwright/home-ar-mobile-release.png`; `dir=rtl`, scroll width equals client width.
- Clean production browser session: 0 console errors, 0 warnings.
- Mobile hero ends at 816px in an 844px viewport, leaving 28px of the project-review band visible.

## CTA Path

- Primary CTA resolves to `/contact?preset=custom-label-project&context=Custom%20Label%20Project&sourcePage=%2F#project-form`.
- Contact form lands at the form anchor, displays `Project context loaded`, preselects `Not confirmed` for application method, loads the project specification scaffold and uses `Submit label project brief`.
- Mobile contact page has no horizontal overflow.

## Evidence Gaps

No production deployment, analytics/CRM baseline or real email-delivery submission was performed in this homepage-only local pass. Conversion improvement and inquiry delivery are therefore not claimed.

## 2026-07-25 Layer-Update Evidence

- `tsc --noEmit`: passed.
- `next lint`: passed with the same pre-existing `WhatsAppFloat.tsx` `<img>` warning.
- Node 24 production build: passed; 194 static pages generated.
- HTTP 200: `/`, `/products`, the supply-review contact URL, both OEM/ODM and contract-manufacturer solution pages, and `/ar`.
- Desktop full-page image: `output/playwright/home-1440x1000-20260725-loaded.png`.
- Mobile full-page image: `output/playwright/home-390x844-20260725.png`.
- Mobile 390x844: document client width and scroll width both 375 CSS px after scrollbar exclusion; no horizontal overflow.
- Browser console: zero errors and zero warnings.
- All homepage images reported a positive natural width after normal lazy-load viewport entry.
- Supply-review CTA opened the dedicated contact preset with `Project context loaded`, automatic applicator selected and the multi-brand operating brief prefilled.
- OEM/ODM solution CTA contains its dedicated preset, context and source-page attribution.

No production deployment, live inquiry submission, CRM attribution or conversion uplift is claimed in this update.

## 2026-07-25 Image-and-Copy Product Evidence

- Converted all eight formerly icon-led or text-led product/supply introductions to image-and-copy presentation while preserving their existing routes and wording.
- `tsc --noEmit`: passed.
- `next lint`: passed with the same pre-existing `WhatsAppFloat.tsx` `<img>` warning; all newly added homepage media uses `next/image`.
- Node 24 production build: passed; 194 static pages generated and homepage first-load JS remained 145 kB.
- Playwright found 19 homepage images in total and zero failed images after normal lazy-load viewport entry.
- The eight newly image-backed entries all returned positive natural dimensions.
- Width checks at 320, 390, 768 and 1440 CSS px found no horizontal overflow.
- Browser console: zero errors and zero warnings.
- Desktop screenshot: `output/playwright/home-products-image-text-1440-20260725.png`.
- Mobile screenshot: `output/playwright/home-products-image-text-390-20260725.png`.
