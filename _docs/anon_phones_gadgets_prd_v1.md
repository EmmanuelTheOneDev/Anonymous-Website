# Anon phones/gadgets — Product Requirements Document (PRD)

**Version:** 1.0  
**Date:** 16 December 2026  
**Status:** Draft for stakeholder review  
**Product:** Anon phones/gadgets website and private admin dashboard  
**Source:** Product Discovery Baseline v0.9

---

## 1. Executive summary

Anon phones/gadgets needs a modern, mobile-first website that presents its gadget business as a distinctive technology showroom rather than a conventional online marketplace. The business sells phones and other gadgets currently in stock, negotiates phone swaps, sources requested gadgets through its supplier network, and coordinates repairs through external technicians.

The website will help customers understand and initiate these services. The owner will manage product listings through a private, mobile-friendly admin dashboard. WhatsApp remains the primary channel for customer communication, quotations, negotiation and closing sales. Release one will use ordinary WhatsApp click-to-chat links with prefilled messages; customers must manually send messages.

The initial application will use React, Next.js and TypeScript, Supabase PostgreSQL/Auth/Storage, and Vercel as the first hosting platform. No separate backend service, payment gateway or WhatsApp Business API integration is required for release one.

## 2. Problem statement

The business currently depends heavily on WhatsApp Status, direct messages, personal contacts and manual coordination. This works because the owner has an established network, but it creates limitations:

- Customers may not know what is currently available without repeatedly checking Status or asking directly.
- Product information and availability are difficult to browse in one organised place.
- Swap, sourcing and repair enquiries can arrive with incomplete information, leading to repeated clarification.
- Undisclosed faults in swap devices and disagreements about fairly used products can create financial stress.
- Product updates need to be reflected consistently; sold or reserved products should not continue appearing as available.
- A typical e-commerce design would not express the breadth of the business or its service-led customer experience.

The product should improve discovery, information quality and inventory accuracy while preserving the owner's existing WhatsApp-led workflow.

## 3. Product vision

**Make Anon phones/gadgets the easiest place to discover, swap, source and repair gadgets, with a distinctive technology-showroom experience and a simple path to a real conversation.**

The product has two connected experiences:
1. **Public showroom:** Customers explore currently available products, understand services and prepare enquiries.
2. **Private operations dashboard:** The owner maintains inventory and product content without needing a developer.

## 4. Goals and success measures

### 4.1 Product goals

- Present the business and all core services clearly on the homepage.
- Let customers discover real, currently available products.
- Make product enquiries easy to initiate through WhatsApp.
- Capture useful swap, sourcing and repair details before the WhatsApp handoff.
- Give the owner fast, reliable product and inventory management from a phone.
- Reduce accidental advertising of sold, reserved or unavailable products.
- Establish a platform that can later support transaction records, payment and other operational features without a major rewrite.

### 4.2 Suggested success measures

These are measurement recommendations, not existing business baselines. Establish baseline numbers after launch.

- Percentage of public listings with complete required information and photographs.
- Time required for the owner to add or update a listing.
- Number of product detail visits that trigger WhatsApp enquiries.
- Number of completed swap, sourcing and repair enquiries initiated through the relevant forms.
- Number of customer complaints or disputes associated with undisclosed device condition, tracked manually by the business.
- Percentage of sold/reserved items hidden from the public catalogue promptly.
- Mobile performance, accessibility and form completion quality.

Do not claim business revenue improvement without measurement.

## 5. Users and roles

### 5.1 Customer / visitor

- No account required in V1.
- Can browse published and available products.
- Can use product enquiry links.
- Can complete swap, sourcing and repair forms and prepare WhatsApp messages.
- Completes negotiation, payment and fulfilment arrangements directly with the owner.

### 5.2 Owner / administrator

- Authenticated user with permission to manage products and site settings.
- Can create, edit, preview, publish, unpublish and archive products.
- Can upload and reorder product images.
- Can update pricing and inventory status.
- Can update core business contact settings where approved.

