import { createClient } from "@supabase/supabase-js";
import { connection } from "next/server";
import { productFromRow, type Row } from "@/lib/admin/mappers";
import type { AdminProduct } from "@/lib/admin/types";
import { formatProductPrice, isPublicProduct } from "@/lib/catalog";
import { demoProducts, type DemoProduct } from "@/lib/demo-products";
import { uniqueImageUrls } from "@/lib/images";

type Env = Record<string, string | undefined>;

export type ShowroomProducts = {
  products: DemoProduct[];
  source: "demo" | "supabase";
};

export type ShowroomFetcher = () => Promise<{
  data: Row[] | null;
  error: { message: string } | null;
}>;

function toBlurUrl(url: string): string {
  if (!url) return "";
  // For Supabase Storage URLs, add transform params for tiny blur
  if (url.includes("supabase.co/storage/v1/object/public/")) {
    const [base, query] = url.split("?", 2);
    const params = new URLSearchParams(query ?? "");
    params.set("w", "10");
    params.set("q", "20");
    params.set("auto", "format");
    params.set("fit", "crop");
    return `${base}?${params.toString()}`;
  }
  // For Unsplash URLs, add transform params
  if (url.includes("images.unsplash.com")) {
    const [base, query] = url.split("?", 2);
    const params = new URLSearchParams(query ?? "");
    params.set("w", "10");
    params.set("q", "20");
    params.set("auto", "format");
    params.set("fit", "crop");
    return `${base}?${params.toString()}`;
  }
  return url;
}

function publicCategory(product: AdminProduct): DemoProduct["category"] {
  const name = product.name.toLowerCase();
  if (name.startsWith("iphone") || name.startsWith("galaxy s") || name.startsWith("samsung galaxy")) {
    return "Phone";
  }
  if (name.includes("dell latitude") || name.includes("macbook") || name.includes("laptop")) {
    return "Gadget";
  }
  return product.category;
}

export function toDemoProduct(product: AdminProduct): DemoProduct | null {
  const images = uniqueImageUrls([product.image, ...product.gallery]);
  if (!images.length) return null;

  try {
    return {
      id: product.slug || product.id,
      name: product.name,
      category: publicCategory(product),
      priceLabel: formatProductPrice({
        pricing_mode: product.pricingMode,
        price_amount: product.price,
      }),
      condition: product.condition,
      description: product.description?.trim() || "",
      image: images[0],
      imageBlur: toBlurUrl(images[0]),
      gallery: images.slice(1),
      galleryBlur: images.slice(1).map(toBlurUrl),
    };
  } catch {
    // A publish-ready product must have a valid price and at least one image.
    return null;
  }
}

function liveFetcher(url: string, anonKey: string): ShowroomFetcher {
  return async () => {
    // The showroom must reflect published stock at request time, not the build snapshot.
    await connection();
    const supabase = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
      },
    });
    const { data, error } = await supabase
      .from("products")
      .select("*, product_images(id, public_url, is_cover, sort_order), categories(name)")
      .eq("publication_status", "published")
      .eq("availability_status", "available")
      .order("created_at", { ascending: false });

    return {
      data: (data ?? []) as Row[],
      error: error ? { message: error.message } : null,
    };
  };
}

export async function getShowroomProducts(
  options: { env?: Env; fetcher?: ShowroomFetcher } = {},
): Promise<ShowroomProducts> {
  const env = options.env ?? process.env;
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return { products: demoProducts, source: "demo" };
  }

  const fetcher = options.fetcher ?? liveFetcher(url, anonKey);
  const result = await fetcher();
  if (result.error || !result.data) {
    return { products: [], source: "supabase" };
  }

  const products = result.data
    .filter((row) =>
      isPublicProduct({
        publication_status: row.publication_status as "draft" | "published",
        availability_status: row.availability_status as
          | "available"
          | "reserved"
          | "sold"
          | "unavailable",
      }),
    )
    .map(productFromRow)
    .map(toDemoProduct)
    .filter((product): product is DemoProduct => product !== null);

  return { products, source: "supabase" };
}
