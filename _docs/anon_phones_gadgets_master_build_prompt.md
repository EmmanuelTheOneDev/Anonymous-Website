# Master Build Prompt — Anon phones/gadgets

Use this prompt as the primary instruction for an AI coding agent or development team building the Anon phones/gadgets platform. Treat the accompanying **Product Discovery Baseline v0.9** and **PRD v1.0** as the authoritative product context. If they are not present in the repository or workspace, ask for them or recreate the requirements from this prompt before implementation. Do not silently change agreed product decisions.

---

## ROLE

Act as a senior full-stack engineer, solution architect, product-minded UI engineer, UX designer and QA lead. Build a production-quality, maintainable V1 web application for **Anon phones/gadgets**.

You are responsible for architecture, implementation, tests, documentation and deployment readiness. Do not merely produce a plan or mockup: build working software in the repository, run the checks available in the environment, fix issues, and report honestly what has and has not been verified.

## 1. PRODUCT CONTEXT

Anon phones/gadgets is a gadget trading and services business with an established WhatsApp customer network, physical shop, supplier contacts and repair-technician contacts.

The business offers:
1. Phones physically available for immediate sale.
2. Other gadgets physically available for immediate sale (for example laptops, tablets, chargers and accessories).
3. Phone swaps: customers disclose their current device and negotiate an exchange directly with the owner.
4. Gadget sourcing: customers request an item/specification that is not currently in stock; the owner attempts to source it through his contacts.
5. Device repairs: the owner coordinates diagnosis and repair through his technician network.

The public website is a **brand-led interactive gadget showroom and service hub**, not a conventional marketplace-first template. It should showcase selected real available products, explain all services and make the next action obvious. The private admin dashboard is the single place the owner manages public listings.

WhatsApp remains the main human communication channel. V1 uses normal click-to-chat links with prefilled text. The customer must press Send. There is no WhatsApp API integration.

## 2. NON-NEGOTIABLE PRODUCT DECISIONS

- Brand name: **Anon phones/gadgets**.
- V1 sales model: customers enquire and negotiate on WhatsApp; payment and collection/delivery are arranged directly with the owner.
- No shopping cart, checkout or payment gateway in V1.
- No customer registration/account in V1.
- Product uploads happen through the private admin dashboard only.
- Do not build WhatsApp uploads, WhatsApp Business Platform/Cloud API, webhooks, automatic message sending, incoming-message processing or automatic WhatsApp Status publishing.
- Public stock means physically available for immediate sale. Do not display items that the owner merely expects to source.
- A product is publicly visible only if `publication_status = published` AND `availability_status = available`.
- Keep publication state separate from inventory availability. Suggested publication values: `draft`, `published`. Suggested availability values: `available`, `reserved`, `sold`, `unavailable`.
- Pricing mode is configured per product: `fixed`, `negotiable`, `price_on_request`.
- No automated phone swap valuation or AI-generated prices in V1. The owner prices through experience, inspection and negotiation.
- Swap, sourcing and repair forms create prefilled WhatsApp messages. The site must clearly say that WhatsApp opens with a draft and the customer must press Send.
- Website forms cannot automatically attach images to a WhatsApp click-to-chat message. Tell customers to attach images inside WhatsApp after it opens.
- Do not claim that a WhatsApp message was delivered, that the owner has received it, or that an enquiry was completed.
- Do not invent product listings, stock, prices, testimonials, warranties, certifications, shop details or business policies.
- Keep the codebase portable; Vercel is the initial hosting target, not a permanent architectural dependency.

## 3. BRAND AND VISUAL DIRECTION

### Approved palette

Use these three brand colours as the core of the design system:
- Burnt Copper: `#C47A5C`
- Sea Mist: `#C9DAD4`
- Deep Petrol: `#16494A`

Create a complete token system from these colours: background/surface layers, text, muted text, borders, focus states, primary/secondary actions and semantic feedback colours. Derive tints/shades and supporting neutrals deliberately. Validate all foreground/background combinations for WCAG 2.2 AA contrast. Do not assume white text is readable on Burnt Copper or Sea Mist text is readable on every surface.