### 5.3 Future roles (not V1)

Additional staff, suppliers, technicians or fulfilment users are not part of the first release. The design should avoid hard-coding assumptions that make future role expansion impossible, but must not implement unnecessary role complexity now.

## 6. Scope

### 6.1 In scope for V1

1. Public homepage with brand-led hero, animated environment and service hub.
2. Public catalogue for available phones and gadgets.
3. Product detail pages.
4. Curated available-product preview on homepage.
5. Private admin authentication.
6. Admin product and image management.
7. Product publication and availability controls.
8. Product pricing modes: fixed, negotiable, price on request.
9. Structured swap, sourcing and repair forms.
10. Prefilled WhatsApp click-to-chat handoff.
11. Responsive, accessible and performance-conscious design.
12. Initial Vercel deployment backed by Supabase.

### 6.2 Explicitly out of scope for V1

- Shopping cart, online checkout, payment gateway or escrow.
- Automated phone valuations, AI pricing or automated negotiation.
- WhatsApp Business Platform/Cloud API, webhooks or automatic notifications.
- Uploading product photos by sending them to WhatsApp.
- Automatic WhatsApp Status publishing.
- Customer registration/login.
- Supplier or technician portals.
- Full CRM, loyalty, marketing automation or advanced sales pipeline.
- Automated repair-ticket assignment and technician scheduling.
- Guaranteed warranties, return promises or automatic condition certification.
- A full transaction/inspection management suite unless separately approved.

## 7. Information architecture

### 7.1 Public routes (proposed)

| Route | Purpose |
|---|---|
| `/` | Brand-led homepage and service hub |
| `/phones` | Available phone catalogue |
| `/gadgets` | Available non-phone gadget catalogue |
| `/products/[slug]` | Product detail page |
| `/swap-your-phone` | Structured phone-swap enquiry form |
| `/source-a-gadget` | Gadget sourcing request form |
| `/fix-my-device` | Repair enquiry form |
| `/contact` | Business contact and approved shop/fulfilment information |

A route may redirect or share catalogue components where appropriate. The customer should not be forced through unnecessary pages.

### 7.2 Private routes (proposed)

| Route | Purpose |
|---|---|
| `/admin/login` | Admin sign-in |
| `/admin` | Dashboard overview / quick actions |
| `/admin/products` | Product list and inventory management |
| `/admin/products/new` | Create a product |
| `/admin/products/[id]` | Edit a product |
| `/admin/settings` | Approved business settings such as WhatsApp number (if owner-editable) |

Admin routes must be protected server-side. Hiding links in the UI is not access control.

### 7.3 Navigation and CTAs

Use conversational, action-oriented labels rather than generic e-commerce terms.

Preferred navigation labels:
- `Find a phone`
- `Explore gadgets`
- `Swap your phone`
- `Get it sourced`
- `Fix my device`

Home and Contact are utility links. Mobile navigation may group lower-frequency actions under `Explore`, but all core services must remain easy to discover.

CTA examples:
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

Each CTA must clearly communicate the result of clicking. Buttons should have visible focus, hover, pressed, disabled and loading/success states as appropriate.

## 8. Homepage requirements

The homepage must feel like a brand-led showroom and service hub, not a product grid with a hero banner.

### 8.1 Required sections

1. **Hero / identity**
   - Communicate that Anon helps customers buy, swap, source and repair gadgets.
   - Feature a 3D gadget presentation and animated environment as a signature visual.
   - Include useful primary service actions immediately.
   - Keep headline and primary actions visible before heavy visual effects complete.

2. **Service hub**
   - Show all main customer services with an icon/visual signifier, plain-language explanation and conversational CTA.
   - Must include finding/buying phones, exploring/buying gadgets, swapping a phone, sourcing a gadget and repairing a device.
   - Each panel must explain what the customer can do and what happens next.

3. **Available now**
   - Show a small curated selection of products from live inventory.
   - Only `published = true` and `availability_status = available` items may appear.
   - Provide a clear route to the full catalogue.
   - Gracefully handle no products or fewer than the intended number of products.

