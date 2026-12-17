export type PublicConfig = {
  brandName: string;
  whatsappNumber: string;
  currency: "NGN";
};

export function getPublicConfig(env: Record<string, string | undefined>): PublicConfig {
  return {
    brandName: env.NEXT_PUBLIC_BRAND_NAME?.trim() || "Anonymous phones/gadgets",
    whatsappNumber: env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "+2348127934591",
    currency: "NGN",
  };
}