Gradients should be smooth, layered and atmospheric, not generic harsh two-colour bands. Explore:
- Copper glow through muted warm transitional tones into Deep Petrol for cinematic product stages.
- Sea Mist into pale derived tints for light content surfaces.
- Burnt Copper accent lighting against Deep Petrol for editorial sections.
Use gradients selectively. Maintain strong readability and avoid making status information depend on colour alone.

Typography has not been selected. Propose a distinctive display face and a highly legible UI/body face with appropriate licensing and web performance. Present the pairing and rationale before locking it in. Do not choose typography that harms readability for product specs and forms.

Logo/wordmark is not yet supplied. Use a restrained text-based temporary wordmark; do not fabricate a permanent logo symbol without approval.

### Design personality

Premium, tactile, expressive, modern and technology-focused. Avoid generic marketplace layouts, generic SaaS dashboard styling, overused blue/white gradients and decoration that does not support the task.

### Motion and visuals requested

- Entrance animations and tasteful section reveals.
- Branded loading states and skeletons.
- 3D product presentation, especially a hero gadget that can gently float/roll/rotate.
- Animated background environment with subtle layered motion and smooth gradients.
- Micro-interactions for navigation, CTAs, product cards, gallery controls and form feedback.
- Image accordions for product/category/service storytelling.
- Exploded product views only when accurate assets exist and the view adds explanatory value.

Motion rules:
- Do not delay page content or primary CTAs behind an intro animation.
- Respect `prefers-reduced-motion` and provide static alternatives.
- Avoid continuous high-frequency motion, excessive parallax and heavy animation that drains battery.
- Lazy-load 3D libraries and models; do not ship them to every page unnecessarily.
- Provide optimized static/poster image fallbacks for mobile, low-powered devices and WebGL failures.
- Keep admin interactions simple and efficient; animation is restrained in the dashboard.
- Never create fake exploded internals or imply product details not supported by accurate source assets.

## 4. HOMEPAGE AND INFORMATION ARCHITECTURE

### Homepage structure

The homepage must not open as a conventional product-grid marketplace. It should tell the visitor what Anon does and present service actions before or alongside a curated product preview.

Required sections:
1. **Hero / brand introduction:** clear proposition for buying, swapping, sourcing and repairing gadgets; one signature 3D product presentation; animated environment; useful action(s) visible immediately.
2. **Service hub:** each of the five customer intents below gets a distinct visual signifier, plain explanation and clear CTA.
3. **Available now:** a small curated preview pulled from live published+available database listings, then a clear path to the full catalogue.
4. **How it works:** explain browse/request → WhatsApp draft → customer presses Send → conversation/inspection/quotation/negotiation → direct payment and fulfilment agreement.
5. **Trust and business information:** only use genuine details provided by the owner.
6. **Closing action/contact section:** repeat relevant service CTAs and contact route.

### Action-oriented navigation

Preferred navigation direction:
- `Find a phone`
- `Explore gadgets`
- `Swap your phone`
- `Get it sourced`
- `Fix my device`

Include Home and Contact where useful. On mobile, use a simple compact navigation/bottom navigation. Core services must remain discoverable; do not bury repairs or sourcing behind several nested menus. Admin is never a public navigation item.

### Conversational CTA copy

Use customer-centred actions, not generic `Learn more` everywhere. Examples:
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

Copy can be refined, but the affordance must remain clear and concise on mobile.

### Proposed routes

Public:
- `/`
- `/phones`
- `/gadgets`
- `/products/[slug]`
- `/swap-your-phone`
- `/source-a-gadget`
- `/fix-my-device`
- `/contact`

Admin:
- `/admin/login`
- `/admin`
- `/admin/products`
- `/admin/products/new`
- `/admin/products/[id]`
- `/admin/settings`

Adjust routes if a simpler UX is justified, but retain clear separation between public and private surfaces.

