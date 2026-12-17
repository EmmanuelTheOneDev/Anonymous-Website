import { describe, expect, it, vi } from "vitest";
import { getShowroomProducts, toDemoProduct } from "@/lib/showroom-products";
import { productFromRow, type Row } from "@/lib/admin/mappers";
import { demoProducts } from "@/lib/demo-products";

const baseRow: Row = {
  id: "11111111-1111-1111-1111-111111111111",
  slug: "iphone-14-pro",
  name: "iPhone 14 Pro",
  category_name: "Phone",
  condition_label: "UK used",
  pricing_mode: "fixed",
  price_amount: 850000,
  publication_status: "published",
  availability_status: "available",
  product_images: [
    { public_url: "https://img.example/1.jpg", is_cover: true, sort_order: 0 },
    { public_url: "https://img.example/2.jpg", is_cover: false, sort_order: 1 },
  ],
};

const configuredEnv = {
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
};

describe("toDemoProduct", () => {
  it("uses the slug as the detail URL and keeps cover separate from gallery", () => {
    const mapped = toDemoProduct(productFromRow(baseRow));
    expect(mapped).toMatchObject({
      id: "iphone-14-pro",
      name: "iPhone 14 Pro",
      category: "Phone",
      condition: "UK used",
      image: "https://img.example/1.jpg",
      gallery: ["https://img.example/2.jpg"],
      priceLabel: "₦850,000",
    });
  });

  it("formats negotiable and price-on-request products", () => {
    expect(toDemoProduct(productFromRow({ ...baseRow, pricing_mode: "negotiable" }))?.priceLabel).toBe(
      "₦850,000 (Negotiable)",
    );
    expect(
      toDemoProduct(
        productFromRow({ ...baseRow, pricing_mode: "price_on_request", price_amount: null }),
      )?.priceLabel,
    ).toBe("Price on request");
  });

  it("skips products with no usable image", () => {
    expect(toDemoProduct(productFromRow({ ...baseRow, product_images: [] }))).toBeNull();
  });
});

describe("getShowroomProducts", () => {
  it("uses the demo preview when Supabase is not configured", async () => {
    const fetcher = vi.fn();
    const result = await getShowroomProducts({ env: {}, fetcher });
    expect(result.source).toBe("demo");
    expect(result.products).toEqual(demoProducts);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("returns only public products when Supabase is configured", async () => {
    const fetcher = vi.fn().mockResolvedValue({
      data: [
        baseRow,
        { ...baseRow, slug: "draft-phone", publication_status: "draft" },
        { ...baseRow, slug: "sold-phone", availability_status: "sold" },
      ],
      error: null,
    });
    const result = await getShowroomProducts({ env: configuredEnv, fetcher });
    expect(result.source).toBe("supabase");
    expect(result.products.map((product) => product.id)).toEqual(["iphone-14-pro"]);
  });

  it("returns an empty showroom instead of demo stock when a live query fails", async () => {
    const fetcher = vi.fn().mockResolvedValue({ data: null, error: { message: "offline" } });
    const result = await getShowroomProducts({ env: configuredEnv, fetcher });
    expect(result.source).toBe("supabase");
    expect(result.products).toEqual([]);
  });
});
