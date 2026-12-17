import { describe, expect, it } from "vitest";
import { formatProductPrice } from "@/lib/catalog";

describe("formatProductPrice", () => {
  it("formats fixed prices in NGN", () => {
    expect(formatProductPrice({ pricing_mode: "fixed", price_amount: 250000 })).toContain("250,000");
  });

  it("shows negotiable with amount when provided", () => {
    expect(formatProductPrice({ pricing_mode: "negotiable", price_amount: 150000 })).toMatch(/Negotiable/);
  });

  it("shows negotiable without amount when none provided", () => {
    expect(formatProductPrice({ pricing_mode: "negotiable", price_amount: null })).toBe("Negotiable");
  });

  it("shows price on request without exposing amount", () => {
    expect(formatProductPrice({ pricing_mode: "price_on_request", price_amount: null })).toBe("Price on request");
  });

  it("throws for fixed price with missing amount", () => {
    expect(() => formatProductPrice({ pricing_mode: "fixed", price_amount: null })).toThrow();
  });
});