4. **How it works**
   - Explain browse/request → WhatsApp conversation → inspection/quotation/negotiation where relevant → owner and customer agree payment and collection/delivery.
   - Clarify that the site prepares a WhatsApp message and the customer must press Send.

5. **Trust and business information**
   - Use only verified business information, real photographs and genuine testimonials supplied/approved by the owner.
   - No invented years in business, warranties, certifications, supplier claims or reviews.

6. **Closing actions/contact**
   - Repeat the core service options and provide a direct contact route.

### 8.2 Product previews

Product cards should include suitable imagery, product name, useful specification/condition, pricing label or amount, and a product-specific action. `Negotiable` and `Price on request` must be handled as distinct pricing modes. Do not present illustrative products or sample prices as real stock.

## 9. Functional requirements and acceptance criteria

Priority definitions:
- **P0:** Required for V1 launch.
- **P1:** Important; include if it does not threaten delivery of P0.
- **P2:** Later enhancement.

### 9.1 Public catalogue and product details

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| CAT-001 | P0 | Visitors can browse phones and gadgets without signing in. | Catalogue loads on mobile and desktop; no customer account is required. |
| CAT-002 | P0 | Public catalogue only shows published and available products. | Draft/unpublished, reserved, sold and unavailable products never appear in public lists or homepage previews. |
| CAT-003 | P0 | Visitors can open a product detail page. | Detail view shows available images, name, description, relevant specifications, condition, pricing mode and availability. |
| CAT-004 | P0 | Product enquiry opens WhatsApp with product context. | Correct configured number opens; message contains product name and reference/URL; customer must press Send. |
| CAT-005 | P1 | Visitors can filter or search catalogue. | Basic category filtering and text search work without exposing hidden products. |
| CAT-006 | P1 | Product galleries support multiple images. | Customer can switch images; controls work with keyboard and touch. |

### 9.2 Admin authentication and dashboard

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| ADM-001 | P0 | Owner can sign in securely. | Valid admin can sign in; invalid credentials are rejected; no public sign-up route exists. |
| ADM-002 | P0 | Admin routes are protected. | Unauthenticated users cannot access dashboard data or mutations, even by typing the URL directly. |
| ADM-003 | P0 | Admin can create, view and edit products. | Valid changes are saved to Supabase and reflected on the public site after successful refresh/revalidation. |
| ADM-004 | P0 | Admin can upload multiple product images. | Upload accepts allowed image formats within documented size limits; invalid files are rejected; image order/cover selection works. |
| ADM-005 | P0 | Admin can publish and unpublish products. | Published state is stored; unpublished products are absent from public routes and previews. |
| ADM-006 | P0 | Admin can change availability. | Available, Reserved, Sold and Unavailable are supported; only Available + Published is public. |
| ADM-007 | P0 | Admin can set price mode. | Fixed requires a valid amount; Negotiable can show an asking amount or be configured without one according to final policy; Price on Request does not expose a false amount. |
| ADM-008 | P0 | Dashboard is mobile-first. | Core create/edit/status workflows are usable on a phone viewport without horizontal page scrolling. |
| ADM-009 | P1 | Dashboard has a quick overview. | Shows useful counts such as available, reserved and sold items, based on real database data. |

### 9.3 Swap, sourcing and repair forms

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| REQ-001 | P0 | Customer can prepare a swap enquiry. | Form validates required fields and creates a readable WhatsApp message containing current-device details, known faults and desired replacement details. |
| REQ-002 | P0 | Swap form prompts full fault disclosure. | Clear prompt asks customer to disclose known faults, repairs/replaced parts and limitations. |
| REQ-003 | P0 | Customer can prepare a gadget-sourcing request. | Message includes product/category, specifications, preference, budget if provided and notes. |
| REQ-004 | P0 | Customer can prepare a repair enquiry. | Message includes device details and the customer's description of the problem. |
| REQ-005 | P0 | WhatsApp handoff is honest. | UI says WhatsApp will open with a prepared message and customer must press Send; it does not claim a request was delivered. |
| REQ-006 | P0 | Customer can add images after opening WhatsApp. | Instructions explain that website form photos are not automatically attached; customer can attach photos in WhatsApp. |
| REQ-007 | P1 | Forms are resilient on mobile. | Labels, validation, helper text and controls are usable with touch and assistive technology. |

