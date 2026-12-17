# Anon phones/gadgets — Product Discovery Baseline

**Document type:** Product discovery and decision record  
**Version:** 0.9  
**Last updated:** 16 December 2026  
**Status:** Business model, brand palette and initial technology direction agreed; selected operational details remain open.

This document records what has been discussed and decided so far. It is the source baseline for the formal Product Requirements Document (PRD), Software Product Specification (SPS), and visual design system. Items marked **Open** are not approved decisions and must not be silently invented during implementation.

---

## 1. Product and business overview

**Brand:** Anon phones/gadgets  
**Product:** A distinctive, mobile-first gadget showroom and service-enquiry website, supported by a private admin dashboard.

Anon phones/gadgets is a gadget trading and services business built around an established customer, supplier and repair-technician network. The business sells phones and other gadgets, buys and swaps customers' phones, sources products on request, and coordinates repairs through external contacts.

The website should make the business easier to discover and contact without forcing the owner to abandon the WhatsApp-led way he currently works.

### Product principle

**Customers use the website to discover products and choose a service. They continue enquiries, quotations, negotiation and sales conversations directly with the owner on WhatsApp. The owner manages public product listings through a simple private dashboard.**

The website is not intended to be a conventional marketplace or a full e-commerce checkout system in release one. It should feel like a premium, interactive technology showroom with practical service journeys.

## 2. Current business operations

The owner currently attracts and serves customers mainly through WhatsApp Status and direct conversations. He also has a physical shop and established contacts across the gadget market and repair network.

The business has five core operations:

1. **Sell available phones:** Phones advertised as available are physically in hand and ready for immediate sale.
2. **Sell available gadgets:** Other in-stock gadgets can include laptops, tablets, chargers, accessories and related electronics.
3. **Phone swaps:** Customers offer their existing phone and negotiate an exchange for another device, usually paying an agreed difference where applicable.
4. **Gadget sourcing:** Customers describe a gadget and its specifications; the owner tries to source it through his contacts and provides a quotation.
5. **Repairs:** Customers bring or describe devices needing repair. The owner coordinates diagnosis and repair through his network of technicians.

### Business risks the website should help reduce

- Customers sometimes fail to disclose all faults in phones they want to swap. Defects may be discovered after the owner accepts or resells the device, creating financial disputes.
- A fairly used gadget may pass an initial check but develop or reveal a fault after the customer receives it, creating after-sales disagreement or unexpected costs.

The platform should make it easier to communicate condition, prompt customers to disclose known faults, and eventually record inspections and agreed terms. It cannot guarantee a used device will never develop a fault.

## 3. Customers and internal users

### Customers

Customers should be able to:
- Discover phones and gadgets currently available for immediate sale.
- Understand product details, condition and pricing approach.
- Enquire about a specific listing on WhatsApp.
- Request a phone swap and disclose the condition of their current device.
- Ask the owner to source a gadget that is not currently listed.
- Request help repairing a phone or another gadget.
- Discuss collection or delivery directly with the owner.

Customers do **not** need accounts for release one.

### Business owner / administrator

The owner should be able to:
- Sign into a private admin dashboard.
- Add and edit listings from a phone or computer.
- Upload several product photographs.
- Set product specifications, condition, price and pricing mode.
- Publish or unpublish products and change their availability.
- Keep sold, reserved or unavailable products out of the public catalogue.
- Continue to use WhatsApp manually for enquiries and negotiations.

The admin experience should prioritise speed and clarity over decorative animations.

### Suppliers and repair technicians

They remain part of the owner's existing network. A supplier portal, technician login or automated assignment workflow is **not** part of the agreed first release.

## 4. Agreed business model and customer journeys

Anon is a **hybrid product catalogue and service-enquiry platform**.

| Business operation | Website role | WhatsApp / offline role |
|---|---|---|
| Buy a phone | Show available phones and detailed listings. | Customer enquires, negotiates where needed, pays and arranges fulfilment directly with owner. |
| Buy a gadget | Show available laptops, tablets, accessories and other gadgets. | Customer enquires and completes the transaction with owner. |
| Swap a phone | Capture current-device details, condition, known faults and desired replacement. | Customer sends a prepared message; owner evaluates, quotes and negotiates manually. Physical inspection precedes final agreement. |
| Source a gadget | Capture product, specifications, budget and preference. | Owner checks suppliers and negotiates quotation and fulfilment. |
| Repair a device | Capture device details and reported problem. | Owner discusses, coordinates diagnosis/repair and quotes through his repair network. |

