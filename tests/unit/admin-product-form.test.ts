import { describe, expect, it } from "vitest";
import { buildNewProduct } from "@/lib/admin/product-form";

const base = {
  id: "product-test",
  name: "Pixel 8 Pro",
  category: "Phone" as const,
  condition: "UK used" as const,
  priceMode: "fixed" as const,
  price: 420000,
  imageUrls: [
    "https://images.example/one.jpg",
    " https://images.example/one.jpg ",
    "https://images.example/two.jpg",
    "",
    "https://images.example/two.jpg",
  ],
  now: new Date("2026-12-16T10:00:00.000Z"),
};

describe("buildNewProduct", () => {
  it("creates a publish-ready product with a stable slug", () => {
    const product = buildNewProduct(base);

    expect(product.id).toBe("product-test");
    expect(product.slug).toBe("pixel-8-pro");
    expect(product.condition).toBe("UK used");
    expect(product.publication).toBe("published");
    expect(product.availability).toBe("available");
    expect(product.createdAt).toBe("2026-12-16T10:00:00.000Z");
    expect(product.price).toBe(420000);
  });

  it("uses every image only once and keeps the first as the cover", () => {
    const product = buildNewProduct(base);

    expect(product.image).toBe("https://images.example/one.jpg");
    expect(product.gallery).toEqual(["https://images.example/two.jpg"]);
    const all = [product.image, ...product.gallery];
    expect(new Set(all).size).toBe(all.length);
  });

  it("clears the price when pricing is on request", () => {
    const product = buildNewProduct({ ...base, priceMode: "price_on_request" });

    expect(product.price).toBeNull();
  });

  it("handles missing names without producing an empty slug", () => {
    const product = buildNewProduct({ ...base, name: "!!!" });

    expect(product.slug).toMatch(/^product-/);
  });
});
