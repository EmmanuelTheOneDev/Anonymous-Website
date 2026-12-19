"use client";

import { useState } from "react";

type Field = {
  name: string;
  label: string;
  type?: "text" | "tel" | "number" | "textarea" | "checkbox";
  placeholder?: string;
  required?: boolean;
};

export function RequestForm({
  type,
  fields,
  submitLabel,
}: {
  type: "swap" | "source" | "repair";
  fields: Field[];
  submitLabel: string;
}) {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("saving");
    setError(null);
    const form = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = {};
    for (const field of fields) {
      if (field.type === "checkbox") payload[field.name] = form.get(field.name) === "on";
      else payload[field.name] = String(form.get(field.name) || "");
    }
    // coerce budget
    if (typeof payload.budgetNaira === "string" && payload.budgetNaira !== "") {
      payload.budgetNaira = Number(payload.budgetNaira);
    }

    const res = await fetch("/api/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, payload }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatus("error");
      setError(data?.error || "Could not save request.");
      return;
    }
    setWhatsappUrl(data.whatsappUrl);
    setStatus("saved");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {fields.map((field) => (
        <label key={field.name} className="block">
          <span className="mb-2 block text-base font-medium text-ink">{field.label}{field.required ? " *" : ""}</span>
          {field.type === "textarea" ? (
            <textarea
              name={field.name}
              required={field.required}
              placeholder={field.placeholder}
              className="field-control w-full rounded-xl border border-line bg-white px-4 py-3 text-base leading-6 outline-none ring-copper/30 focus:ring-4"
              rows={4}
            />
          ) : field.type === "checkbox" ? (
            <span className="flex min-h-[56px] items-start gap-3 rounded-xl border border-line bg-paper-2 px-4 py-3 text-base leading-6 text-ink">
              <input type="checkbox" name={field.name} required={field.required} className="field-checkbox mt-0.5 accent-[var(--copper-strong)]" />
              <span>{field.placeholder}</span>
            </span>
          ) : (
            <input
              name={field.name}
              type={field.type || "text"}
              required={field.required}
              placeholder={field.placeholder}
              className="field-control w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none ring-copper/30 focus:ring-4"
            />
          )}
        </label>
      ))}

      {error ? <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

      {status === "saved" && whatsappUrl ? (
        <div className="rounded-2xl border border-sea-mist bg-paper-2 p-4">
          <p className="text-sm font-medium text-petrol">Request saved. We have the details.</p>
          <p className="mt-1 text-sm text-ink-muted">
            Continue to chat with us now. You can attach photos there if needed.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-target mt-4 rounded-full bg-[#1f7a5a] px-5 text-base font-semibold text-white hover:opacity-95"
          >
            Continue to chat
          </a>
        </div>
      ) : (
        <button
          type="submit"
          disabled={status === "saving"}
          className="tap-target rounded-full bg-petrol px-5 text-base font-semibold text-white hover:bg-petrol/90 disabled:opacity-60"
        >
          {status === "saving" ? "Saving request..." : submitLabel}
        </button>
      )}
    </form>
  );
}
