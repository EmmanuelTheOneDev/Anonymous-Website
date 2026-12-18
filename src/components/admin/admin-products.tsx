/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useAdmin } from "@/components/admin/admin-provider";
import { EmptyState, formatNaira, PageHeading, Panel } from "@/components/admin/admin-parts";
import { buildNewProduct } from "@/lib/admin/product-form";
import type { ProductCondition } from "@/lib/admin/product-form";
import type { AdminProduct, PricingMode, ProductCategory } from "@/lib/admin/types";
import { uniqueImageUrls } from "@/lib/images";

const MAX_IMAGES = 6;
const fieldClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-copper";
const labelClass = "block text-xs font-semibold uppercase tracking-wider text-ink-muted";

async function filesToImageUrls(files: File[]): Promise<string[]> {
  const selected = files.filter((file) => file.type.startsWith("image/")).slice(0, MAX_IMAGES);

  return Promise.all(
    selected.map(
      (file) =>
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onerror = () => reject(new Error("Could not read one of the photos."));
          reader.onload = () => {
            const source = String(reader.result);
            const image = new Image();
            image.onerror = () => reject(new Error("One of the files is not a usable image."));
            image.onload = () => {
              const maxSide = 900;
              const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
              const canvas = document.createElement("canvas");
              canvas.width = Math.max(1, Math.round(image.width * scale));
              canvas.height = Math.max(1, Math.round(image.height * scale));
              const context = canvas.getContext("2d");
              if (!context) {
                resolve(source);
                return;
              }
              context.fillStyle = "#ffffff";
              context.fillRect(0, 0, canvas.width, canvas.height);
              context.drawImage(image, 0, 0, canvas.width, canvas.height);
              resolve(canvas.toDataURL("image/jpeg", 0.72));
            };
            image.src = source;
          };
          reader.readAsDataURL(file);
        }),
    ),
  );
}

const conditions: ProductCondition[] = ["New", "Used", "UK used"];

function priceLabel(mode: PricingMode) {
  if (mode === "negotiable") return "Negotiable";
  if (mode === "price_on_request") return "Price on request";
  return "Fixed price";
}

type FormState = {
  name: string;
  category: ProductCategory;
  condition: ProductCondition;
  priceMode: PricingMode;
  price: string;
  description: string;
  images: string[];
};

const emptyForm = (): FormState => ({
  name: "",
  category: "Phone",
  condition: "Used",
  priceMode: "fixed",
  price: "",
  description: "",
  images: [],
});

function formFromProduct(product: AdminProduct): FormState {
  return {
    name: product.name,
    category: product.category,
    condition: conditions.includes(product.condition as ProductCondition)
      ? (product.condition as ProductCondition)
      : "Used",
    priceMode: product.pricingMode,
    price: product.price != null ? String(product.price) : "",
    description: product.description ?? "",
    images: uniqueImageUrls([product.image, ...product.gallery]),
  };
}

