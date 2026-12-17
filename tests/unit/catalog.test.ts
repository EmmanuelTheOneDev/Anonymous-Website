import { describe, expect, it } from "vitest";
import { isPublicProduct } from "@/lib/catalog";

describe("isPublicProduct", () => {
  it("returns true only for published and available products", () => {
    expect(
      isPublicProduct({ publication_status: "published", availability_status: "available" }),
    ).toBe(true);
  });

  it("returns false for draft products even if available", () => {
    expect(
      isPublicProduct({ publication_status: "draft", availability_status: "available" }),
    ).toBe(false);
  });

  it("returns false for published products that are not available", () => {
    expect(
      isPublicProduct({ publication_status: "published", availability_status: "reserved" }),
    ).toBe(false);
    expect(
      isPublicProduct({ publication_status: "published", availability_status: "sold" }),
    ).toBe(false);
    expect(
      isPublicProduct({ publication_status: "published", availability_status: "unavailable" }),
    ).toBe(false);
  });
});
