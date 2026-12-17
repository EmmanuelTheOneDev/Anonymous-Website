import Link from "next/link";

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex flex-col leading-none" aria-label="Anonymous, home">
      <span
        className={`font-[family-name:var(--font-serif)] text-[24px] tracking-[0.04em] transition-colors ${
          light ? "text-white group-hover:text-sea-mist" : "text-petrol group-hover:text-copper"
        }`}
      >
        ANONYMOUS
      </span>
      <span
        className={`mt-1.5 border-t pt-1.5 text-[9px] font-medium uppercase tracking-[0.28em] ${
          light ? "border-white/25 text-sea-mist/80" : "border-line text-ink-muted"
        }`}
      >
        Phones and Gadgets
      </span>
    </Link>
  );
}
