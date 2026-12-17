import { describe, expect, it } from "vitest";
import { swapRequestSchema, sourceRequestSchema, repairRequestSchema } from "@/lib/validators/requests";

describe("request validators", () => {
  it("accepts a valid swap request with fault disclosure", () => {
    const parsed = swapRequestSchema.safeParse({
      customerName: "Tunde",
      customerPhone: "08123456789",
      currentDevice: "iPhone 11 64GB",
      desiredDevice: "iPhone 13 Pro",
      condition: "Screen cracked, battery 78%",
      knownFaults: "Face ID not working",
      disclosedAllFaults: true,
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects swap request without fault disclosure confirmation", () => {
    const parsed = swapRequestSchema.safeParse({
      customerName: "Tunde",
      customerPhone: "08123456789",
      currentDevice: "iPhone 11 64GB",
      condition: "Ok",
      knownFaults: "None",
      disclosedAllFaults: false,
    });
    expect(parsed.success).toBe(false);
  });

  it("accepts valid sourcing request", () => {
    const parsed = sourceRequestSchema.safeParse({
      customerName: "Ada",
      customerPhone: "08000000000",
      itemNeeded: "PS5 Slim",
      specs: "Disc version, 1 controller",
      budgetNaira: 800000,
    });
    expect(parsed.success).toBe(true);
  });

  it("accepts valid repair request", () => {
    const parsed = repairRequestSchema.safeParse({
      customerName: "Kunle",
      customerPhone: "08011112222",
      device: "Samsung S21",
      issue: "Charging port loose",
    });
    expect(parsed.success).toBe(true);
  });
});
