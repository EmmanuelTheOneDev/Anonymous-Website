import { NextResponse } from "next/server";
import { buildWhatsAppLink, buildWhatsAppMessage } from "@/lib/whatsapp";
import { getPublicConfig } from "@/lib/config";
import { repairRequestSchema, sourceRequestSchema, swapRequestSchema } from "@/lib/validators/requests";
import { toServiceRequestRecord } from "@/lib/requests";
import { createServiceRoleClient } from "@/lib/supabase/admin";

type RequestType = "swap" | "source" | "repair";

const schemaByType = {
  swap: swapRequestSchema,
  source: sourceRequestSchema,
  repair: repairRequestSchema,
} as const;

function detailsFromPayload(payload: Record<string, unknown>) {
  const entries = Object.entries(payload).filter(([, v]) => v !== "" && v != null);
  return Object.fromEntries(entries.map(([k, v]) => [k, String(v)]));
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { type?: RequestType; payload?: unknown };
    const type = body?.type;
    if (!type || !(type in schemaByType)) {
      return NextResponse.json({ error: "Invalid request type" }, { status: 400 });
    }

    const parsed = schemaByType[type].safeParse(body?.payload);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the form fields.", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const payload = parsed.data as Record<string, unknown>;
    const details = detailsFromPayload(payload);
    const message = buildWhatsAppMessage({ kind: type, details });
    const cfg = getPublicConfig(process.env);
    const whatsappUrl = buildWhatsAppLink({ phone: cfg.whatsappNumber, message });

    const record = toServiceRequestRecord({
      type,
      customerName: (payload.customerName as string) || null,
      customerPhone: (payload.customerPhone as string) || null,
      payload,
      whatsappMessage: message,
      whatsappUrl,
      status: "prepared",
    });

    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("service_requests")
      .insert(record)
      .select("id")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Could not save your request. Please try again or contact us directly on WhatsApp." },
        { status: 500 },
      );
    }

    return NextResponse.json({ id: data.id, whatsappUrl, message });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Unexpected error";
    const configError = msg.includes("SUPABASE") || msg.includes("Missing");
    return NextResponse.json(
      { error: configError ? "Service is being set up. Please use the WhatsApp button on the contact page for now." : "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
