import type {
  AdminData,
  ProductCategory,
  ServiceRequestStatus,
  ServiceRequestType,
} from "./types";

export type InsightBucket<T extends string> = {
  key: T;
  label: string;
  count: number;
};

export type TimelineDay = {
  date: string;
  label: string;
  count: number;
};

export type OverviewStats = {
  published: number;
  available: number;
  openRequests: number;
  recordedSales: number;
  productCount: number;
  inspectionCount: number;
  flow: InsightBucket<ServiceRequestStatus>[];
  types: InsightBucket<ServiceRequestType>[];
  mix: InsightBucket<ProductCategory>[];
  timeline: TimelineDay[];
};

const flowKeys: ServiceRequestStatus[] = ["prepared", "handoff_initiated", "contacted", "closed"];
const flowLabels: Record<ServiceRequestStatus, string> = {
  prepared: "Prepared",
  handoff_initiated: "WhatsApp draft",
  contacted: "Contacted",
  closed: "Closed",
};

const typeKeys: ServiceRequestType[] = ["swap", "source", "repair"];
const typeLabels: Record<ServiceRequestType, string> = {
  swap: "Swap",
  source: "Source",
  repair: "Repair",
};

const categoryKeys: ProductCategory[] = ["Phone", "Gadget"];

function utcDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function timeline(now: Date, requests: AdminData["requests"]): TimelineDay[] {
  const counts = new Map<string, number>();
  for (const request of requests) {
    const day = request.createdAt?.slice(0, 10);
    if (day) counts.set(day, (counts.get(day) ?? 0) + 1);
  }

  const end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const formatter = new Intl.DateTimeFormat("en-NG", { weekday: "short", timeZone: "UTC" });

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(end - (6 - index) * 86_400_000);
    const key = utcDay(date);
    return { date: key, label: formatter.format(date), count: counts.get(key) ?? 0 };
  });
}

export function getOverviewStats(data: AdminData, now: Date = new Date()): OverviewStats {
  const countBy = <T extends string>(values: T[], keys: T[]) =>
    keys.map((key) => ({
      key,
      label: key in flowLabels ? flowLabels[key as ServiceRequestStatus] : typeLabels[key as ServiceRequestType] || key,
      count: values.filter((value) => value === key).length,
    }));

  const flow = countBy(data.requests.map((request) => request.status), flowKeys);
  const types = countBy(data.requests.map((request) => request.type), typeKeys);
  const mix = categoryKeys.map((key) => ({
    key,
    label: key,
    count: data.products.filter((product) => product.category === key).length,
  }));

  return {
    published: data.products.filter((product) => product.publication === "published").length,
    available: data.products.filter((product) => product.availability === "available").length,
    openRequests: data.requests.filter((request) => request.status !== "closed").length,
    recordedSales: data.transactions
      .filter((transaction) => transaction.status === "completed")
      .reduce((sum, transaction) => sum + (transaction.amount ?? 0), 0),
    productCount: data.products.length,
    inspectionCount: data.inspections.length,
    flow,
    types,
    mix,
    timeline: timeline(now, data.requests),
  };
}
