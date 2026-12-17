import type { SupabaseClient } from "@supabase/supabase-js";
import { uniqueImageUrls } from "@/lib/images";
import { productToRow } from "./mappers";
import type { AdminProduct } from "./types";

const BUCKET = "product-images";
const STORAGE_MARKER = `/storage/v1/object/public/${BUCKET}/`;

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, payload] = dataUrl.split(",", 2);
  const mimeType = header.match(/^data:([^;]+)/)?.[1] ?? "image/jpeg";
  const binary = atob(payload ?? "");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mimeType });
}

type StoredImage = {
  storage_path: string;
  public_url: string;
  is_cover: boolean;
  sort_order: number;
};

export async function persistProduct(
  supabase: SupabaseClient,
  product: AdminProduct,
): Promise<AdminProduct> {
  const images = uniqueImageUrls([product.image, ...product.gallery]);
  const stored: StoredImage[] = [];

  for (const [index, url] of images.entries()) {
    let publicUrl = url;
    let storagePath = "";

    if (url.startsWith("data:image/")) {
      storagePath = `${product.slug}/${globalThis.crypto?.randomUUID?.() ?? Date.now()}.jpg`;
      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(storagePath, dataUrlToBlob(url), { contentType: "image/jpeg", upsert: false });
      if (error) throw new Error(`Image upload failed: ${error.message}`);
      publicUrl = supabase.storage.from(BUCKET).getPublicUrl(storagePath).data.publicUrl;
    } else {
      storagePath = url.includes(STORAGE_MARKER) ? url.split(STORAGE_MARKER)[1] : url;
    }

    stored.push({
      storage_path: storagePath,
      public_url: publicUrl,
      is_cover: index === 0,
      sort_order: index,
    });
  }

  const { data: category } = await supabase
    .from("categories")
    .select("id")
    .eq("slug", product.category.toLowerCase())
    .maybeSingle();

  const { error: productError } = await supabase
    .from("products")
    .upsert({ ...productToRow(product), category_id: category?.id ?? null });
  if (productError) throw new Error(productError.message);

  const { error: deleteError } = await supabase
    .from("product_images")
    .delete()
    .eq("product_id", product.id);
  if (deleteError) throw new Error(deleteError.message);

  if (stored.length) {
    const { error: imagesError } = await supabase.from("product_images").insert(
      stored.map(({ storage_path, public_url, is_cover, sort_order }) => ({
        product_id: product.id,
        storage_path,
        public_url,
        is_cover,
        sort_order,
      })),
    );
    if (imagesError) throw new Error(imagesError.message);
  }

  return {
    ...product,
    image: stored[0]?.public_url ?? "",
    gallery: stored.slice(1).map((image) => image.public_url),
  };
}

export async function deleteProductWithAssets(supabase: SupabaseClient, id: string): Promise<void> {
  const { data: images } = await supabase
    .from("product_images")
    .select("storage_path")
    .eq("product_id", id);

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);

  const paths = (images ?? [])
    .map((image) => String(image.storage_path ?? ""))
    .filter(Boolean);
  if (paths.length) {
    const { error: storageError } = await supabase.storage.from(BUCKET).remove(paths);
    if (storageError) throw new Error(storageError.message);
  }
}