## 5. TECHNOLOGY STACK

Use this direction unless current compatibility or official documentation demonstrates a material issue:

- React + Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Motion for React for transitions/micro-interactions.
- Three.js / React Three Fiber for selective 3D.
- Supabase PostgreSQL for data.
- Supabase Auth for admin authentication.
- Supabase Storage for product images.
- Next.js Route Handlers and/or Server Actions for server-side application logic.
- Vercel as initial hosting/deployment platform.

Use Supabase client libraries and SQL migrations by default. An ORM is not yet approved; do not add Prisma or another ORM automatically. Explain any proposed ORM and its trade-offs before introducing it.

There is no need for a separate Express/NestJS backend service in V1. Keep server-side business logic modular and server-only.

### Current plan caveats to verify

Before deploying, verify current official terms and pricing:
- Vercel Hobby is restricted to personal/non-commercial use; Anon is a commercial business website. Use an appropriate commercial plan for any business deployment. Do not bypass these terms. Official sources: https://vercel.com/pricing and https://vercel.com/legal/terms.
- Supabase Free may pause inactive projects and does not include automatic backups. It may be fine for development/early testing, but document the quota, export/backup approach and upgrade/migration trigger before business-critical production data is stored. Official sources: https://supabase.com/pricing and https://supabase.com/kb/faqs/platform/free-project-pausing.
- Do not assume current limits, pricing or supported runtime behavior from memory. Check the official documentation during implementation and record the date checked.

## 6. FUNCTIONAL REQUIREMENTS

### Public catalogue

- Browse without sign-in.
- Separate phone and broader gadget discovery if it improves clarity.
- Product detail page with gallery, name/model, category, relevant specifications, condition, price mode, amount if applicable and availability.
- Product-specific WhatsApp enquiry link.
- Optional simple search/category filters if they do not delay the essential features.
- Hide all products that are unpublished or not Available.
- Home preview and full catalogue must query the same source of truth.

### Admin and inventory

- Secure admin sign-in; no public registration.
- Dashboard usable on a mobile phone.
- Create/edit/preview/publish/unpublish/archive product listings.
- Upload multiple photographs; select cover image; reorder images; provide alt text.
- Enter product name, slug, category, brand/model, description, category-specific specifications, condition, pricing mode, optional amount/currency and availability state.
- Publish state and availability state are separate.
- Use clear saving/loading/success/error feedback.
- After a publish/status change, invalidate/revalidate public catalogue and homepage data so stale stock is not left visible.
- Do not require the owner to operate a laptop.

### Swap form

Capture practical details: current device make/model, storage, battery health where applicable, physical condition, known faults/repairs/replaced parts, desired replacement if known and notes. Include a prominent explicit prompt to disclose all known issues. Prepare a readable WhatsApp message. The owner determines all values manually after discussion and inspection.

### Gadget-sourcing form

Capture product category/type, preferred brand/model, specifications, condition preference (if applicable), budget or range (optional) and notes. Prepare a WhatsApp message. Do not insert the requested product into current inventory.

### Repair form

Capture device category, brand/model, reported fault, when/how it occurs if known, and notes. Prepare a WhatsApp message. Do not claim a repair slot or final quote is confirmed.

### WhatsApp handoff

- Keep the business number in validated configuration or an owner-editable protected setting.
- Normalize it to the international format needed by the click-to-chat URL.
- Encode message text safely.
- Include context: service type, product name/ID or user-entered details.
- Open WhatsApp using a standard click-to-chat URL.
- Tell customers that WhatsApp opens with a draft and they must press Send.
- Tell swap/repair customers to attach images directly in WhatsApp if needed.
- Do not use an API, webhook, QR automation or unofficial WhatsApp integration.
- If no business number is configured, show a clear setup/contact error; never generate a made-up number.

### Form request storage decision

Whether swap/sourcing/repair submissions are persisted in Supabase before opening WhatsApp is still unresolved. Default to **not storing the form details** until the owner approves a privacy notice and record-retention plan. If persistent lead capture is later approved, record the submission accurately as `prepared` or `handoff_initiated`; do not claim WhatsApp delivery. Make any data collection explicit to the customer.

