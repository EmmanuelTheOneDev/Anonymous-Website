import type { ReactNode } from "react";
import type { ServiceRequestStatus } from "@/lib/admin/types";

export function formatNaira(amount: number | null) {
  if (amount == null) return "Price on request";
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function formatDate(iso: string) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" });
}

export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">{eyebrow}</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-petrol sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}

const tones = {
  green: "bg-[#1f7a5a]/10 text-[#1f7a5a]",
  amber: "bg-copper/15 text-[#9a5236]",
  grey: "bg-paper-2 text-ink-muted",
  red: "bg-[#b84a3c]/10 text-[#b84a3c]",
} as const;

export type Tone = keyof typeof tones;

export function StatusPill({ children, tone = "grey" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string | number;
  hint: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_10px_30px_rgba(22,73,74,0.05)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-ink-muted">{label}</p>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-paper-2 text-base text-petrol" aria-hidden="true">
          {icon}
        </span>
      </div>
      <p className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-petrol">{value}</p>
      <p className="mt-1 text-xs text-ink-muted">{hint}</p>
    </div>
  );
}

export function Panel({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_10px_30px_rgba(22,73,74,0.05)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-petrol">{title}</h2>
          {description && <p className="mt-1 text-xs text-ink-muted">{description}</p>}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-paper-2 px-6 py-10 text-center">
      <p className="font-medium text-petrol">{title}</p>
      <p className="mt-1 text-sm text-ink-muted">{text}</p>
    </div>
  );
}

const requestLabels: Record<ServiceRequestStatus, string> = {
  prepared: "Prepared",
  handoff_initiated: "WhatsApp draft",
  contacted: "Contacted",
  closed: "Closed",
};

export function requestStatusLabel(status: ServiceRequestStatus) {
  return requestLabels[status] ?? status;
}

export function WhatsAppDraftLink({ href }: { href?: string }) {
  if (!href) return <span className="text-xs text-ink-muted">No draft link</span>;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 rounded-full border border-petrol/20 px-3 py-1.5 text-xs font-semibold text-petrol transition-colors hover:border-copper hover:text-copper"
    >
      Open WhatsApp draft <span aria-hidden="true">↗</span>
    </a>
  );
}
