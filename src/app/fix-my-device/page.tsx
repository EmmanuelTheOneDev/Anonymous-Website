import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RequestForm } from "@/features/requests/request-form";

export default function RepairPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="text-sm font-medium text-copper">Fix my device</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-petrol">Tell us what’s wrong. We’ll help you get it fixed.</h1>
        <p className="mt-4 text-sm leading-7 text-ink-muted">We coordinate repairs through trusted technicians. Save the request and we will follow up.</p>
        <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-sm">
          <RequestForm
            type="repair"
            submitLabel="Save request"
            fields={[
              { name: "customerName", label: "Your name", required: true },
              { name: "customerPhone", label: "Your phone number", type: "tel", required: true },
              { name: "device", label: "Device (brand/model)", required: true, placeholder: "e.g. Samsung S21" },
              { name: "issue", label: "What’s the issue?", required: true, type: "textarea", placeholder: "Describe the fault, when it started, etc." },
              { name: "notes", label: "Anything else", type: "textarea" },
            ]}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