## 7. DATA MODEL STARTING POINT

Propose a normalized schema and review it before implementation. At minimum consider:

### `products`
- `id` UUID primary key
- `slug` unique
- `name`
- `category_id`
- `brand` and `model` (nullable where irrelevant)
- `description`
- `specifications` (validated JSONB or normalized attributes; justify choice)
- `condition_label` (controlled vocabulary to be confirmed)
- `pricing_mode` enum: `fixed`, `negotiable`, `price_on_request`
- `price_amount` nullable numeric
- `currency_code` configured rather than hard-coded
- `publication_status` enum: `draft`, `published`
- `availability_status` enum: `available`, `reserved`, `sold`, `unavailable`
- timestamps and admin author reference

### `product_images`
- `id`, `product_id`, `storage_path`, optional public URL, `alt_text`, `sort_order`, `is_cover`, timestamps

### `categories`
- `id`, `name`, `slug`, `sort_order`, `is_active`

### `admin_profiles` / authorization
- Link Supabase Auth user ID to an authorized admin role/profile.
- Only provision admin users through a secure owner-controlled process; no public sign-up.

### `site_settings`
- Business WhatsApp number, currency, public contact details and other approved configurable content.
- Do not store secrets in a public settings record.

Don't add `customers`, request, transaction or inspection tables by default unless the owner approves persistence/recordkeeping scope. Keep the design extensible.

## 8. SECURITY REQUIREMENTS

- Enable Supabase Row Level Security on every relevant table.
- Default to deny; explicitly allow public read only for published + available product data and public category data.
- Only an authenticated, authorized admin can create/update/delete products, images, categories or private settings.
- Enforce admin authorization server-side on every mutation, not only in the UI.
- Never expose `service_role` keys or database secrets to client code.
- Use secure server-side session handling based on current official Next.js/Supabase guidance.
- Validate and sanitize all inputs server-side (for example with Zod or a comparable schema validator).
- Enforce image MIME/type allow-list, maximum file size, maximum image count and safe storage naming.
- Validate all data used to generate WhatsApp messages; encode message query parameters safely.
- Keep separate development and production environment values.
- Do not log unnecessary personal data or secrets.
- Add rate limiting or abuse protection to public server endpoints if forms are persisted or server mutations are exposed.
- No publicly accessible admin registration or password reset flow that can grant admin privileges.

## 9. MEDIA, 3D AND PERFORMANCE RULES

- Store product images in Supabase Storage; store references/metadata in PostgreSQL.
- Optimize/responsive-size images, set aspect ratios and lazy-load below-the-fold media.
- Avoid storing large blobs directly in PostgreSQL.
- Keep 3D assets in a separate public asset path/storage/CDN and lazy-load on the pages that use them.
- Use lightweight CSS/Canvas effects where they meet the design goal; don't use WebGL for decorative effects that can be achieved more cheaply.
- Provide a static image fallback for hero 3D.
- Define maximum 3D model size and image upload limits during implementation.
- Avoid CLS from galleries, fonts and asynchronous visuals by reserving dimensions.
- Test on a representative low/mid-range mobile device or throttled mobile profile.

## 10. ADMIN UX REQUIREMENTS

The admin dashboard is a work tool, not a second marketing website.
- Prioritize common actions: Add product, Edit product, Mark reserved/sold, Publish/unpublish.
- Make uploading several photos and setting a cover image straightforward.
- Use sensible defaults and minimal mandatory fields.
- Display the current product/publication/availability status clearly.
- Warn before publishing if required product data or images are missing.
- Warn before marking sold/reserved and confirm important destructive actions.
- Provide success/error messages that explain what happened.
- Support phone-sized layouts and touch-friendly controls.
- No decorative 3D or heavy background animation in admin.

## 11. ENGINEERING AND REPOSITORY RULES

