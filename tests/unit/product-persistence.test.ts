import { describe, expect, it } from "vitest";
import { deleteProductWithAssets, persistProduct } from "@/lib/admin/product-persistence";
import type { AdminProduct } from "@/lib/admin/types";

const product: AdminProduct = {
  id: "11111111-1111-1111-1111-111111111111",
  slug: "iphone-14-pro",
  name: "iPhone 14 Pro",
  category: "Phone",
  condition: "UK used",
  description: "iPhone 14 Pro",
  pricingMode: "fixed",
  price: 850000,
  image: "data:image/jpeg;base64,QQ==",
  gallery: ["data:image/jpeg;base64,Qg=="],
  publication: "published",
  availability: "available",
  createdAt: "2026-01-01T00:00:00.000Z",
};

type State = {
  uploads: Array<{ bucket: string; path: string }>;
  upsertedRow: Record<string, unknown> | null;
  deletedFor: string | null;
  insertedImages: Array<Record<string, unknown>> | null;
};

function fakeClient(state: State, failUpload = false) {
  return {
    storage: {
      from: (bucket: string) => ({
        upload: async (path: string) => {
          state.uploads.push({ bucket, path });
          return failUpload ? { error: { message: "upload failed" } } : { error: null };
        },
        getPublicUrl: (path: string) => ({
          data: { publicUrl: `https://example.supabase.co/storage/v1/object/public/product-images/${path}` },
        }),
      }),
    },
    from: (table: string) => ({
      select: () => ({
        eq: () => ({ maybeSingle: async () => ({ data: { id: "category-1" }, error: null }) }),
      }),
      upsert: async (row: Record<string, unknown>) => {
        if (table === "products") state.upsertedRow = row;
        return { error: null };
      },
      delete: () => ({
        eq: async (_column: string, value: string) => {
          state.deletedFor = value;
          return { error: null };
        },
      }),
      insert: async (rows: Array<Record<string, unknown>>) => {
        state.insertedImages = rows;
        return { error: null };
      },
    }),
  };
}

function freshState(): State {
  return { uploads: [], upsertedRow: null, deletedFor: null, insertedImages: null };
}

describe("persistProduct", () => {
  it("uploads converted photos, saves public URLs and links the category", async () => {
    const state = freshState();
    const saved = await persistProduct(fakeClient(state) as never, product);

    expect(state.uploads).toHaveLength(2);
    expect(state.uploads[0].bucket).toBe("product-images");
    expect(saved.image).toContain("https://example.supabase.co/storage/v1/object/public/product-images/");
    expect(saved.gallery).toHaveLength(1);
    expect(state.upsertedRow).toMatchObject({ slug: "iphone-14-pro", category_id: "category-1" });
    expect(state.deletedFor).toBe(product.id);
    expect(state.insertedImages).toHaveLength(2);
    expect(state.insertedImages?.[0]).toMatchObject({ is_cover: true, sort_order: 0 });
    expect(state.insertedImages?.[1]).toMatchObject({ is_cover: false, sort_order: 1 });
  });

  it("does not re-upload photos that are already public Storage URLs", async () => {
    const state = freshState();
    const publicUrl =
      "https://example.supabase.co/storage/v1/object/public/product-images/iphone-14-pro/old.jpg";
    await persistProduct(fakeClient(state) as never, { ...product, image: publicUrl, gallery: [] });

    expect(state.uploads).toHaveLength(0);
    expect(state.insertedImages?.[0].public_url).toBe(publicUrl);
  });

  it("throws when an image upload fails", async () => {
    const state = freshState();
    await expect(persistProduct(fakeClient(state, true) as never, product)).rejects.toThrow(
      "upload failed",
    );
    expect(state.upsertedRow).toBeNull();
  });
});

describe("deleteProductWithAssets", () => {
  it("removes the product row and its stored photos", async () => {
    const removed: string[][] = [];
    const deletedFor: string[] = [];
    const client = {
      from: (table: string) => ({
        select: () => ({
          eq: async () => ({
            data: [{ storage_path: "iphone-14-pro/one.jpg" }],
            error: null,
          }),
        }),
        delete: () => ({
          eq: async (_column: string, value: string) => {
            if (table === "products") deletedFor.push(value);
            return { error: null };
          },
        }),
      }),
      storage: {
        from: () => ({
          remove: async (paths: string[]) => {
            removed.push(paths);
            return { error: null };
          },
        }),
      },
    };

    await deleteProductWithAssets(client as never, product.id);
    expect(deletedFor).toEqual([product.id]);
    expect(removed).toEqual([["iphone-14-pro/one.jpg"]]);
  });
});
