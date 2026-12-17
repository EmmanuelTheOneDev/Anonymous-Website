import { describe, expect, it } from "vitest";
import { buildWhatsAppMessage } from "@/lib/whatsapp";

describe("buildWhatsAppMessage service forms", () => {
  it("includes swap details and disclosure note", () => {
    const msg = buildWhatsAppMessage({
      kind: "swap",
      details: {
        "Customer name": "Tunde",
        "Current device": "iPhone 11",
        "Known faults": "Face ID not working",
      },
    });
    expect(msg).toContain("swap my phone");
    expect(msg).toContain("iPhone 11");
    expect(msg).toContain("disclosed known faults");
  });

  it("includes repair details", () => {
    const msg = buildWhatsAppMessage({
      kind: "repair",
      details: { Device: "Samsung S21", Issue: "Broken screen" },
    });
    expect(msg).toContain("repair");
    expect(msg).toContain("Samsung S21");
    expect(msg).toContain("Broken screen");
  });
});
