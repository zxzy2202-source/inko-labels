# Page Design Specification

- Status: Approved for local implementation
- Updated: 2026-07-25
- Input: `03-page-ledger.md`, `04-page-copy.md`, existing INKO design system and product media
- Owner skill: frontend-design
- Scope: PERF-01, U.S. English market

## Page Thesis

The page should look like a practical packaging-validation worksheet, not a generic material catalog. Its single job is to turn an ambiguous `waterproof` request into a defined wet-use test brief.

## Visual Direction

- Retain the existing INKO navy `#0F2744`, amber `#E8A020`, white and neutral-gray system so the page belongs to the site.
- Use Barlow Condensed for decisive headings and DM Sans for procurement detail.
- Use the chilled beverage image as the first-viewport product signal because visible bottles and cold-use packaging make the exposure problem concrete.
- Keep square-to-4px radii, hairline borders and flat surfaces. Avoid decorative gradients, oversized rounded cards and unsupported trust badges.
- Signature element: a four-stage wet-use test strip (`Apply → Expose → Inspect → Approve`) with each stage naming a real control. The sequence encodes the validation workflow rather than decorating the page.
- Five-second scan layer: a compact three-cell signal strip under the hero explanation names the exposure, the test object and the approval boundary. It should read as a packaging control panel, not as three promotional badges.
- Pain-to-control layer: a desktop comparison table and stacked mobile records connect visible failure, the missing condition and the control to define. This adapts the new detail-page method without importing DTC checkout or unsupported social proof.

## Layout

```text
[breadcrumb]
[H1 + wet-use definition + CTAs] [chilled package image]
[answer band]
[four exposure conditions]
[visible failure | missing condition | control to define]
[required inputs] [six-item review list]
[Apply | Expose | Inspect | Approve + evidence boundary]
[three-step recommendation process]
[FAQ + related owner pages]
[final CTA]
```

## Interaction and Responsive Rules

- Primary CTA appears in the hero and final band with identical wording.
- Secondary CTA scrolls to the required-input section and is visually subordinate.
- Desktop uses asymmetric two-column sections; mobile collapses to one column without reordering the decision path.
- Fixed media height/aspect constraints prevent layout shift. Use `next/image`, responsive `sizes` and descriptive alt text.
- At 320px and 390px, long H1 and CTA text must wrap without overflow; document width must equal viewport width.
- Preserve visible keyboard focus, semantic lists and headings, 44px minimum interactive height and reduced-motion behavior.

## Evidence Presentation

Evidence boundaries are visible next to the test strip. Do not add certificates, customer logos, performance numbers or case-study outcomes until an approved evidence record supports them.
