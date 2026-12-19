"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";

const nav = [
  { href: "/phones", label: "Phones" },
  { href: "/gadgets", label: "Gadgets" },
  { href: "/swap-your-phone", label: "Swap" },
  { href: "/source-a-gadget", label: "Source" },
  { href: "/fix-my-device", label: "Repairs" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const check = () => {
      const underlying = document
        .elementsFromPoint(window.innerWidth / 2, 40)
        .find((element) => !element.closest("header"));
      setOverDark(Boolean(underlying?.closest("[data-header-theme=dark]")));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const surface = overDark || menuOpen
    ? "border-white/15 bg-[#0d2829]/95 text-white"
    : "border-line/80 bg-paper/95 text-ink";

  return (
    <header className={`sticky top-0 z-50 border-b shadow-sm transition-colors ${surface}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <BrandLogo light={overDark || menuOpen} compact />
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`tap-target px-1 text-sm font-medium transition-colors ${
                overDark ? "text-sea-mist hover:text-white" : "text-ink-muted hover:text-petrol"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={`tap-target rounded-full px-5 text-sm font-medium text-white transition-colors ${
              overDark || menuOpen ? "bg-copper-strong hover:bg-copper" : "bg-petrol hover:bg-copper"
            }`}
          >
            Talk to us
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className={`tap-target w-11 justify-center rounded-full border md:hidden ${
              overDark || menuOpen ? "border-white/30 text-white" : "border-line text-ink"
            }`}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="text-lg leading-none">
              {menuOpen ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Primary mobile"
          className="border-t border-white/10 bg-[#0d2829]/95 px-4 pb-3 pt-2 md:hidden"
        >
          <div className="mx-auto grid max-w-7xl">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="tap-target border-b border-white/10 py-3 text-base font-medium text-white last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