export function AdminProducts() {
  const { data, saveProduct, deleteProduct } = useAdmin();
  const [form, setForm] = useState<FormState>(emptyForm());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [converting, setConverting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null);

  const editingProduct = editingId ? data.products.find((p) => p.id === editingId) ?? null : null;

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function startEdit(product: AdminProduct) {
    setEditingId(product.id);
    setForm(formFromProduct(product));
    setError(null);
    setCopied(false);
    setConfirmRemove(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm());
    setError(null);
    setCopied(false);
  }

  async function onFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;
    setConverting(true);
    setError(null);
    try {
      const converted = await filesToImageUrls(files);
      setForm((current) => ({
        ...current,
        images: uniqueImageUrls([...current.images, ...converted]).slice(0, MAX_IMAGES),
      }));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not convert those photos.");
    } finally {
      setConverting(false);
      event.target.value = "";
    }
  }

  function removeImage(index: number) {
    setForm((current) => ({ ...current, images: current.images.filter((_, i) => i !== index) }));
    setCopied(false);
  }

  async function copyUrls() {
    if (!form.images.length) return;
    try {
      await navigator.clipboard.writeText(form.images.join("\n"));
      setCopied(true);
    } catch {
      setError("Copy failed. Select the URLs in the box and copy them manually.");
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError("Add a product name.");
      return;
    }
    if (form.priceMode !== "price_on_request" && (!form.price || Number(form.price) <= 0)) {
      setError("Add a valid price in naira.");
      return;
    }
    if (!form.images.length) {
      setError("Add at least one photo.");
      return;
    }

    setSaving(true);
    try {
      if (editingProduct) {
        const [cover, ...gallery] = form.images;
        const updated: AdminProduct = {
          ...editingProduct,
          slug: editingProduct.slug || buildNewProduct({ id: editingProduct.id, name: form.name, category: form.category, condition: form.condition, priceMode: form.priceMode, price: form.price ? Number(form.price) : null, imageUrls: form.images, description: form.description }).slug,
          name: form.name.trim(),
          category: form.category,
          condition: form.condition,
          description: form.description.trim(),
          pricingMode: form.priceMode,
          price: form.priceMode === "price_on_request" ? null : form.price ? Number(form.price) : null,
          image: cover ?? "",
          gallery,
        };
        await saveProduct(updated);
      } else {
        const id = globalThis.crypto?.randomUUID?.() ?? `product-${Date.now()}`;
        await saveProduct(
          buildNewProduct({
            id,
            name: form.name,
            category: form.category,
            condition: form.condition,
            priceMode: form.priceMode,
            price: form.price ? Number(form.price) : null,
            imageUrls: form.images,
            description: form.description,
          }),
        );
      }
      setForm(emptyForm());
      setEditingId(null);
      setCopied(false);
    } catch (cause) {
      if (cause instanceof Error && cause.message.toLowerCase().includes("quota")) {
        setError("Browser storage is full. Remove a product or reset demo data, then try again.");
      } else if (cause instanceof Error && cause.message) {
        setError(`Could not save the product: ${cause.message}`);
      } else {
        setError("Could not save the product. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Products"
        title="Add and manage stock"
        description="Upload photos, add descriptions, and keep the showroom up to date."
      />

      <Panel
        title={editingProduct ? `Edit: ${editingProduct.name}` : "Add a product"}
        description={
          editingProduct
            ? "Update details, photos, or description. Changes are saved to the same product."
            : "Upload up to 6 photos. The first photo becomes the cover. Description is optional."
        }
      >
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Product name
              <input
                className={fieldClass}
                value={form.name}
                onChange={(event) => setField("name", event.target.value)}
                placeholder="e.g. iPhone 14 Pro"
              />
            </label>
            <label className={labelClass}>
              Category
              <select className={fieldClass} value={form.category} onChange={(event) => setField("category", event.target.value as ProductCategory)}>
                <option value="Phone">Phone</option>
                <option value="Gadget">Gadget</option>
              </select>
            </label>
            <label className={labelClass}>
              Condition
              <select className={fieldClass} value={form.condition} onChange={(event) => setField("condition", event.target.value as ProductCondition)}>
                {conditions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className={labelClass}>
              Pricing
              <select className={fieldClass} value={form.priceMode} onChange={(event) => setField("priceMode", event.target.value as PricingMode)}>
                <option value="fixed">Fixed price</option>
                <option value="negotiable">Negotiable</option>
                <option value="price_on_request">Price on request</option>
              </select>
            </label>
            {form.priceMode !== "price_on_request" && (
              <label className={labelClass}>
                Price (₦)
                <input
                  className={fieldClass}
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={form.price}
                  onChange={(event) => setField("price", event.target.value)}
                  placeholder="850000"
                />
              </label>
            )}
          </div>

          <label className={labelClass}>
            Description (optional)
            <textarea
              className={`${fieldClass} min-h-[96px] resize-y`}
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
              placeholder="e.g. 256GB, battery 92%, comes with charger. Small scratch on frame."
              maxLength={600}
            />
            <span className="mt-1 block text-[11px] font-normal normal-case tracking-normal text-ink-muted">
              Shown on the product details page. Leave blank to use a simple default.
            </span>
          </label>

          <div>
            <label className={labelClass} htmlFor="product-images">
              Product photos
            </label>
            <input
              id="product-images"
              className="mt-2 block w-full text-sm text-ink-muted file:mr-3 file:rounded-full file:border-0 file:bg-petrol file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
              type="file"
              accept="image/*"
              multiple
              onChange={onFiles}
            />
            <p className="mt-2 text-xs text-ink-muted">
              {converting ? "Converting photos…" : "Photos are converted to URLs and kept as the product gallery."}
            </p>

            {form.images.length > 0 && (
              <>
                <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {form.images.map((url, index) => (
                    <div key={`${index}-${url.slice(-12)}`} className="group relative overflow-hidden rounded-xl border border-line bg-paper-2">
                      <img src={url} alt={index === 0 ? "Cover preview" : `Photo ${index + 1} preview`} className="h-20 w-full object-cover" />
                      <span className="absolute bottom-0 left-0 right-0 bg-petrol/80 px-1 py-0.5 text-center text-[10px] font-semibold text-white">
                        {index === 0 ? "Cover" : `Photo ${index + 1}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        aria-label={`Remove photo ${index + 1}`}
                        className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-xs font-bold text-petrol"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-line bg-paper-2 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Image URLs</p>
                    <button
                      type="button"
                      onClick={() => void copyUrls()}
                      className="rounded-full border border-petrol/20 px-3 py-1.5 text-xs font-semibold text-petrol hover:border-copper hover:text-copper"
                    >
                      {copied ? "Copied ✓" : "Copy URLs"}
                    </button>
                  </div>
                  <textarea
                    readOnly
                    aria-label="Converted image URLs"
                    value={form.images.join("\n")}
                    rows={Math.min(4, form.images.length)}
                    className="mt-2 w-full resize-none bg-transparent text-xs leading-5 text-ink-muted outline-none"
                  />
                </div>
              </>
            )}
          </div>

          {error && <p className="text-sm font-medium text-[#b84a3c]" role="alert">{error}</p>}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={saving || converting}
              className="inline-flex rounded-full bg-petrol px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-copper disabled:opacity-50"
            >
              {saving ? "Saving…" : editingProduct ? "Save changes" : "Add product"}
            </button>
            {editingProduct && (
              <button
                type="button"
                onClick={cancelEdit}
                className="inline-flex rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink-muted hover:border-petrol hover:text-petrol"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </Panel>

      <Panel title={`Showroom products (${data.products.length})`} description="Newest additions are shown first.">
        {data.products.length === 0 ? (
          <EmptyState title="No products yet" text="Add the first product above to build the showroom." />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {data.products.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className="h-36 bg-paper-2">
                  {product.image ? (
                    <img src={product.image} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-ink-muted">No cover photo</div>
                  )}
                </div>
                <div className="space-y-1 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-copper">{product.category}</p>
                    <span className="text-[11px] text-ink-muted">{product.publication}</span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-petrol">{product.name}</h3>
                  <p className="text-xs text-ink-muted">{product.condition}</p>
                  <p className="text-sm font-semibold text-petrol">{formatNaira(product.price)}</p>
                  <p className="text-xs text-ink-muted">{priceLabel(product.pricingMode)}</p>
                  {product.description ? (
                    <p className="line-clamp-2 pt-1 text-xs leading-5 text-ink-muted">{product.description}</p>
                  ) : null}
                  <p className="text-xs text-ink-muted">
                    {[product.image, ...product.gallery].filter(Boolean).length} image{product.gallery.length ? "s" : ""}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => startEdit(product)}
                      className="rounded-full border border-petrol/20 px-3 py-1.5 text-xs font-semibold text-petrol hover:border-copper hover:text-copper"
                    >
                      Edit
                    </button>
                    {confirmRemove === product.id ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            void deleteProduct(product.id);
                            setConfirmRemove(null);
                            if (editingId === product.id) cancelEdit();
                          }}
                          className="rounded-full bg-[#b84a3c] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Confirm remove
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmRemove(null)}
                          className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink-muted"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmRemove(product.id)}
                        className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink-muted hover:border-[#b84a3c] hover:text-[#b84a3c]"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
