import { uniqueImageUrls } from "@/lib/images";
import type {
  AdminData,
  AdminInspection,
  AdminProduct,
  AdminRequest,
  AdminTransaction,
  AvailabilityStatus,
  PricingMode,
  PublicationStatus,
  ServiceRequestStatus,
  ServiceRequestType,
} from "./types";

export type Row = Record<string, unknown>;

const str = (value: unknown): string =>
  typeof value === "string" ? value : value == null ? "" : String(value);

const num = (value: unknown): number | null => {
  if (typeof value === "number") return value;
  if (value == null || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

function oneOf<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

const pricingModes = ["fixed", "negotiable", "price_on_request"] as const;
const publicationStatuses = ["draft", "published"] as const;
const availabilityStatuses = ["available", "reserved", "sold", "unavailable"] as const;
const requestTypes = ["swap", "source", "repair"] as const;
const requestStatuses = ["prepared", "handoff_initiated", "contacted", "closed"] as const;
const transactionStatuses = ["pending", "completed", "cancelled"] as const;

function readableDetails(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== "object") return fallback;
  const values = Object.values(payload as Record<string, unknown>)
    .filter((value) => typeof value === "string" && value.trim() !== "")
    .map((value) => String(value).trim());
  return values.length ? values.join(" | ") : fallback;
}

export function productFromRow(row: Row): AdminProduct {
  const rows = Array.isArray(row.product_images) ? (row.product_images as Row[]).slice() : [];
  rows.sort((a, b) => (num(a.sort_order) ?? 0) - (num(b.sort_order) ?? 0));
  const images = uniqueImageUrls(rows.map((image) => str(image.public_url)));
  const coverRow = rows.find((image) => image.is_cover === true);
  const cover = str(coverRow?.public_url) || images[0] || "";
  const gallery = images.filter((url) => url !== cover);

  return {
    id: str(row.id),
    slug: str(row.slug),
    name: str(row.name),
    category: str(row.category_name).toLowerCase() === "gadget" ? "Gadget" : "Phone",
    condition: str(row.condition_label) || "Used",
    description: str(row.description),
    pricingMode: oneOf<PricingMode>(row.pricing_mode, pricingModes, "price_on_request"),
    price: num(row.price_amount),
    image: cover,
    gallery,
    publication: oneOf<PublicationStatus>(row.publication_status, publicationStatuses, "draft"),
    availability: oneOf<AvailabilityStatus>(row.availability_status, availabilityStatuses, "unavailable"),
    createdAt: str(row.created_at),
  };
}

export function productToRow(product: AdminProduct) {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    specifications: {},
    condition_label: product.condition,
    pricing_mode: product.pricingMode,
    price_amount: product.price,
    currency_code: "NGN",
    publication_status: product.publication,
    availability_status: product.availability,
    updated_at: new Date().toISOString(),
  };
}

function requestFromRow(row: Row): AdminRequest {
  return {
    id: str(row.id),
    type: oneOf<ServiceRequestType>(row.type, requestTypes, "source"),
    customerName: str(row.customer_name),
    customerPhone: str(row.customer_phone),
    details: readableDetails(row.payload, str(row.whatsapp_message)),
    status: oneOf<ServiceRequestStatus>(row.status, requestStatuses, "prepared"),
    whatsappUrl: str(row.whatsapp_url) || undefined,
    createdAt: str(row.created_at),
  };
}

function inspectionFromRow(row: Row): AdminInspection {
  const faults = str(row.faults_found);
  return {
    id: str(row.id),
    device: str(row.device_label),
    customerName: str(row.customer_name),
    condition: str(row.condition_notes),
    outcome: faults ? "Needs review" : "Passed",
    notes: str(row.inspection_notes),
    requestRef: str(row.service_request_id) || undefined,
    createdAt: str(row.created_at),
  };
}

function transactionFromRow(row: Row): AdminTransaction {
  const product = row.products as Row | Row[] | null;
  const productName = Array.isArray(product) ? str(product[0]?.name) : str(product?.name);
  return {
    id: str(row.id),
    productName: productName || "Recorded item",
    customerName: str(row.notes),
    amount: num(row.amount_naira) ?? 0,
    method: "Recorded at shop",
    status: oneOf(row.status, transactionStatuses, "pending"),
    createdAt: str(row.created_at),
  };
}

export function dataFromRows(
  products: Row[],
  requests: Row[],
  inspections: Row[],
  transactions: Row[],
): AdminData {
  return {
    products: products.map(productFromRow),
    requests: requests.map(requestFromRow),
    inspections: inspections.map(inspectionFromRow),
    transactions: transactions.map(transactionFromRow),
  };
}
