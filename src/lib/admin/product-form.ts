import { uniqueImageUrls } from "@/lib/images";
import type { AdminProduct, PricingMode, ProductCategory } from "./types";

export type ProductCondition = "New" | "Used" | "UK used";

export type NewProductInput = {
  id: string;
  name: string;
  category: ProductCategory;
  condition: ProductCondition;
  priceMode: PricingMode;
  price?: number | null;
  imageUrls: string[];
  description?: string;
  now?: Date;
};

export function slugifyProductName(name: string): string {
  const slug = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || `product-${Date.now()}`;
}

export function buildNewProduct(input: NewProductInput): AdminProduct {
  const images = uniqueImageUrls(input.imageUrls);
  const [cover, ...gallery] = images;
  const now = input.now ?? new Date();
  const description = input.description?.trim();

  return {
    id: input.id,
    slug: slugifyProductName(input.name),
    name: input.name.trim(),
    category: input.category,
    condition: input.condition,
    description: description || `${input.name.trim()} — added from the admin workspace.`,
    pricingMode: input.priceMode,
    price: input.priceMode === "price_on_request" ? null : input.price ?? null,
    image: cover ?? "",
    gallery,
    publication: "published",
    availability: "available",
    createdAt: now.toISOString(),
  };
}
