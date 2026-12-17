"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useAdmin } from "@/components/admin/admin-provider";
import {
  EmptyState,
  formatDate,
  formatNaira,
  PageHeading,
  Panel,
  requestStatusLabel,
  StatCard,
  StatusPill,
  WhatsAppDraftLink,
} from "@/components/admin/admin-parts";
import type { Tone } from "@/components/admin/admin-parts";
import { getOverviewStats } from "@/lib/admin/insights";
import type { ServiceRequestStatus } from "@/lib/admin/types";

const toneFor: Record<ServiceRequestStatus, Tone> = {
  prepared: "amber",
  handoff_initiated: "amber",
  contacted: "green",
  closed: "grey",
};

export function AdminOverview() {
  const { data } = useAdmin();
  const stats = useMemo(() => getOverviewStats(data), [data]);
  const maxDay = Math.max(1, ...stats.timeline.map((day) => day.count));
  const maxType = Math.max(1, ...stats.types.map((type) => type.count));
  const phonePercent = stats.productCount
    ? Math.round((stats.mix.find((item) => item.key === "Phone")?.count ?? 0) / stats.productCount * 100)
    : 0;
  const recent = data.requests.slice(0, 5);

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Overview"
        title="Good to see you, Anonymous."
        description="A simple view of stock, inspections and WhatsApp handoff records."
        action={
          <Link
            href="/admin/products"
            className="inline-flex rounded-full bg-petrol px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-copper"
          >
            Add a product
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Published" value={stats.published} hint="Visible in the showroom" icon="▦" />
        <StatCard label="Available" value={stats.available} hint="Ready for a buyer" icon="✓" />
        <StatCard label="Open records" value={stats.openRequests} hint="Awaiting follow-up" icon="⇄" />
        <StatCard label="Recorded sales" value={formatNaira(stats.recordedSales)} hint="Completed transactions" icon="₦" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <Panel title="Requests this week" description="New handoff records by day">
          <div className="flex h-44 items-end gap-2 sm:gap-3">
            {stats.timeline.map((day) => (
              <div key={day.date} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-xs font-semibold text-petrol">{day.count}</span>
                <div
                  className="w-full rounded-t-lg bg-petrol/85 transition-all hover:bg-copper"
                  style={{ height: `${Math.max(6, (day.count / maxDay) * 100)}%` }}
                  title={`${day.date}: ${day.count} request${day.count === 1 ? "" : "s"}`}
                />
                <span className="text-[11px] text-ink-muted">{day.label}</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Showroom mix" description="Products added to the catalogue">
          <div className="flex flex-wrap items-center gap-6">
            <div
              className="h-28 w-28 shrink-0 rounded-full"
              style={{
                background: `conic-gradient(#1d6b68 0 ${phonePercent}%, #c97a4f ${phonePercent}% 100%)`,
              }}
              role="img"
              aria-label={`${phonePercent}% phones, ${100 - phonePercent}% gadgets`}
            >
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                <span className="font-[family-name:var(--font-display)] text-xl font-semibold text-petrol">
                  {stats.productCount}
                </span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              {stats.mix.map((item, index) => (
                <div key={item.key} className="flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-full ${index === 0 ? "bg-petrol" : "bg-copper"}`} aria-hidden="true" />
                  <span className="text-ink-muted">{item.label}</span>
                  <span className="font-semibold text-petrol">{item.count}</span>
                </div>
              ))}
              <p className="pt-1 text-xs text-ink-muted">
                {stats.inspectionCount} inspection record{stats.inspectionCount === 1 ? "" : "s"} linked to the shop.
              </p>
            </div>
          </div>
        </Panel>
      </div>

      <Panel title="WhatsApp handoff flow" description="Requests stay as drafts until you press Send in WhatsApp">
        <div className="flex flex-wrap items-stretch gap-2">
          {stats.flow.map((step, index) => (
            <div key={step.key} className="flex flex-1 items-center gap-2">
              <div className="min-w-[130px] flex-1 rounded-xl border border-line bg-paper-2 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-copper">0{index + 1}</p>
                <p className="mt-1 text-sm font-semibold text-ink">{step.label}</p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-petrol">
                  {step.count}
                </p>
              </div>
              {index < stats.flow.length - 1 && (
                <span className="hidden text-lg text-ink-muted sm:inline" aria-hidden="true">→</span>
              )}
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel title="Request types" description="What customers asked for">
          <div className="space-y-4">
            {stats.types.map((type) => (
              <div key={type.key}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-ink-muted">{type.label}</span>
                  <span className="font-semibold text-petrol">{type.count}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-paper-2">
                  <div
                    className="h-full rounded-full bg-copper"
                    style={{ width: `${(type.count / maxType) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Recent records"
          description="Saved before a WhatsApp handoff"
          action={
            <Link href="/admin/requests" className="text-sm font-semibold text-copper hover:underline">
              View all
            </Link>
          }
        >
          {recent.length === 0 ? (
            <EmptyState title="No records yet" text="New requests will appear here after a form handoff." />
          ) : (
            <div className="divide-y divide-line">
              {recent.map((request) => (
                <div key={request.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{request.customerName || "Anonymous enquiry"}</p>
                    <p className="text-xs text-ink-muted">
                      {request.type} · {formatDate(request.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusPill tone={toneFor[request.status]}>{requestStatusLabel(request.status)}</StatusPill>
                    <WhatsAppDraftLink href={request.whatsappUrl} />
                  </div>
                </div>
              ))}
            </div>
          )}
          <p className="mt-4 text-xs text-ink-muted">
            Draft links open WhatsApp with the saved message. Nothing is sent automatically.
          </p>
        </Panel>
      </div>
    </div>
  );
}
