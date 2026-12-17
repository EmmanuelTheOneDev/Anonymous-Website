"use client";

import { useAdmin } from "@/components/admin/admin-provider";
import {
  EmptyState,
  formatDate,
  PageHeading,
  Panel,
  StatusPill,
  WhatsAppDraftLink,
} from "@/components/admin/admin-parts";
import type { Tone } from "@/components/admin/admin-parts";

export function AdminInspections() {
  const { data } = useAdmin();
  const requests = new Map(data.requests.map((request) => [request.id, request]));
  const passed = data.inspections.filter((item) => item.outcome === "Passed").length;

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Inspections"
        title="Inspection records"
        description="Device checks linked to the customer's WhatsApp handoff where available."
      />

      <Panel
        title={`Records (${data.inspections.length})`}
        description={`${passed} passed · ${data.inspections.length - passed} need review`}
      >
        {data.inspections.length === 0 ? (
          <EmptyState title="No inspections recorded" text="Device checks will show here once they are added." />
        ) : (
          <div className="divide-y divide-line">
            {data.inspections.map((inspection) => {
              const request = inspection.requestRef ? requests.get(inspection.requestRef) : undefined;
              const tone: Tone = inspection.outcome === "Passed" ? "green" : "amber";

              return (
                <article key={inspection.id} className="flex flex-wrap items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-ink">{inspection.device}</h3>
                      <StatusPill tone={tone}>{inspection.outcome}</StatusPill>
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">
                      {inspection.customerName} · {formatDate(inspection.createdAt)}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink-muted">{inspection.condition}</p>
                    <p className="mt-1 text-xs leading-5 text-ink-muted">{inspection.notes}</p>
                    {request && (
                      <p className="mt-2 text-xs font-medium text-petrol">
                        Linked to {request.type} request · {requestStatusText(request.status)}
                      </p>
                    )}
                  </div>
                  {request ? (
                    <WhatsAppDraftLink href={request.whatsappUrl} />
                  ) : (
                    <span className="text-xs text-ink-muted">Walk-in check</span>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </Panel>
    </div>
  );
}

function requestStatusText(status: string) {
  if (status === "handoff_initiated") return "WhatsApp draft";
  return status.charAt(0).toUpperCase() + status.slice(1);
}
