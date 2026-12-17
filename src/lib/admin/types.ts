export type ProductCategory = "Phone" | "Gadget";
export type PricingMode = "fixed" | "negotiable" | "price_on_request";
export type PublicationStatus = "draft" | "published";
export type AvailabilityStatus = "available" | "reserved" | "sold" | "unavailable";
export type ServiceRequestType = "swap" | "source" | "repair";
export type ServiceRequestStatus = "prepared" | "handoff_initiated" | "contacted" | "closed";

export type AdminProduct = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  condition: string;
  description: string;
  pricingMode: PricingMode;
  price: number | null;
  image: string;
  gallery: string[];
  publication: PublicationStatus;
  availability: AvailabilityStatus;
  createdAt: string;
};

export type AdminRequest = {
  id: string;
  type: ServiceRequestType;
  customerName: string;
  customerPhone: string;
  details: string;
  status: ServiceRequestStatus;
  whatsappUrl?: string;
  createdAt: string;
};

export type AdminInspection = {
  id: string;
  device: string;
  customerName: string;
  condition: string;
  outcome: string;
  notes: string;
  requestRef?: string;
  createdAt: string;
};

export type AdminTransaction = {
  id: string;
  productName: string;
  customerName: string;
  amount: number;
  method: string;
  status: "pending" | "completed" | "cancelled";
  createdAt: string;
};

export type AdminData = {
  products: AdminProduct[];
  requests: AdminRequest[];
  inspections: AdminInspection[];
  transactions: AdminTransaction[];
};
