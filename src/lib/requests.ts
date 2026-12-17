export type ServiceRequestType = "swap" | "source" | "repair";
export type ServiceRequestStatus = "prepared" | "handoff_initiated" | "contacted" | "closed";

export type ServiceRequestRecord = {
  type: ServiceRequestType;
  status: ServiceRequestStatus;
  customer_name: string | null;
  customer_phone: string | null;
  payload: Record<string, unknown>;
  whatsapp_message: string | null;
  whatsapp_url: string | null;
};

export function toServiceRequestRecord(input: {
  type: ServiceRequestType;
  customerName?: string | null;
  customerPhone?: string | null;
  payload: Record<string, unknown>;
  whatsappMessage?: string | null;
  whatsappUrl?: string | null;
  status?: ServiceRequestStatus;
}): ServiceRequestRecord {
  return {
    type: input.type,
    status: input.status ?? "prepared",
    customer_name: input.customerName?.trim() || null,
    customer_phone: input.customerPhone?.trim() || null,
    payload: input.payload,
    whatsapp_message: input.whatsappMessage ?? null,
    whatsapp_url: input.whatsappUrl ?? null,
  };
}