### 4.1 First-release sales model

**Agreed: WhatsApp-assisted sales.** There is no website checkout, cart or payment gateway in release one. The customer browses, makes an enquiry, and completes payment and collection/delivery arrangements directly with the owner.

Online checkout and payments can be considered for a later version.

### 4.2 WhatsApp interaction model

**Agreed: ordinary WhatsApp click-to-chat links with prefilled messages. No WhatsApp API integration in release one.**

- A relevant page or form prepares a message for the owner's business WhatsApp number.
- The customer's WhatsApp app opens with the text filled in.
- The customer must review and manually press **Send**.
- The website must never imply that a message was sent automatically or that the owner has received it before the customer sends it.
- The owner and customer handle quotations, negotiation, repair discussions and final sales directly in WhatsApp.
- A prefilled text link cannot automatically attach photographs selected on the website. For swaps and repairs, instruct customers to attach any useful photos after WhatsApp opens.

No WhatsApp Business Platform / Cloud API, webhooks, inbound-message processing, automatic owner notifications, WhatsApp media ingestion or automatic Status publishing in release one.

**Request persistence is still open:** The current first-release interaction is a WhatsApp handoff. Decide during detailed specification whether form details should also be recorded in the site's database as a lead before WhatsApp opens. Do not silently claim the customer has contacted the owner. If the site saves a lead, label its state accurately (for example, `prepared`, not `message sent`) and disclose data collection to the customer.

## 5. Product catalogue and inventory rules

### 5.1 Single source of truth

The private admin dashboard and database are the only system of record for website inventory. The owner uploads products through the dashboard. WhatsApp is not an upload channel in release one.

### 5.2 Available means physically in stock

Anything displayed publicly as available must be physically available for immediate sale. An item the owner could source from a contact is not current stock and must not appear as an available listing.

### 5.3 Visibility rule

A product is visible publicly only when it is both:
- Published; and
- Marked `Available`.

Reserved, sold, unavailable, draft and unpublished products must be hidden from public catalogue and homepage previews.

Suggested data design: keep publication state (`Draft` / `Published`) separate from inventory state (`Available` / `Reserved` / `Sold` / `Unavailable`).

### 5.4 Pricing per listing

The owner chooses one of three pricing modes for each product:
- **Fixed price:** Show the stated price.
- **Negotiable:** Show the asking price and make it clear that the customer can discuss it.
- **Price on request:** Do not show a public amount; invite the customer to enquire.

Currency and the exact display format must be confirmed before launch. Do not hard-code an assumed currency if the owner has not confirmed it.

### 5.5 Product administration

The dashboard should support:
- Create, preview, publish, edit, unpublish and archive listings.
- Upload multiple photographs per product and choose a cover image.
- Enter product name, category, brand/model, description, condition, specifications, price mode and price where applicable.
- Change inventory status to Available, Reserved, Sold or Unavailable.
- See the public-facing status of each listing.

The exact category taxonomy, condition labels and product attributes remain open and should be configurable or refined during specification.

## 6. Service workflows

### 6.1 Swap a phone

The website should collect enough information for a useful first conversation, such as:
- Current phone make/model and storage.
- Battery health where relevant and known.
- General physical condition.
- Known faults, repairs or replaced parts, if known.
- Phone the customer is interested in receiving, if known.
- Additional notes.

The form should explicitly prompt customers to disclose all known issues. It prepares a WhatsApp message. The customer sends it and can attach images directly in WhatsApp afterwards.

**No automated valuation engine in release one.** The owner sets values through experience, inspection and negotiation. The website must not calculate or promise a swap value.

### 6.2 Source a gadget

Capture the gadget category/type, preferred brand/model, specifications, new/fairly-used preference where applicable, budget or range if the customer has one, and additional requirements. The owner checks his network and provides the quotation through WhatsApp.

Sourced items remain outside the public available inventory until physically obtained and deliberately published by the owner.

### 6.3 Repair a device

