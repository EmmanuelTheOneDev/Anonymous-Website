import Image from "next/image";
import { MotionLink } from "@/components/motion/motion-link";
import { Reveal } from "@/components/motion/reveal";
import { AmbientBackground } from "@/components/showroom/ambient-background";
import { DemoProductCard } from "@/components/showroom/demo-product-card";
import { Faq } from "@/components/showroom/faq";
import { FeaturedPresentation } from "@/components/showroom/featured-presentation";
import { HowItWorks } from "@/components/showroom/how-it-works";
import { ProductAccordion } from "@/components/showroom/product-accordion";
import { ServiceShowcase } from "@/components/showroom/service-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppChatPhone } from "@/components/showroom/whatsapp-chat-phone";
import { getShowroomProducts } from "@/lib/showroom-products";

export default async function Home() {
  const { products, source } = await getShowroomProducts();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="relative flex min-h-[calc(100svh-73px)] overflow-x-clip bg-[radial-gradient(ellipse_at_top_right,_rgba(196,122,92,0.4),_transparent_45%),linear-gradient(135deg,_#16494a_0%,_#1f5a5a_45%,_#c9dad4_100%)]">
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1920&q=80"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-25 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#16494a]/80 via-[#1f5a5a]/75 to-[#c9dad4]/60" />
          </div>
          <AmbientBackground />
          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-12">
            <Reveal className="max-w-xl">
              <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm text-sea-mist">
                Phones, Gadgets, Swaps, Sourcing and Repairs
              </p>
              <h1 className="mt-6 font-[family-name:var(--font-serif)] text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">
                Good tech,<br />
                Affordable price.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-sea-mist/95">
                Shop phones and gadgets, swap what you have, or get a device fixed. Tell us what you need.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <MotionLink href="/phones" variant="primary" className="bg-copper hover:bg-copper/90">
                  Shop phones
                </MotionLink>
                <MotionLink href="/contact" variant="secondary" className="hover:bg-white/10">
                  Talk to us
                </MotionLink>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <WhatsAppChatPhone />
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-copper">What do you need?</p>
            <h2 className="mt-4 font-[family-name:var(--font-serif)] text-4xl leading-none text-petrol sm:text-5xl">
              Pick the service, we handle the rest.
            </h2>
          </Reveal>
          <div className="mt-12">
            <ServiceShowcase />
          </div>
        </section>

        <section className="border-y border-line bg-paper-2">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-copper">How it works</p>
              <h2 className="mt-4 font-[family-name:var(--font-serif)] text-4xl leading-none text-petrol sm:text-5xl">
                Four steps. Zero stress.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink-muted">
                Tell us what you need and we get back to you fast. We take it from there.
              </p>
            </Reveal>
            <div className="mt-12">
              <HowItWorks />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-copper">Available now</p>
              <h2 className="mt-4 font-[family-name:var(--font-serif)] text-4xl leading-none text-petrol sm:text-5xl">
                Ready when you are.
              </h2>
              <p className="mt-4 text-sm text-ink-muted">
                {source === "demo"
                  ? "A preview of the showroom. Live listings are added here as stock arrives."
                  : "Published and available items from the showroom."}
              </p>
            </div>
            <a href="/phones" className="text-sm font-semibold text-petrol transition-colors hover:text-copper">
              See all phones →
            </a>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p, i) => (
              <DemoProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>

        <section className="overflow-hidden border-y border-line bg-petrol">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
            <Reveal className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sea-mist">Look closer</p>
              <h2 className="mt-4 font-[family-name:var(--font-serif)] text-4xl leading-none text-white sm:text-5xl">
                Every angle, down to the details.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-sea-mist/90">
                Scroll through the shelf to see what is here. Each device is checked before it is shown.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <ProductAccordion items={products.slice(0, 4)} />
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-copper">Featured presentation</p>
              <h2 className="mt-4 font-[family-name:var(--font-serif)] text-4xl leading-none text-petrol sm:text-5xl">
                Phones and gadgets on the move.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-ink-muted">
              A rotating look at what we handle, from the latest iPhones to laptops, watches and cameras.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <FeaturedPresentation items={products} />
          </Reveal>
        </section>

        <section className="border-t border-line bg-paper-2">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
            <Faq />
          </div>
        </section>

        <section className="bg-petrol">
          <Reveal className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sea-mist">Still deciding?</p>
              <h2 className="mt-4 font-[family-name:var(--font-serif)] text-4xl leading-none text-white sm:text-5xl lg:text-6xl">
                Let&apos;s get it sorted.
              </h2>
              <p className="mt-5 text-lg leading-8 text-sea-mist/90">
                Buy, swap, source or repair. Tell us what you need and we will take it from there.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <MotionLink href="/contact" variant="primary" className="bg-copper hover:bg-copper/90">
                  Talk to us
                </MotionLink>
                <MotionLink href="/swap-your-phone" variant="secondary" className="hover:bg-white/10">
                  Swap my phone
                </MotionLink>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
