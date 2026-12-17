import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RequestForm } from "@/features/requests/request-form";

export default function SourcePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="text-sm font-medium text-copper">Source a gadget</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-petrol">Name it. We&apos;ll find it.</h1>
        <p className="mt-4 text-sm leading-7 text-ink-muted">Share the specs and budget. We will save your request and get to work on it.</p>
        <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-sm">
          <RequestForm
            type="source"
            submitLabel="Save request"
            fields={[
              { name: "customerName", label: "Your name", required: true },
              { name: "customerPhone", label: "Your phone number", type: "tel", required: true },
              { name: "itemNeeded", label: "What do you need?", required: true, placeholder: "e.g. PS5 Slim, MacBook Air M2" },
              { name: "specs", label: "Specs / condition preference", type: "textarea", placeholder: "Storage, color, new/UK used, etc." },
              { name: "budgetNaira", label: "Budget (NGN)", type: "number", placeholder: "e.g. 800000" },
              { name: "notes", label: "Anything else", type: "textarea" },
            ]}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
