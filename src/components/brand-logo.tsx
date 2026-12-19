import Link from "next/link";

export function BrandLogo({
  light = false,
  compact = false,
}: {
  light?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className="group inline-flex tap-target flex-col justify-center leading-none"
      aria-label="Anonymous, home"
    >
      <span
        className={`font-[family-name:var(--font-serif)] tracking-[0.04em] transition-colors ${
          compact ? "text-[22px]" : "text-[24px]"
        } ${light ? "text-white group-hover:text-sea-mist" : "text-petrol group-hover:text-copper"}`}
      >
        ANONYMOUS
      </span>
      <span
        className={`mt-1.5 border-t pt-1.5 text-xs font-medium uppercase tracking-[0.2em] ${
          light ? "border-white/25 text-sea-mist" : "border-line text-ink-muted"
        }`}
      >
        Phones and Gadgets
      </span>
    </Link>
  );
}
