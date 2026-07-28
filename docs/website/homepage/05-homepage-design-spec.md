# HOME-01 Homepage Design Spec

- Status: Implemented
- Updated: 2026-07-25
- Owner skill: frontend-design
- Inputs: Feishu revisions 35/15/6/3/7, `00-knowledge-baseline.md`, `03-page-ledger.md`, current brand assets

## Page Task

Help brands, OEM/ODM factories, contract manufacturers and packaging partners understand that INKO supplies custom printed roll labels reviewed against real package and production conditions, then move qualified projects to `Review your label project`.

## Visual Thesis

Use one full-bleed production-and-product image as the first-screen proof surface. Keep the page industrial and specification-led: restrained navy, amber used for action, visible dividers and a four-input project-review band. Avoid decorative statistics, unsupported customer proof and repeated floating cards.

## Tokens and Layout

- Color: ink navy `#0F2744`, deep ink `#07192D`, action amber `#E8A020`, amber text `#B8730C`, utility gray `#F4F6F8`, white.
- Type: Barlow Condensed for display hierarchy; DM Sans for body and controls.
- Container: `max-w-7xl`; readable hero copy capped near 760px.
- Radius: 4-8px only for buttons, media and individual repeated items.
- Hero: one priority image, solid translucent overlays, one filled primary CTA and one text-level secondary route.
- Product paths: stable image-and-copy cards using real packaging, label and production media.
- Motion: hover color/arrow movement only; all transforms respect reduced motion.

## Responsive Rules

- Mobile hero uses the same image with a left-biased crop and stronger solid overlay; CTA controls stack without overflow.
- At 390px, headline, buttons and long localized text wrap naturally; no viewport-scaled typography.
- The project-review input band immediately follows the hero so the next section remains visible.
- Keyboard focus remains visible on all primary and secondary actions.

## 2026-07-25 Supply-Route Band

- Place immediately after the amber project-input strip so the flagship commercial route appears before the equal-weight catalog chooser.
- Use an unframed two-column band with border dividers: one dominant image-and-copy multi-brand supply route and three compact image-and-copy product/task routes.
- Keep the L1/C1/KW codes internal. Buyer-facing headings describe procurement situations and next actions.
- Use one filled `Set up a supply review` CTA and one lower-weight solution link; product and performance routes combine application imagery with their task descriptions.
- On mobile, stack the flagship block before the three route rows; each image keeps a fixed aspect ratio and long English text wraps without horizontal overflow.
- Performance-route language requests exposure conditions and pass criteria; it does not imply verified universal performance.
