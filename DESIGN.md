# Capabilities Page Design Contract

## Design Direction

Use a production-control map rather than an equipment showcase. Preserve INKO's navy, amber, white and light-gray visual language, with real production photography and flat technical information bands. The page should help B2B buyers understand how artwork, construction, converting, inspection and roll delivery are reviewed together.

## Reference Sources

- Existing project: `app/capabilities/page.tsx`, the two capability detail pages, `app/contact/page.tsx`, and local production images.
- `vendor/open-design/adapter/STATIC_POLICY.md`
- `vendor/open-design/upstream/design-systems/Hardware-Clinical-Precision/DESIGN.md`
- `vendor/open-design/upstream/design-systems/Hardware-Clinical-Precision/tokens.css`
- `vendor/open-design/upstream/design-systems/Hardware-Clinical-Precision/components.html`
- `vendor/open-design/upstream/craft/anti-ai-slop.md`
- `vendor/open-design/upstream/craft/typography.md`
- `vendor/open-design/upstream/craft/accessibility-baseline.md`

Open Design resources are static references only. Their flat hierarchy, technical density and border treatment are translated into the existing site; their colors and fonts are not copied.

## Design Tokens

- Brand navy: `#0F2744`; secondary navy: `#173B62`
- Brand amber: `#E8A020`; hover amber: `#D4911C`
- Surfaces: `#FFFFFF`, `#F5F7F9`, `#E7ECF1`
- Text: `#24364A`; muted text: `#5D6B79`; border: `#CDD6DF`
- Display type: existing `var(--font-barlow)`; body type: existing site body font
- Container: `1280px`; section rhythm: `48px` mobile, `64px` tablet, `80px` desktop
- Corners: square page bands, maximum `8px` on framed content; no decorative shadows
- Motion: `150–200ms`; visible keyboard focus; minimum `44px` interactive targets

## Page Structure

1. Answer-first Hero with production-line image, one H1 and specification-review CTA.
2. Six-item project-input band.
3. Four-column capability matrix: print/color, construction/protection, die/matrix, inspection/roll delivery.
4. Production-control section pairing a real factory image with four input-control-output rows.
5. Machine-ready roll specification table.
6. Five-stage Define → Review → Proof/Test → Approve → Produce workflow.
7. Visible evidence boundary.
8. Two related capability-detail links.
9. Final specification-review CTA with Contact context.

## Component Plan

Use semantic sections, headings, lists, `dl` data rows and an ordered workflow. Keep related links as open rows instead of repeated cards. Reuse Next `Image` and `Link`; do not add packages or client state.

## Copy Tone

Direct, technical and conditional. Describe what is reviewed, what it controls and what the buyer must confirm. Avoid superlatives, universal suitability, zero-defect language, fixed inspection coverage, fixed sample/lead-time claims, certification claims and in-house ownership claims without evidence.

## Responsive Rules

- `1440×900`: Hero reveals the input band; capability matrix uses four columns; production controls use a balanced image/content split.
- `390×844`: all grids stack, the input band remains readable, workflow becomes vertical and no element exceeds viewport width.
- Images use fixed responsive aspect ratios and descriptive alt text.
- Buttons wrap and remain at least `44px` high; no horizontal scrolling is introduced.

## Implementation Notes

Keep the page server-rendered. Use only existing Tailwind utilities and local images. Contact CTAs use the existing `material-guidance` preset with `context=Label Production Capability Review`, `sourcePage=/capabilities`, and `#project-form`. Related links point only to existing canonical capability-detail routes. Add self-canonical metadata.

## Image Manifest

- `/manus-storage/factory-production-line_3b0322fe.jpg`: Hero production-line context; use once.
- `/factory.jpg`: production-control section; use once.
- No generated, stock, remote or missing `equipment-*` images.

## Risks / Open Questions

The images show production environments but do not prove throughput, ownership, inspection coverage or performance outcomes. Numeric equipment, tolerance, speed, capacity, turnaround and defect-rate claims remain excluded until approved evidence exists. Proof/test requirements and acceptance criteria remain project-specific.