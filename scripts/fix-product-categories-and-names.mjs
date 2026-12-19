import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

const env = new Map();
for (const line of readFileSync(new URL("../.env.local", import.meta.url), "utf8").split(/\r?\n/)) {
  const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (match) env.set(match[1], match[2].replace(/^["']|["']$/g, ""));
}

const url = env.get("NEXT_PUBLIC_SUPABASE_URL");
const serviceKey = env.get("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !serviceKey) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const { data: categories, error: categoryError } = await supabase
  .from("categories")
  .select("id,slug")
  .in("slug", ["phone", "gadget"]);
if (categoryError) throw categoryError;

const phoneId = categories?.find((category) => category.slug === "phone")?.id;
const gadgetId = categories?.find((category) => category.slug === "gadget")?.id;
if (!phoneId || !gadgetId) throw new Error("Phone or Gadget category is missing.");

const updates = [
  {
    filter: { slug: "iphone-17-air" },
    values: {
      name: "iPhone 17 Air",
      category_id: phoneId,
    },
  },
  {
    filter: { slug: "dell-latitude-7410-2-in-1-10th-gen-intel-core-i7-16gb-ram-256gb-ssd-14-inches-screen-screen-touch-windows-11-pro-uk-used" },
    values: {
      name: "Dell Latitude 7410 2-in-1 · i7 · 16GB · 256GB",
      category_id: gadgetId,
      description: "10th Gen Intel Core i7, 16GB RAM, 256GB SSD, 14-inch touch screen, Windows 11 Pro. UK used and checked before listing.",
    },
  },
];

for (const update of updates) {
  const { error } = await supabase.from("products").update(update.values).match(update.filter);
  if (error) throw error;
}

console.log("Applied product category/name corrections.");