Capture device category, brand/model, customer-described issue, when/how it occurs where known, and extra notes. The website prepares a WhatsApp message. The owner coordinates diagnosis, quotation and repair through his network.

Release one is a repair enquiry handoff, not a complete repair-ticketing or technician-management system.

### 6.4 Device inspection and after-sales records

This is an important business need, but its release-one depth remains open. The platform should be designed so a later phase can record:
- Device identity/description and condition.
- Customer-declared faults and limitations.
- Inspection observations and functional checks.
- Photos and supporting notes.
- Agreed transaction details.
- Customer acknowledgement of disclosed condition and agreed terms.
- Applicable after-sales or warranty terms for that specific transaction.

Do not invent warranty coverage, return periods or policies. Those must be supplied and approved by the owner.

## 7. Homepage, navigation and CTA direction

### 7.1 Homepage purpose

The homepage should **not** immediately funnel every visitor into a conventional marketplace product grid. It should introduce Anon's personality, explain all business services and let customers discover a curated selection of currently available products.

The intended experience is a distinctive, premium, interactive gadget showroom that combines brand storytelling, a service hub and a product preview.

### 7.2 Homepage content direction

1. **Brand-led hero:** Clear proposition, atmospheric animated environment and one prominent 3D gadget presentation. The headline must tell visitors what Anon does; do not use vague copy that hides the business purpose.
2. **Service hub:** Prominently show all four core customer actions: find/buy a phone, explore/buy a gadget, swap a phone, source a gadget, and repair a device. Each needs a clear visual signifier, a short explanation of what the action affords, and a conversational CTA.
3. **Available now preview:** A small curated set of published, Available products drawn from the live inventory database, with a route to the full catalogue. Never hard-code demo products as actual stock.
4. **How it works:** Explain the simple WhatsApp-led flow and what happens after a customer makes an enquiry.
5. **Trust and reassurance:** Reserve space for genuine shop photos, verified customer feedback, actual service locations, real business details and approved policies. Do not invent testimonials, certifications, warranty promises or years of experience.
6. **Closing service/contact prompt:** Repeat meaningful actions and provide a clear WhatsApp contact path.

### 7.3 Navigation language

Navigation should be action-oriented and easy to scan. Avoid generic labels such as `Products`, `Services`, `Catalogue` when a customer-centred phrase is clearer.

Preferred direction (final labels may be shortened to fit mobile):
- **Find a phone** — phones available for immediate sale.
- **Explore gadgets** — laptops, tablets, chargers and other available gadgets.
- **Swap your phone** — swap enquiry form.
- **Get it sourced** — gadget sourcing request.
- **Fix my device** — repair enquiry form.

Home and Contact can remain utility links. Keep the admin area private and absent from the public navigation.

### 7.4 CTA language

The same conversational, action-led approach must apply to buttons and calls to action throughout the site. Examples:
- `Find my next phone`
- `Show me available phones`
- `Explore the gadgets`
- `Ask about this gadget`
- `I'm interested in this phone`
- `Let's swap my phone`
- `Find it for me`
- `Help me fix my device`
- `Let's get it fixed`
- `See all available gadgets`

CTA text must still communicate the action clearly. Avoid overly long phrases on small buttons; use concise labels with nearby helper text when needed. Do not use the same generic `Learn more` CTA on every card.

### 7.5 Mobile navigation

Mobile usability is a priority because many visitors are likely to arrive via WhatsApp Status links. A compact mobile menu or bottom navigation may expose the highest-frequency actions (Home, Phones, Swap, Explore), with Gadgets, Sourcing and Repairs easy to reach from Explore. Final mobile IA requires design validation. WhatsApp contact should remain an obvious separate action.

## 8. Brand identity and visual direction

### 8.1 Brand name

**Anon phones/gadgets**. The name is confirmed. Logo artwork, wordmark construction and any icon remain open.

### 8.2 Approved core palette

The approved three-colour palette is:

| Colour | HEX | Intended role |
|---|---|---|
| Burnt Copper | `#C47A5C` | Warm accent, selected highlights, controlled CTA emphasis and product lighting |
| Sea Mist | `#C9DAD4` | Soft surfaces, calm backgrounds, light panels and atmospheric gradient tones |
| Deep Petrol | `#16494A` | Dark brand anchor, navigation, footer, dark sections and high-contrast structure |

