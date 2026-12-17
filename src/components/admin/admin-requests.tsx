"use client";

import { useAdmin } from "@/components/admin/admin-provider";
import {
  EmptyState,
  formatDate,
  PageHeading,
  Panel,
  requestStatusLabel,
  StatusPill,
  WhatsAppDraftLink,
} from "@/components/admin/admin-parts";
import type { Tone } from "@/components/admin/admin-parts";
import type { ServiceRequestStatus } from "@/lib/admin/types";

const toneFor: Record<ServiceRequestStatus, Tone> = {
  prepared: "amber",
  handoff_initiated: "amber",
  contacted: "green",
  closed: "grey",
};

export function AdminRequests() {
  const { data } = useAdmin();

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Requests"
        title="WhatsApp handoff records"
        description="Saved swap, source and repair enquiries. Open a draft to review and send it yourself."
      />

      <Panel title={`Records (${data.requests.length})`} description="Newest first · read only">
        {data.requests.length === 0 ? (
          <EmptyState title="No requests recorded" text="Requests appear here after a service form prepares a handoff." />
        ) : (
          <div className="divide-y divide-line">
            {data.requests.map((request) => (
              <article key={request.id} className="flex flex-wrap items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-ink">{request.customerName || "Anonymous enquiry"}</h3>
                    <StatusPill tone={toneFor[request.status]}>{requestStatusLabel(request.status)}</StatusPill>
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">
                    {request.type} · {formatDate(request.createdAt)}
                    {request.customerPhone ? ` · ${request.customerPhone}` : ""}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">{request.details}</p>
                </div>
                <WhatsAppDraftLink href={request.whatsappUrl} />
              </article>
            ))}
          </div>
        )}
        <p className="mt-4 text-xs text-ink-muted">
          Links open WhatsApp with a prepared message. Nothing is sent or delivered automatically.
        </p>
      </Panel>
    </div>
  );
}
