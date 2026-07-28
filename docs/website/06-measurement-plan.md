# Measurement Plan

- Status: Event contract approved; external analytics destination not configured
- Updated: 2026-07-25
- Input: `02-conversion-message.md` is not present; page qualification logic is taken from `00-knowledge-baseline.md` and `03-page-ledger.md`
- Owner skill: analytics
- Scope: PERF-01 product page and its inquiry handoff

## Business Question

Can PERF-01 turn organic wet-use searches into qualified inquiries that include enough information to define a real-package test rather than a generic request for a waterproof material or lowest price?

## Anonymous Event Contract

| Event | Trigger | Allowed properties | Decision supported |
|---|---|---|---|
| `cta_clicked` | Hero, review-anchor or final CTA activation | `page_id`, `source_page`, `cta_location`, `cta_label`, `preset` | Which page position starts the review path |
| `form_started` | First interaction with the inquiry form | `form_type`, `source_page`, `preset` | CTA-to-form-start drop-off |
| `form_validation_failed` | Browser validation blocks submission | `form_type`, `source_page`, `preset`, `field_name` | Which required input creates friction |
| `form_submission_attempted` | Valid form submission begins | `form_type`, `source_page`, `preset` | Attempts before delivery result |
| `form_submitted` | Inquiry API returns success | `form_type`, `source_page`, `preset` | Successful inquiry handoff |
| `form_submission_failed` | Inquiry API or network returns failure | `form_type`, `source_page`, `preset`, `failure_type` | Delivery reliability and recovery |

No event may contain name, company, email, phone, country, message text, package details or other form values.

## Qualified Inquiry Definition

The sales/CRM qualification layer should record whether the inquiry contains: water source, application state, application/service temperature, duration or cycle, package surface and pass criteria. This business qualification must happen outside browser analytics and must not send the field contents to GA4/GTM.

## Implementation Boundary

- The site will push the anonymous contract to `window.dataLayer` when present.
- No GA4 property, GTM container, consent manager or CRM mapping is available in the repository; this task does not claim externally received events.
- Browser acceptance verifies one event per intended interaction, property names and absence of PII.
- The inquiry form requires visible privacy consent, but the consent value is not emitted to analytics.
