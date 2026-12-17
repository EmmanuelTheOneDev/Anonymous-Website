# Decisions (V1)

## Confirmed by owner (2026-12-16)
- WhatsApp number: +234 812 793 4591 (wa.me format 2348127934591)
- Currency: NGN (Naira)
- Images: use Unsplash placeholder images for templates/dev; no AI-generated images
- Swap/sourcing/repair form details: SAVE before WhatsApp handoff (status starts as `prepared`, becomes `handoff_initiated` when WhatsApp link is opened)
- Include basic inspection and transaction records in V1 (simple)

## Product constraints (from docs)
- No cart/checkout/payment gateway; no customer accounts
- No WhatsApp API/webhooks/auto-send/auto-status
- Public products only when `publication_status='published'` AND `availability_status='available'`
- Pricing modes: fixed / negotiable / price_on_request
- WhatsApp handoff is draft-only; user must press Send; no delivery claims
- Do not invent business facts/policies/testimonials

## Open (configure later, do not guess)
- Shop address/hours, delivery/collection policy
- Category list & condition vocabulary
- Reservation/deposit policy
- Real logo/typography approval, domain, real product photos
- Supabase project credentials & admin provisioning
