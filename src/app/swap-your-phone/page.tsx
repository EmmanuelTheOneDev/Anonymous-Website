import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RequestForm } from "@/features/requests/request-form";

export default function SwapPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="text-sm font-medium text-copper">Swap your phone</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-petrol">Tell us what you have. We’ll talk value after inspection.</h1>
        <p className="mt-4 text-sm leading-7 text-ink-muted">Fill this in and we will take it from there. Final value is confirmed after inspection.</p>
        <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-sm">
          <RequestForm
            type="swap"
            submitLabel="Save request"
            fields={[
              { name: "customerName", label: "Your name", required: true },
              { name: "customerPhone", label: "Your phone number", type: "tel", required: true },
              { name: "currentDevice", label: "Current phone (brand/model/storage)", required: true, placeholder: "e.g. iPhone 11 64GB" },
              { name: "desiredDevice", label: "Phone you want (optional)", placeholder: "e.g. iPhone 13 Pro" },
              { name: "condition", label: "Condition / battery / screen", required: true, placeholder: "e.g. Battery 80%, small crack on corner" },
              { name: "knownFaults", label: "Known faults or repairs", required: true, placeholder: "Face ID not working, charging port changed..." , type: "textarea" },
              { name: "notes", label: "Anything else", type: "textarea" },
              { name: "disclosedAllFaults", label: "Fault disclosure", type: "checkbox", required: true, placeholder: "I confirm I have disclosed all known faults/issues. I understand the final swap value is confirmed after physical inspection." },
            ]}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