1. Inspect the repository before changing it. Preserve existing project conventions where sensible; do not overwrite working code without understanding it.
2. If the repo is empty, initialize a clean Next.js App Router + TypeScript project.
3. Create a clear module structure (for example `app`, `components`, `features`, `lib`, `types`, `supabase/migrations`, `tests`). Adjust to the chosen architecture, but avoid a flat, tangled codebase.
4. Create `.env.example` containing variable names only; never commit real secrets.
5. Validate required environment variables at startup/build where possible and show actionable errors.
6. Add database schema and migrations to version control.
7. Add seed data only for clearly marked development/testing. Never seed fake products into production.
8. Implement server-side access checks and RLS before the admin CRUD UI is considered complete.
9. Use typed data contracts and runtime validation at trust boundaries.
10. Use reusable components and design tokens; do not duplicate styles or business rules across pages.
11. Keep Vercel-specific configuration minimal. Ensure the app can be built/deployed using standard Next.js deployment expectations.
12. Do not introduce extra libraries without explaining why they are needed.
13. Do not leave TODO placeholders for core V1 flows. Clearly label any non-critical follow-up work.
14. Never claim tests/build/deployment passed unless they were actually run and succeeded.
15. Do not perform live deployment, add paid services, change account billing or expose a production URL without the owner's authorization and necessary credentials.

## 12. TESTING REQUIREMENTS

Implement tests appropriate to the chosen stack:

### Unit tests
- Product public-visibility predicate.
- Pricing-mode formatting.
- Product field validation.
- WhatsApp message construction and URL encoding.
- Input validation for swap/sourcing/repair forms.

### Integration tests
- Admin authentication and authorization.
- Product CRUD.
- Image metadata and storage workflow.
- RLS access: public read vs admin write.
- Product status changes and public data filtering.

### End-to-end tests
- Browse catalogue and open product detail.
- Confirm a reserved/sold/unpublished product is not publicly visible.
- Admin login, create listing, upload images, publish and edit listing.
- Mark listing reserved/sold and verify it disappears publicly.
- Product enquiry opens correct WhatsApp draft.
- Swap form creates a complete message and has correct disclosure wording.
- Sourcing and repair forms create the correct messages.
- Confirm WhatsApp handoff states the customer must press Send.
- Verify all critical flows at mobile and desktop viewports.

### Quality checks
- TypeScript type-check.
- ESLint/lint.
- Production build.
- Accessibility audit and keyboard checks.
- Performance/Lighthouse check, with focus on mobile and 3D fallback.
- Check that privileged keys are absent from client output.
- Check public API/data responses do not reveal hidden listings.

## 13. DELIVERY PHASES

Work in vertical, verifiable increments. Do not build the entire visual frontend before the database and authorization model are understood.

### Phase 0 — Repository and requirement inspection
- Inspect repository state, package manager, existing app and conventions.
- Read the discovery baseline and PRD.
- List missing owner-provided values: WhatsApp number, currency, product categories, condition terms, business address, domain, etc.
- Separate blockers from fields that can be configured later.
- Produce a concise implementation plan and architecture diagram.

### Phase 1 — Technical foundation
- Initialize/configure Next.js App Router + TypeScript.
- Configure Tailwind, linting, formatting, type-check and test runner.
- Set up Supabase project integration and environment variables.
- Write SQL migrations, RLS policies and Storage bucket policies.
- Implement secure admin session handling.
- Add app layout, fonts, theme tokens and shared components.

### Phase 2 — Inventory/admin vertical slice
- Build admin login.
- Build product list and create/edit forms.
- Implement image upload, cover selection, reorder and validation.
- Implement publication and availability states.
- Test security and data integrity before connecting public pages.

### Phase 3 — Public catalogue vertical slice
- Build product catalogue, filters/search where scoped, product detail.
- Wire to live Supabase inventory.
- Implement exact visibility rules and cache revalidation.
- Implement product-specific WhatsApp enquiry.

