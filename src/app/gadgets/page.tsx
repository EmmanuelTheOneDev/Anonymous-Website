import { DemoProductCard } from "@/components/showroom/demo-product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import Link from "next/link";
import { getShowroomProducts } from "@/lib/showroom-products";

export default async function GadgetsPage() {
  const { products, source } = await getShowroomProducts();
  const gadgets = products.filter((p) => p.category === "Gadget");

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="text-sm font-medium text-copper">Gadgets</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-petrol">
          Gadgets available now
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-muted">
          Laptops, watches, cameras, accessories and more. If you do not see what you want, we will get it for you.
        </p>

        <div className="mt-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            {source === "demo" ? "Preview of a listed gadget" : "Available gadgets"}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gadgets.map((p, i) => (
              <DemoProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-white p-6 text-sm text-ink-muted">
          <p className="font-medium text-petrol">The good stuff, all in one place.</p>
          <p className="mt-2">
            Laptops, watches, cameras and more, each with clear photos, an honest condition report and a price you can see upfront.
          </p>
          <Link href="/source-a-gadget" className="mt-4 inline-block text-copper underline">
            Do not see it here? We will get it for you.
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