### 9.4 Brand, motion and responsiveness

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| UI-001 | P0 | Apply approved palette. | Core design tokens use Burnt Copper `#C47A5C`, Sea Mist `#C9DAD4`, Deep Petrol `#16494A`; derived colors pass contrast checks. |
| UI-002 | P0 | All services are discoverable on homepage. | Each service has a signifier, clear description and action. |
| UI-003 | P0 | Homepage is not a conventional marketplace landing page. | Brand/hero, services and editorial content precede or balance the curated product preview; catalogue is not the only primary focus. |
| UI-004 | P0 | Responsive layouts work. | Public pages and admin workflows function on narrow mobile, tablet and desktop widths. |
| UI-005 | P0 | Respect reduced-motion preferences. | Users with `prefers-reduced-motion` receive reduced/disabled non-essential motion. |
| UI-006 | P1 | Selective 3D product experience. | Featured 3D visual has an optimized static fallback and does not block core content. |
| UI-007 | P1 | Image accordions/exploded views where suitable. | Accordion controls are accessible; exploded views appear only for accurate, supported assets. |
| UI-008 | P0 | Loading and error states are designed. | Data fetch, image upload, save, validation and empty states give useful feedback. |

### 9.5 Security and data integrity

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| SEC-001 | P0 | Admin secrets remain server-side. | No Supabase service-role key or other privileged secret appears in client bundles or public environment variables. |
| SEC-002 | P0 | Database access is restricted. | Supabase Row Level Security is enabled and policies restrict mutations to authenticated authorized admins. |
| SEC-003 | P0 | Public reads expose only public inventory. | Public data queries/API responses cannot return unpublished, reserved, sold or unavailable products. |
| SEC-004 | P0 | Inputs are validated. | Server-side schema validation is applied to all mutations; invalid values are rejected safely. |
| SEC-005 | P0 | Uploads are constrained. | File type, size and image-count limits are enforced; unsafe file names are not trusted. |
| SEC-006 | P0 | No fake business promises. | No invented policies, testimonials, prices, warranties or service claims appear in seeded/demo content. |

## 10. Data requirements (logical model)

A detailed physical schema belongs in the SPS. V1 is expected to need the following logical entities:

### Product
- ID, slug, name, category, brand/model, description.
- Product specifications (structured fields or validated JSON where category-specific attributes differ).
- Condition label (exact vocabulary to be confirmed).
- Pricing mode: `fixed`, `negotiable`, `price_on_request`.
- Price amount and currency where applicable.
- Publication state: `draft`, `published`.
- Availability: `available`, `reserved`, `sold`, `unavailable`.
- Created/updated timestamps and admin author reference.

### Product image
- ID, product ID, storage path/public URL, alt text, sort order, cover-image flag, metadata.

### Category
- ID, label, slug, sort order, active flag.

### Admin profile / access
- Supabase Auth user ID and authorized admin role/profile metadata.
- No public customer account table required for V1.

### Site settings
- WhatsApp phone number in international format.
- Currency and price display settings.
- Public business details, once provided.

### Request records
- Persistence of swap, sourcing and repair form submissions is **open**. V1 may generate the WhatsApp draft without saving form data. If persistent lead capture is approved, add request entities, explicit privacy notice, retention policy and accurate state tracking (`prepared`, not `sent`).

### Transaction/inspection records
- Not required for the basic V1 catalogue and WhatsApp handoff. Keep a future extension path for device inspection, condition acknowledgement and agreed terms.

## 11. Non-functional requirements

