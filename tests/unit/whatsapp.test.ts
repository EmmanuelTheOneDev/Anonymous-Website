import { describe, expect, it } from "vitest";
import { buildWhatsAppLink, buildWhatsAppMessage, normalizeNgWhatsAppNumber } from "@/lib/whatsapp";

describe("whatsapp helpers", () => {
  it("normalizes +234 number to wa.me format", () => {
    expect(normalizeNgWhatsAppNumber("+234 812 793 4591")).toBe("2348127934591");
  });

  it("builds a product enquiry message with context", () => {
    const msg = buildWhatsAppMessage({
      kind: "product_enquiry",
      productName: "iPhone 13 Pro",
      productUrl: "https://anon.ng/products/iphone-13-pro",
    });
    expect(msg).toContain("iPhone 13 Pro");
    expect(msg).toContain("https://anon.ng/products/iphone-13-pro");
    expect(msg.toLowerCase()).toContain("available");
  });

  it("builds a wa.me link with encoded text", () => {
    const url = buildWhatsAppLink({
      phone: "+234 812 793 4591",
      message: "Hello Anonymous phones/gadgets, I'm interested in iPhone 13 Pro",
    });
    expect(url).toMatch(/^https:\/\/wa\.me\/2348127934591\?text=/);
    expect(url).toContain("iPhone%2013%20Pro");
    expect(url).not.toContain("+234");
  });

  it("rejects missing phone config", () => {
    expect(() => buildWhatsAppLink({ phone: "", message: "hi" })).toThrow(/whatsapp/i);
  });
});
