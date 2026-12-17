export type PublicationStatus = "draft" | "published";
export type AvailabilityStatus = "available" | "reserved" | "sold" | "unavailable";
export type PricingMode = "fixed" | "negotiable" | "price_on_request";

export type ProductVisibilityInput = {
  publication_status: PublicationStatus;
  availability_status: AvailabilityStatus;
};

export function isPublicProduct(product: ProductVisibilityInput): boolean {
  return product.publication_status === "published" && product.availability_status === "available";
}

export function formatNaira(amountKoboOrNaira: number): string {
  // Prices are stored as whole-naira amounts for V1 (no kobo input in admin).
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amountKoboOrNaira);
}

export function formatProductPrice(input: {
  pricing_mode: PricingMode;
  price_amount: number | null;
}): string {
  if (input.pricing_mode === "price_on_request") return "Price on request";
  if (input.pricing_mode === "negotiable") {
    if (input.price_amount == null) return "Negotiable";
    return `${formatNaira(input.price_amount)} (Negotiable)`;
  }
  // fixed
  if (input.price_amount == null) {
    throw new Error("Fixed price products require a price amount");
  }
  return formatNaira(input.price_amount);
}