These three colours are approved. They are not a final complete UI token system: derive useful tints, shades, neutrals, text, border, focus and semantic colours from the palette and validate accessibility before implementation.

### 8.3 Gradient direction

Gradients should be smooth, layered and atmospheric rather than generic, harsh two-colour blocks. Suggested explorations:
- Burnt Copper → muted copper/brown transitional tones → Deep Petrol for cinematic product stages.
- Sea Mist → pale Sea Mist tints for light surfaces.
- Burnt Copper glow against Deep Petrol for editorial feature sections.

Do not force all three colours into every gradient. Use blurred radial lighting and subtle animated gradient fields with readable foreground content.

### 8.4 Typography and identity details

Typography is not yet selected. Choose a deliberate type pairing during design exploration: distinctive display typography for headings, highly legible body/UI typography for product specifications and forms. Logo/wordmark, final copy, imagery and exact tokens remain open.

## 9. Motion and interaction design

The desired design is a **motion-led, interactive gadget showroom**, not a static e-commerce template.

Requested elements:
- Entrance animations for page sections and content.
- Branded loading animations and skeleton states.
- Selective 3D product presentation, including gentle floating, rolling or rotation.
- Animated background environments and smooth brand gradients.
- Micro-interactions for buttons, navigation, forms, cards and galleries.
- Image accordions for product/category/service storytelling.
- Exploded product views only where they accurately explain a product and suitable assets exist.

Rules:
1. Motion must serve orientation, feedback, product understanding or brand expression—not decoration alone.
2. Never delay the hero's message or primary actions behind an intro animation.
3. Respect `prefers-reduced-motion`; offer static/lightweight alternatives.
4. Keep 3D optional and progressively enhanced. Use optimised static imagery as fallback, especially on mobile or low-powered devices.
5. Lazy-load heavy 3D assets and avoid continuous motion that drains battery or creates visual fatigue.
6. Use accurate product imagery/models. Do not invent internal components or product features in exploded views.
7. Admin workflows should remain restrained, quick and practical; do not overload the dashboard with motion.
8. Define a consistent motion system (durations, easing, reveal patterns and states) rather than unrelated effects on each page.

## 10. Software direction and initial architecture

### 10.1 Agreed direction

- **Frontend/framework:** React with Next.js.
- **Language:** TypeScript.
- **Hosting/deployment for the first version:** Vercel.
- **Database and backend platform:** Supabase, using PostgreSQL.
- **Supabase services:** Auth for the private admin login and Storage for product images.
- **Backend application logic:** Next.js server-side functionality (Route Handlers and/or Server Actions), rather than a separate Express/NestJS service.

### 10.2 Proposed supporting tools

- Tailwind CSS for styling.
- Motion for React for entrance animations and interaction effects.
- Three.js / React Three Fiber for selective 3D experiences.
- Supabase JavaScript client and SQL migrations for database access/schema management. An ORM is not yet locked; do not add Prisma or another ORM without a clear reason and an explicit architecture decision.

### 10.3 Architecture principle

Use one modular Next.js application with clearly separated public-site, admin, inventory, service-enquiry and shared UI modules. Use Supabase as an independent managed data layer. Keep application code portable so a future move away from Vercel does not require rewriting the business logic.

Do not add a separate backend application, microservices, a payment gateway, WhatsApp API or customer accounts in release one without an approved change.

### 10.4 Hosting and cost caveats

