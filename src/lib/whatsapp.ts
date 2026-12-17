export type WhatsAppMessageInput =
  | { kind: "product_enquiry"; productName: string; productUrl: string }
  | { kind: "swap"; details: Record<string, string> }
  | { kind: "source"; details: Record<string, string> }
  | { kind: "repair"; details: Record<string, string> };

export function normalizeNgWhatsAppNumber(input: string): string {
  const digits = input.replace(/[^\d]/g, "");
  if (!digits) throw new Error("WhatsApp number is not configured");
  // Accept +234XXXXXXXXXX or 0XXXXXXXXXX or already-normalized 234...
  if (digits.startsWith("234")) return digits;
  if (digits.startsWith("0") && digits.length === 11) return `234${digits.slice(1)}`;
  // Fallback: if country code present but not 234, keep digits (still valid for wa.me)
  if (digits.length >= 10) return digits;
  throw new Error("WhatsApp number is invalid");
}

export function buildWhatsAppLink(input: { phone: string; message: string }): string {
  const phone = normalizeNgWhatsAppNumber(input.phone);
  const text = encodeURIComponent(input.message.trim());
  if (!text) throw new Error("WhatsApp message cannot be empty");
  return `https://wa.me/${phone}?text=${text}`;
}

function lines(entries: Array<[string, string | undefined]>): string {
  return entries
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `${k}: ${v!.trim()}`)
    .join("\n");
}

export function buildWhatsAppMessage(input: WhatsAppMessageInput): string {
  switch (input.kind) {
    case "product_enquiry":
      return [
        "Hello Anonymous phones/gadgets,",
        `I'm interested in this: ${input.productName}.`,
        "Is it still available?",
        `Link: ${input.productUrl}`,
      ].join("\n");
    case "swap":
      return [
        "Hello Anonymous phones/gadgets, I'd like to swap my phone.",
        "",
        lines(Object.entries(input.details)),
        "",
        "I confirm I have disclosed known faults/issues. Please let me know the next steps for inspection and valuation.",
      ].join("\n");
    case "source":
      return [
        "Hello Anonymous phones/gadgets, please help me source this gadget.",
        "",
        lines(Object.entries(input.details)),
      ].join("\n");
    case "repair":
      return [
        "Hello Anonymous phones/gadgets, I need help with a device repair.",
        "",
        lines(Object.entries(input.details)),
        "",
        "Please advise on diagnosis/quotation and next steps.",
      ].join("\n");
  }
}