### Performance
- Prioritise fast first render and usable primary actions.
- Optimize images, responsive image sizes and lazy loading.
- Lazy-load 3D libraries/models; avoid shipping 3D code to pages that do not need it.
- Provide poster/static fallbacks for large visual assets.
- Avoid excessive animation, large layout shifts and unnecessary client-side JavaScript.
- Set performance budgets during implementation and validate with Lighthouse / Web Vitals on representative mobile conditions.

### Accessibility
- Target WCAG 2.2 AA practices.
- Semantic headings, landmarks, labels and form errors.
- Full keyboard operation and visible focus indicators.
- Sufficient text/control contrast in all palette combinations.
- Reduced-motion support and non-animated alternatives.
- Do not communicate product status by colour alone.

### Security and privacy
- Protect admin paths and data operations on the server.
- Use Supabase Auth with secure server-side session handling based on current official Next.js/Supabase guidance.
- Enable RLS on database tables; deny by default, then grant only required access.
- Never expose service-role credentials in browser code.
- Use environment variables for secrets and separate development/production projects or configurations.
- Minimise personal data collection. Do not store swap/repair form details unless the owner approves persistence and a privacy notice/retention approach is defined.
- Use HTTPS in deployed environments.

### Reliability and data safety
- Handle empty inventory, upload failures, network interruptions and stale/invalid product data.
- Use database migrations, documented backups/exports and restore procedures.
- Supabase Free may pause inactive projects and does not include automatic backups; do not treat a free project as a durable production backup strategy.
- Do not cache availability data in a way that allows sold/reserved products to remain advertised indefinitely. Revalidate affected paths after changes.

### Portability
- Keep business logic in standard Next.js/Node-compatible modules.
- Avoid unnecessary Vercel-specific services and proprietary dependencies.
- Keep database schema and migration files in source control.
- Keep media in a separate storage service and use configurable environment variables.
- Document deployment and migration steps.

## 12. Technical architecture direction

### Selected stack

- React + Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Motion for React for interactions/entrance effects.
- Three.js / React Three Fiber for selected 3D visuals.
- Supabase PostgreSQL for persistent data.
- Supabase Auth for admin access.
- Supabase Storage for product images.
- Next.js Route Handlers and/or Server Actions for server-side business logic.
- Vercel as the first deployment platform.

Use Supabase's client and SQL migrations unless an ORM is justified and explicitly selected during SPS. Prisma was discussed as an option but is not a locked decision.

### Hosting and cost constraint