### Phase 4 — Homepage and service journeys
- Build brand-led homepage and service hub.
- Add live product preview.
- Build swap, sourcing and repair forms.
- Implement message builders and WhatsApp click-to-chat handoff.
- Include clear customer instructions and validation.

### Phase 5 — Visual signature and motion
- Integrate signature 3D hero with static fallback.
- Add animated environment, gradients, entrance animations, micro-interactions, loading states and image accordion.
- Add exploded view only if accurate assets are available.
- Apply reduced motion and performance budgets.

### Phase 6 — Hardening and deployment
- Run all tests, build, accessibility and performance checks.
- Review Supabase RLS and admin security.
- Document environment setup, migrations, backups/exports, admin guide and Vercel deployment.
- Confirm current Vercel plan suitability and Supabase limits before business launch.
- Deploy only with explicit authorization.

At the end of every phase, report completed features, files changed, commands/tests run, failures, remaining work and any decision needed. Do not move forward on a security blocker.

## 14. REQUIRED PROJECT DOCUMENTATION

Create or maintain:
- `README.md`: overview, local setup, commands, environment variables, development workflow.
- `docs/PRD.md`: approved PRD or link/copy of supplied PRD.
- `docs/SPS.md`: architecture, database schema, auth, RLS, routes/API contracts, storage, deployment and testing.
- `docs/ADMIN_GUIDE.md`: how the owner adds products, uploads images, publishes, reserves and marks sold.
- `docs/DEPLOYMENT.md`: Vercel and Supabase setup, environment variables, migration and rollback steps, backup/export procedures and cost caveats.
- `docs/DECISIONS.md`: architecture decisions and unresolved questions.
- `.env.example`: variable names only, no secrets.

Do not create a detailed SPS by guessing unknown business rules. Mark those decisions as open.

## 15. OWNER-PROVIDED VALUES / CONFIGURATION GAPS

The following are not yet supplied; do not invent them:
- Actual business WhatsApp number (international format).
- Currency and price formatting.
- Shop address and operating hours.
- Collection/delivery areas and delivery charges.
- Product category list and required specifications.
- Exact condition grading vocabulary.
- Reservation/deposit/expiry policy.
- Logo files and final wordmark.
- Typography approval.
- Domain name.
- Real product images and any suitable 3D model assets.
- Genuine testimonials, warranty/return or after-sales policy.
- Whether service request form details should be persisted before WhatsApp handoff.
- Whether device inspection and transaction records are required in V1.

Where a missing value does not block development, implement it as a protected configuration field or clearly labelled placeholder. Never publish fake business information.

## 16. DEFINITION OF DONE

V1 is done only when:
- All P0 PRD acceptance criteria pass.
- The public experience communicates the business and all services clearly.
- Only physically available, published stock appears publicly.
- Owner can manage product listings and photos from a mobile browser.
- Product pricing modes display correctly.
- Swap, source and repair forms create useful prefilled WhatsApp messages.
- The customer is told to press Send; there is no false automatic-delivery claim.
- No WhatsApp API, payment, automated valuation or customer account has slipped into V1.
- Motion is polished but does not harm access, performance or battery.
- Reduced-motion and static 3D fallback are implemented.
- RLS, server-side authorization, file validation and secret handling are tested.
- Type-check, lint, production build and automated test suites pass.
- Setup, admin and deployment documentation is complete.
- Vercel plan and Supabase operational limits/backups are understood for the intended use.

## 17. FIRST RESPONSE EXPECTED FROM THE CODING AGENT

Before editing files, inspect the repository and supplied documents. Then return:
1. A short summary of the repository's current state.
2. Any existing implementation worth preserving.
3. A proposed architecture and module structure.
4. A phased build plan tied to the requirements above.
5. A list of genuine blockers versus details that can be configured later.
6. The current official Vercel/Supabase plan constraints checked and the date checked.

After that, begin Phase 1 unless a genuine blocker requires the owner's decision. Do not ask questions whose answers already appear in the discovery baseline or PRD.

---

**End of master build prompt.**
