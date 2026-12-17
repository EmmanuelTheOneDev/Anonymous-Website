import { describe, expect, it } from "vitest";
import { getOverviewStats } from "@/lib/admin/insights";
import type { AdminData } from "@/lib/admin/types";

const data: AdminData = {
  products: [
    { category: "Phone", publication: "published", availability: "available" },
    { category: "Phone", publication: "published", availability: "sold" },
    { category: "Gadget", publication: "draft", availability: "available" },
  ],
  requests: [
    { status: "prepared", type: "swap", createdAt: "2026-12-16T08:00:00.000Z" },
    { status: "handoff_initiated", type: "source", createdAt: "2026-12-16T09:00:00.000Z" },
    { status: "contacted", type: "repair", createdAt: "2026-12-15T09:00:00.000Z" },
    { status: "closed", type: "swap", createdAt: "2026-12-12T09:00:00.000Z" },
  ],
  inspections: [{ outcome: "Passed" }, { outcome: "Needs review" }],
  transactions: [
    { status: "completed", amount: 180000 },
    { status: "completed", amount: 95000 },
    { status: "pending", amount: 520000 },
  ],
} as AdminData;

describe("getOverviewStats", () => {
  it("summarises the showroom and WhatsApp handoff records", () => {
    const stats = getOverviewStats(data, new Date("2026-12-16T12:00:00.000Z"));

    expect(stats.published).toBe(2);
    expect(stats.available).toBe(2);
    expect(stats.openRequests).toBe(3);
    expect(stats.recordedSales).toBe(275000);
    expect(stats.flow.map((item) => item.count)).toEqual([1, 1, 1, 1]);
    expect(stats.types.map((item) => item.count)).toEqual([2, 1, 1]);
    expect(stats.mix.map((item) => item.count)).toEqual([2, 1]);
  });

  it("builds a seven-day request timeline ending on the supplied day", () => {
    const stats = getOverviewStats(data, new Date("2026-12-16T12:00:00.000Z"));

    expect(stats.timeline).toHaveLength(7);
    expect(stats.timeline[6]).toMatchObject({ date: "2026-12-16", count: 2 });
    expect(stats.timeline[5]).toMatchObject({ date: "2026-12-15", count: 1 });
    expect(stats.timeline.reduce((sum, day) => sum + day.count, 0)).toBe(4);
  });
});
