import { describe, expect, it } from "vitest";
import { toServiceRequestRecord } from "@/lib/requests";

describe("toServiceRequestRecord", () => {
  it("maps a swap request to a prepared service_requests row", () => {
    const rec = toServiceRequestRecord({
      type: "swap",
      customerName: "Tunde",
      customerPhone: "0812",
      payload: { currentDevice: "iPhone 11" },
      whatsappMessage: "hello",
      whatsappUrl: "https://wa.me/2348127934591?text=hello",
    });
    expect(rec.type).toBe("swap");
    expect(rec.status).toBe("prepared");
    expect(rec.customer_name).toBe("Tunde");
    expect(rec.payload.currentDevice).toBe("iPhone 11");
  });
});
