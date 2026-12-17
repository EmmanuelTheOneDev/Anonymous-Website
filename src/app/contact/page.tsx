import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicConfig } from "@/lib/config";
import { SHOP_ADDRESS_LINES } from "@/lib/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const quickLinks = [
  {
    href: "/swap-your-phone",
    title: "Swap a phone",
    text: "Tell us what you have and what you want.",
    icon: "⇄",
  },
  {
    href: "/source-a-gadget",
    title: "Source a gadget",
    text: "Name the device and we will find it.",
    icon: "⌕",
  },
  {
    href: "/fix-my-device",
    title: "Fix a device",
    text: "Describe the fault and we will sort it.",
    icon: "✦",
  },
];

export default function ContactPage() {
  const cfg = getPublicConfig(process.env);
  const wa = buildWhatsAppLink({
    phone: cfg.whatsappNumber,
    message: "Hello Anonymous phones/gadgets, I’d like to make an enquiry.",
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,_#16494a_0%,_#1f5a5a_55%,_#c9dad4_100%)]">
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-20 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#16494a]/85 to-[#1f5a5a]/70" />
          </div>
          <Reveal className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sea-mist">Contact</p>
            <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-serif)] text-4xl leading-none text-white sm:text-5xl lg:text-6xl">
              Let&apos;s talk.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-sea-mist/95">
              Buying, swapping, sourcing or repairs. Tell us what you need and we will get back to you fast.
            </p>
          </Reveal>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-3xl bg-petrol p-7 text-white shadow-[0_24px_60px_rgba(22,73,74,0.2)] sm:p-10">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-copper/30 blur-3xl" aria-hidden="true" />
                <div className="relative">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sea-mist">Fastest way to reach us</p>
                  <h2 className="mt-4 font-[family-name:var(--font-serif)] text-3xl leading-none sm:text-4xl">
                    Start a conversation
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-7 text-sea-mist/90">
                    Send a message with what you are looking for. We reply quickly and take it from there.
                  </p>
                  <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-sea-mist">Chat number</p>
                    <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-white sm:text-3xl">
                      {cfg.whatsappNumber}
                    </p>
                  </div>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-copper/90"
                  >
                    Open chat <span aria-hidden="true">→</span>
                  </a>
                  <p className="mt-3 text-xs text-sea-mist/75">
                    Opens with a draft for you to review and send.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-line bg-white p-7 shadow-[0_18px_50px_rgba(22,73,74,0.08)] sm:p-10">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper">Find us</p>
                  <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold text-petrol">
                    Come see the stock
                  </h2>
                  <div className="mt-6 flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper-2 text-lg text-petrol" aria-hidden="true">
                      ◎
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink">Shop address</p>
                      <p className="mt-1 text-sm leading-6 text-ink-muted">
                        {SHOP_ADDRESS_LINES.map((line) => (
                          <span key={line} className="block">{line}</span>
                        ))}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper-2 text-lg text-petrol" aria-hidden="true">
                      ◷
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink">Response time</p>
                      <p className="mt-1 text-sm leading-6 text-ink-muted">
                        We reply fast during business hours.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 rounded-2xl bg-paper-2 p-5">
                  <p className="text-sm font-medium text-petrol">Need something specific?</p>
                  <p className="mt-1 text-sm leading-6 text-ink-muted">
                    Use a request form below so we get all the details from the start.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line bg-paper-2">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-copper">Or start here</p>
              <h2 className="mt-4 font-[family-name:var(--font-serif)] text-3xl leading-none text-petrol sm:text-4xl">
                Pick what you need
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {quickLinks.map((item, i) => (
                <Reveal key={item.href} delay={i * 0.07}>
                  <Link
                    href={item.href}
                    className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-copper hover:shadow-[0_18px_44px_rgba(22,73,74,0.12)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper-2 text-xl text-petrol transition-colors group-hover:bg-petrol group-hover:text-white">
                      {item.icon}
                    </span>
                    <span>
                      <span className="block font-[family-name:var(--font-display)] text-lg font-semibold text-petrol">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-ink-muted">{item.text}</span>
                      <span className="mt-3 block text-sm font-semibold text-copper">Start now →</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
