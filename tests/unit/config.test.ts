import { describe, expect, it } from "vitest";
import { getPublicConfig } from "@/lib/config";

describe("getPublicConfig", () => {
  it("returns defaults for known business values when env is missing", () => {
    const cfg = getPublicConfig({});
    expect(cfg.whatsappNumber).toBe("+2348127934591");
    expect(cfg.currency).toBe("NGN");
    expect(cfg.brandName).toBe("Anonymous phones/gadgets");
  });
});
