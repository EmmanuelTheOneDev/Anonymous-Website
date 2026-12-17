import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductContent } from "./product-content";

function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-4 w-48 rounded-full bg-sea-mist/40" />
      <div className="mt-4 h-12 w-2/3 rounded-2xl bg-sea-mist/30" />
      <div className="mt-3 h-20 w-full max-w-2xl rounded-2xl bg-sea-mist/20" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="h-96 rounded-2xl bg-sea-mist/25" />
        <div className="h-96 rounded-2xl bg-sea-mist/20" />
      </div>
    </div>
  );
}

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Suspense fallback={<ProductSkeleton />}>
          <ProductContent params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