Vercel is selected as the initial hosting platform. This does **not** imply that every Vercel plan is appropriate for a commercial business. As checked on 16 December 2026, Vercel describes Hobby as personal/non-commercial and Pro as the plan for professional/business use. Confirm current terms and actual costs before the live Anon deployment. Official references: [Vercel pricing](https://vercel.com/pricing), [Vercel Hobby plan](https://vercel.com/docs/plans/hobby), [Vercel terms](https://vercel.com/legal/terms).

Supabase Free may be used for development or early testing, but it has limitations relevant to a business: free projects may pause after a week of inactivity, have quotas, and do not include automatic backups. Confirm the latest terms and establish exports/backups before storing business-critical production records. Official references: [Supabase pricing](https://supabase.com/pricing), [Supabase free-project pausing](https://supabase.com/kb/faqs/platform/free-project-pausing).

The goal is to start lean, not to imply that reliable commercial hosting and backups will always be free.

## 11. Release-one scope

### In scope
- Public brand-led homepage.
- Product catalogue and product detail pages.
- Curated live-inventory preview on homepage.
- Mobile-first private admin authentication.
- Admin product CRUD and multiple-image upload.
- Publication and inventory status controls.
- Configurable pricing mode per product.
- Structured swap, sourcing and repair forms that prepare WhatsApp messages.
- Product/service-specific WhatsApp click-to-chat links.
- Responsive layout, accessible interaction states and performance-conscious motion.
- Initial Vercel deployment and Supabase-backed data/storage.

### Explicitly out of scope
- Online checkout, cart and payment processing.
- Automated phone valuation or AI-generated swap prices.
- WhatsApp Business API/Cloud API, webhooks or automatic message delivery.
- Product uploads through WhatsApp.
- Automatic WhatsApp Status publishing.
- Full CRM, supplier portal or technician portal.
- Customer account creation.
- Automated repair workflow/technician assignment.
- A promise that device condition or after-sales issues can be eliminated by the website.

## 12. Open decisions before implementation is production-ready

### Business details
- Business WhatsApp number and any alternate phone number.
- Shop address, opening hours, collection information and actual delivery/service areas.
- Currency and exact price display format.
- Final logo/wordmark and any existing brand assets.
- Approved business description and genuine photographs/testimonials, if available.

### Catalogue and operations
- Launch product categories and attributes for each category.
- Product condition labels and the wording the owner currently uses.
- Whether a product may have a quantity greater than one (particularly accessories) or every listing represents a unique physical item.
- Whether reservation/deposit rules exist, including reservation expiry and who may mark an item reserved.
- Whether delivery is available, areas served and whether delivery is charged separately.
- Whether the owner wants customer enquiries stored in the database as leads before opening WhatsApp.
- Whether a basic inspection/transaction record is required in V1 or should follow in V1.1.

### Brand and design
- Typography pairing.
- Logo/wordmark.
- Final navigation structure and exact CTA copy after mobile layout testing.
- Product images and availability of suitable 3D assets.

### Technical specification
- Production hosting plan and budget.
- Supabase plan and backup/restore approach for production.
- Admin account provisioning method and whether more than one admin is needed.
- Domain name and environment configuration.

## 13. Current decisions at a glance

| Topic | Current direction |
|---|---|
| Brand | Anon phones/gadgets |
| Product | Brand-led gadget showroom + service enquiry website + private admin |
| Customer communication | WhatsApp click-to-chat with prefilled messages |
| WhatsApp API | Excluded from release one |
| Product upload | Admin dashboard only |
| Inventory truth | Admin/database is source of truth; public items must be physically in stock |
| Public visibility | Published + Available only |
| Pricing | Fixed / Negotiable / Price on request per product |
| Sale completion | Direct WhatsApp conversation and offline arrangement |
| Online payment | Not in release one |
| Swap valuation | Manual by owner; no automated valuation |
| Swap/sourcing/repair | Structured form → prepared WhatsApp message → customer manually sends |
| Customer accounts | Not required for release one |
| Admin | Private and mobile-first |
| Palette | Burnt Copper `#C47A5C`, Sea Mist `#C9DAD4`, Deep Petrol `#16494A` |
| Homepage | Distinctive showroom/service hub, not a conventional marketplace grid |
| CTAs | Conversational, customer-centred and action-oriented |
| Motion | Selective 3D, animated environments, entrances, loaders, micro-interactions, image accordions and accurate exploded views where useful |
| Framework | React + Next.js + TypeScript |
| Backend | Next.js server-side logic; no separate backend service planned |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth for admin |
| Image storage | Supabase Storage |
| Hosting | Vercel for initial deployment; choose a plan suitable for commercial use |

## 14. Next documents

1. Formal Product Requirements Document (PRD): goals, users, scope, user journeys, requirements, priorities and acceptance criteria.
2. Software Product Specification (SPS): architecture, data model, routes/API contracts, security, deployment and test design.
3. Visual design system: logo/wordmark, typography, colour tokens, layout, components, motion rules and responsive behaviour.

**End of discovery baseline.** This is a record of confirmed direction and unresolved decisions; open items must not be treated as approved requirements.
