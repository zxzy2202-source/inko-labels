# HOME-01 Homepage Implementation Log

- Status: Implemented and locally verified
- Updated: 2026-07-25
- Owner skill: frontend-ui-engineering
- Scope: `components/LocalizedHomePage.tsx`, `lib/localized-home.ts`

## Changes

- Replaced the split hero and duplicate priority product image with one full-bleed production-and-label image.
- Tightened the English H1 to the owned `custom printed roll labels` category and kept the buyer and project-condition answer in the first screen.
- Strengthened CTA hierarchy: one filled project-review action and one lower-weight application route.
- Converted the four product entry cards to a divided specification-index layout.
- Compressed the 5.2 MB hero JPEG to a visually checked 393 KB WebP and kept the original source asset unchanged.
- Preserved all canonical routes, localized routing behavior, FAQ schema, inquiry query parameters and evidence-qualified language.
- Connected the homepage CTA to the existing contact preset system so the destination confirms context and loads a specification scaffold.

## Performance and Accessibility

- One hero priority image instead of two.
- Semantic headings and links are unchanged.
- Minimum CTA height remains at least 44px; focus-visible outlines are retained.
- No new client component, state, animation library or serialized data was added.

## 2026-07-25 Product and Customer Layer Update

- Added a buyer-facing supply-route band immediately after the project-input strip, led by multi-brand, machine-ready label supply for OEM, ODM and contract-manufacturing teams.
- Translated internal product and customer layers into public procurement language; no internal layer codes are exposed on the site.
- Added direct routes for custom printed roll labels, application-led packaging labels and condition-defined performance reviews.
- Reordered homepage application cards to lead with beverage, food, supplement, cosmetics and pet-product packaging while preserving localized descriptions and canonical destinations.
- Connected the supply-review CTA to a dedicated inquiry preset covering the SKU/version matrix, approval ownership, applicator requirements, production timing and packing identity.
- Kept performance language conditional on the real container, exposure medium, temperature, contact time and acceptance criteria.

## 2026-07-25 Image-and-Copy Product Presentation

- Replaced the four icon-led catalog entry cards with image-and-copy cards for industry, material, performance and roll-format routes.
- Added a production-line image to the dominant multi-brand supply route.
- Converted the three compact supply routes from icon/text rows to responsive image-and-copy rows.
- Reused existing product, packaging and production media with descriptive alt text; no new product claims or routes were introduced.
- Kept fixed `4:3` or `16:9` media ratios so lazy-loaded images do not shift the surrounding layout.
