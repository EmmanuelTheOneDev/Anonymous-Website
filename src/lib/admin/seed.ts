import { getPublicConfig } from "@/lib/config";
import { demoProducts } from "@/lib/demo-products";
import { buildWhatsAppLink, buildWhatsAppMessage } from "@/lib/whatsapp";
import type { AdminData, AdminProduct, PricingMode, ServiceRequestType } from "./types";

const pricing: Record<string, { mode: PricingMode; price: number | null }> = {
  "iphone-14-pro": { mode: "negotiable", price: 850000 },
  "samsung-galaxy-s23": { mode: "fixed", price: 520000 },
  "macbook-pro-14": { mode: "price_on_request", price: null },
  "smart-watch": { mode: "fixed", price: 180000 },
  "wireless-headphones": { mode: "fixed", price: 95000 },
  "mirrorless-camera": { mode: "negotiable", price: 640000 },
};

const seedProducts: AdminProduct[] = demoProducts.map((p, i) => ({
  id: `product-${i + 1}`,
  slug: p.id,
  name: p.name,
  category: p.category,
  condition: p.condition,
  description: `${p.name} in ${p.condition.toLowerCase()} condition. Inspected and ready for viewing.`,
  pricingMode: pricing[p.id]?.mode ?? "price_on_request",
  price: pricing[p.id]?.price ?? null,
  image: p.image,
  gallery: p.gallery,
  publication: i < 5 ? "published" : "draft",
  availability: i === 4 ? "reserved" : i === 5 ? "unavailable" : "available",
  createdAt: new Date(Date.UTC(2026, 11, 16 - i)).toISOString(),
}));

const config = getPublicConfig(process.env);

function draftLink(type: ServiceRequestType, details: Record<string, string>): string {
  return buildWhatsAppLink({
    phone: config.whatsappNumber,
    message: buildWhatsAppMessage({ kind: type, details }),
  });
}

export const seedAdminData: AdminData = {
  products: seedProducts,
  requests: [
    {
      id: "req-1",
      type: "swap",
      customerName: "Chidi Okafor",
      customerPhone: "0803 112 4455",
      details: "iPhone 11, battery 85 percent, no cracks. Interested in a 13 Pro.",
      status: "contacted",
      whatsappUrl: draftLink("swap", {
        "Current device": "iPhone 11",
        Condition: "Battery 85 percent, no cracks",
        "Interested in": "iPhone 13 Pro",
      }),
      createdAt: "2026-12-16T08:12:00.000Z",
    },
    {
      id: "req-2",
      type: "repair",
      customerName: "Amina Bello",
      customerPhone: "0812 778 9012",
      details: "Samsung S21 screen cracked. Needs a screen replacement.",
      status: "handoff_initiated",
      whatsappUrl: draftLink("repair", {
        Device: "Samsung Galaxy S21",
        Fault: "Cracked screen",
        "Needed work": "Screen replacement",
      }),
      createdAt: "2026-12-15T16:40:00.000Z",
    },
    {
      id: "req-3",
      type: "source",
      customerName: "Tunde Adeyemi",
      customerPhone: "0705 443 1288",
      details: "MacBook Air M2, 16GB RAM, 512GB storage. Budget around 1.2m.",
      status: "prepared",
      whatsappUrl: draftLink("source", {
        Device: "MacBook Air M2",
        Specs: "16GB RAM, 512GB storage",
        Budget: "Around ₦1,200,000",
      }),
      createdAt: "2026-12-15T11:05:00.000Z",
    },
    {
      id: "req-4",
      type: "source",
      customerName: "Ngozi Eze",
      customerPhone: "0909 224 7781",
      details: "Looking for a mirrorless camera with a kit lens.",
      status: "closed",
      whatsappUrl: draftLink("source", {
        Device: "Mirrorless camera",
        "Lens preference": "Kit lens",
      }),
      createdAt: "2026-12-13T09:30:00.000Z",
    },
    {
      id: "req-5",
      type: "swap",
      customerName: "Musa Ibrahim",
      customerPhone: "0806 551 0093",
      details: "Wants to swap a Pixel 7 for an iPhone 14.",
      status: "prepared",
      whatsappUrl: draftLink("swap", {
        "Current device": "Pixel 7",
        "Interested in": "iPhone 14",
      }),
      createdAt: "2026-12-12T14:18:00.000Z",
    },
  ],
  inspections: [
    {
      id: "insp-1",
      device: "iPhone 14 Pro",
      customerName: "Walk in",
      condition: "UK used, no cracks, battery 92 percent",
      outcome: "Passed",
      notes: "Verified serial and tested camera, face ID and speakers.",
      createdAt: "2026-12-15T13:00:00.000Z",
    },
    {
      id: "insp-2",
      device: "iPhone 11",
      customerName: "Chidi Okafor",
      condition: "Battery 85 percent, no cracks",
      outcome: "Passed",
      notes: "Screen and battery tested. Frame cosmetic only.",
      requestRef: "req-1",
      createdAt: "2026-12-14T10:20:00.000Z",
    },
    {
      id: "insp-3",
      device: "MacBook Pro 14 inch",
      customerName: "Walk in",
      condition: "UK used, battery cycle 180",
      outcome: "Passed",
      notes: "Keyboard, ports and display checked.",
      createdAt: "2026-12-12T15:45:00.000Z",
    },
    {
      id: "insp-4",
      device: "Pixel 7",
      customerName: "Musa Ibrahim",
      condition: "Battery 88 percent, no cracks",
      outcome: "Needs review",
      notes: "Awaiting final swap valuation after inspection.",
      requestRef: "req-5",
      createdAt: "2026-12-11T12:10:00.000Z",
    },
  ],
  transactions: [
    {
      id: "txn-1",
      productName: "Smart Watch",
      customerName: "Bola Shittu",
      amount: 180000,
      method: "Bank transfer",
      status: "completed",
      createdAt: "2026-12-16T10:30:00.000Z",
    },
    {
      id: "txn-2",
      productName: "Wireless Headphones",
      customerName: "Emeka Nwosu",
      amount: 95000,
      method: "Cash at shop",
      status: "pending",
      createdAt: "2026-12-15T17:15:00.000Z",
    },
    {
      id: "txn-3",
      productName: "Samsung Galaxy S23",
      customerName: "Zainab Musa",
      amount: 520000,
      method: "Bank transfer",
      status: "pending",
      createdAt: "2026-12-14T09:00:00.000Z",
    },
    {
      id: "txn-4",
      productName: "iPhone 14 Pro",
      customerName: "Femi Adekunle",
      amount: 850000,
      method: "Bank transfer",
      status: "completed",
      createdAt: "2026-12-10T14:45:00.000Z",
    },
  ],
};
