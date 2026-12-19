import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { getCurrentYear } from "@/lib/current-year";
import { SHOP_ADDRESS_LINES } from "@/lib/site";

const links = [
  { href: "/phones", label: "Phones" },
  { href: "/gadgets", label: "Gadgets" },
  { href: "/swap-your-phone", label: "Swap" },
  { href: "/source-a-gadget", label: "Source" },
  { href: "/fix-my-device", label: "Repairs" },
];

export async function SiteFooter({ light = false }: { light?: boolean }) {
  const year = await getCurrentYear();
  return (
    <footer className={`border-t border-line bg-paper-2 ${light ? "bg-petrol text-white" : ""}`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <BrandLogo light={light} />
          <p className={`mt-5 max-w-xs text-sm leading-6 ${light ? "text-sea-mist/85" : "text-ink-muted"}`}>
            Good tech, Affordable price. Phones, gadgets, swaps, sourcing and repairs.
          </p>
        </div>
        <div>
          <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${light ? "text-sea-mist" : "text-ink"}`}>Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`tap-target ${light ? "text-sea-mist hover:text-white" : "text-ink-muted hover:text-copper"}`}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className={`tap-target ${light ? "text-sea-mist hover:text-white" : "text-ink-muted hover:text-copper"}`}>
                Contact
              </Link>
            </li>
            <li>
              <Link href="/admin" className={`tap-target ${light ? "text-sea-mist hover:text-white" : "text-ink-muted hover:text-copper"}`}>
                Admin
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${light ? "text-sea-mist" : "text-ink"}`}>Find us</p>
          <p className={`mt-4 text-sm leading-6 ${light ? "text-sea-mist/85" : "text-ink-muted"}`}>
            {SHOP_ADDRESS_LINES.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </p>
          <p className={`mt-3 text-sm ${light ? "text-sea-mist/85" : "text-ink-muted"}`}>
            Fast responses, whatever you need.
          </p>
          <Link
            href="/contact"
            className={`tap-target mt-5 rounded-full px-5 text-sm font-semibold transition-colors ${
              light ? "bg-copper text-white hover:bg-copper/90" : "bg-petrol text-white hover:bg-copper"
            }`}
          >
            Talk to us
          </Link>
        </div>
      </div>
      <div className={`border-t px-4 py-5 text-sm sm:px-6 ${light ? "border-white/15 text-sea-mist" : "border-line text-ink-muted"}`}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <span>© {year} Anonymous. All rights reserved.</span>
          <span>Phones and Gadgets, Lagos, Nigeria</span>
        </div>
      </div>
    </footer>
  );
}
