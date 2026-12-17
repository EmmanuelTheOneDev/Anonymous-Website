import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

const nav = [
  { href: "/phones", label: "Phones" },
  { href: "/gadgets", label: "Gadgets" },
  { href: "/swap-your-phone", label: "Swap" },
  { href: "/source-a-gadget", label: "Source" },
  { href: "/fix-my-device", label: "Repairs" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <BrandLogo />
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-ink-muted transition-colors hover:text-petrol">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-full bg-petrol px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-copper"
        >
          Talk to us
        </Link>
      </div>
      <nav aria-label="Primary mobile" className="flex gap-6 overflow-x-auto border-t border-line/70 px-4 py-3 md:hidden">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap text-sm font-medium text-ink-muted">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
