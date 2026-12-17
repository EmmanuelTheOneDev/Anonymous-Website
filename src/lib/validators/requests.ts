import { z } from "zod";

const phoneSchema = z.string().trim().min(7, "Phone number is required").max(20);

export const swapRequestSchema = z.object({
  customerName: z.string().trim().min(2, "Name is required"),
  customerPhone: phoneSchema,
  currentDevice: z.string().trim().min(2, "Current device is required"),
  desiredDevice: z.string().trim().optional().or(z.literal("")),
  condition: z.string().trim().min(2, "Condition is required"),
  knownFaults: z.string().trim().min(1, "Known faults is required"),
  disclosedAllFaults: z.literal(true, {
    message: "You must confirm you disclosed known faults/issues",
  }),
  notes: z.string().trim().optional().or(z.literal("")),
});

export const sourceRequestSchema = z.object({
  customerName: z.string().trim().min(2, "Name is required"),
  customerPhone: phoneSchema,
  itemNeeded: z.string().trim().min(2, "Item needed is required"),
  specs: z.string().trim().optional().or(z.literal("")),
  budgetNaira: z.coerce.number().int().positive().optional(),
  notes: z.string().trim().optional().or(z.literal("")),
});

export const repairRequestSchema = z.object({
  customerName: z.string().trim().min(2, "Name is required"),
  customerPhone: phoneSchema,
  device: z.string().trim().min(2, "Device is required"),
  issue: z.string().trim().min(3, "Issue description is required"),
  notes: z.string().trim().optional().or(z.literal("")),
});

export type SwapRequestInput = z.infer<typeof swapRequestSchema>;
export type SourceRequestInput = z.infer<typeof sourceRequestSchema>;
export type RepairRequestInput = z.infer<typeof repairRequestSchema>;