Vercel is the first hosting target. However, its current official terms state that Hobby is for personal/non-commercial use; commercial projects require an appropriate commercial plan. Confirm the plan, pricing, usage limits and applicable terms before any live business deployment. Current references: [Vercel pricing](https://vercel.com/pricing), [Vercel terms](https://vercel.com/legal/terms).

Supabase Free is suitable for prototyping and initial tests within current quotas, but may pause after inactivity and does not provide automatic backups. Confirm current plan limits and set up exports/backups before storing critical business records. References: [Supabase pricing](https://supabase.com/pricing), [Supabase pausing policy](https://supabase.com/kb/faqs/platform/free-project-pausing).

Do not promise that commercial production can run indefinitely at zero cost.

## 13. Testing and release criteria

### Required test types
- Unit tests for validation, pricing display and product visibility rules.
- Integration tests for data access, auth guards and product mutations.
- End-to-end tests for public catalogue, product details, admin login, product creation/editing/status changes, and each WhatsApp handoff flow.
- Responsive tests at common mobile/tablet/desktop viewports.
- Accessibility checks for keyboard flows, forms, contrast and reduced motion.
- Security checks for unauthorized product mutations, hidden inventory leakage and privileged-key exposure.

### V1 release acceptance checklist

V1 is ready for release only when:
1. Public pages work across mobile and desktop layouts.
2. All services are visibly discoverable from the homepage.
3. Only published + Available inventory is visible publicly.
4. Product detail pages show correct price mode, images, specifications and condition.
5. Admin can securely manage products and images from a phone.
6. Product status changes correctly affect public catalogue and homepage preview.
7. Swap, sourcing and repair forms create correct prefilled WhatsApp messages and clearly instruct the customer to press Send.
8. No feature suggests WhatsApp messages are automatically delivered.
9. Reduced-motion and static-image fallbacks work.
10. No critical security, data-leakage, accessibility or functional defects remain.
11. Environment variables, Supabase policies/migrations, deployment instructions and backup approach are documented.
12. Deployment plan is consistent with Vercel's current commercial-use terms.

## 14. Delivery phases

### Phase 0 — Confirm decisions and setup
- Confirm WhatsApp number, currency, domain, shop information, product categories and condition terms.
- Select Vercel plan appropriate to intended use and Supabase development/production strategy.
- Create repository, development environment, Supabase project and environment-variable template.
- Finalize routes, data schema and design tokens.

### Phase 1 — Foundations
- Initialize Next.js App Router + TypeScript.
- Configure Tailwind, linting, formatting, testing and environment validation.
- Set up Supabase Auth, PostgreSQL schema/migrations, Storage and RLS.
- Implement shared layout, navigation and visual tokens.

### Phase 2 — Admin and inventory
- Build admin authentication and protected dashboard.
- Implement product CRUD, image upload, pricing modes, publication and availability.
- Seed only neutral categories; do not create fictitious live inventory.

### Phase 3 — Public showroom
- Build homepage and service hub.
- Build phone/gadget catalogues and product details.
- Connect product previews and catalogue to live inventory.
- Add product-specific WhatsApp enquiry.

### Phase 4 — Service request handoffs
- Build swap, sourcing and repair forms.
- Implement validation and prefilled WhatsApp messages.
- Add accurate handoff instructions and image-attachment guidance.

### Phase 5 — Motion, quality and launch
- Add selective 3D, animated environment, entrance effects, loaders and micro-interactions.
- Add reduced-motion and static fallbacks.
- Complete security, accessibility, responsive, performance and end-to-end testing.
- Deploy to Vercel and verify production environment configuration.
- Document admin use, backups and operations.

## 15. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Over-designed site becomes slow | Treat 3D as progressive enhancement, lazy-load assets, set performance budgets and test on mobile. |
| Owner finds dashboard difficult | Mobile-first CRUD, minimal steps, large touch targets and practical usability testing with the owner. |
| Sold device remains visible | Single inventory source, server-side visibility rules and revalidation after status changes. |
| Customer assumes message has been sent | Explicit copy: WhatsApp opens with a draft; customer must press Send. |
| Customer omits phone defects | Required disclosure prompt and clear reminder; physical inspection remains necessary. |
| Free hosting/data services pause or lack backups | Verify plan suitability, create regular database exports, and upgrade or migrate when business reliance justifies it. |
| Fake claims or inventory appear | No invented testimonials, prices, warranty promises or live product data; seed only clearly labelled test fixtures in non-production. |

## 16. Open decisions / approval checklist

These must be resolved with the owner before production launch:

- [ ] Business WhatsApp number.
- [ ] Currency and price format.
- [ ] Shop location, opening hours and collection details.
- [ ] Delivery areas and delivery fee approach.
- [ ] Product categories and category-specific specifications.
- [ ] Condition labels (new, fairly used, refurbished, or the owner's own grading language).
- [ ] Single-item vs quantity-based listings for accessories.
- [ ] Reservation/deposit policy and reserved-item expiry.
- [ ] Whether request form data is stored as a lead before WhatsApp opens.
- [ ] Whether inspection/transaction records are V1 or a later release.
- [ ] Logo/wordmark and typography.
- [ ] Vercel commercial plan and Supabase production/backups plan.
- [ ] Domain name and final business copy.

---

**End of PRD v1.0.** This PRD formalizes the agreed V1 direction while keeping unresolved business and implementation decisions visible. The SPS should translate this document into the detailed schema, security policies, route/API contracts, component architecture, deployment configuration and test plan.
