import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { ExpandableGallery } from "@/components/showroom/expandable-gallery";
import { getPublicConfig } from "@/lib/config";
import { getShowroomProducts } from "@/lib/showroom-products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { products, source } = await getShowroomProducts();
  const product = products.find((p) => p.id === slug);
  if (!product) notFound();

  const isDemo = source === "demo";
  const images = product.gallery.length ? product.gallery : [product.image];
  const blurUrls = isDemo && "galleryBlur" in product ? product.galleryBlur : undefined;
  const cfg = getPublicConfig(process.env);
  const wa = buildWhatsAppLink({
    phone: cfg.whatsappNumber,
    message: `Hello Anonymous phones/gadgets, I'm interested in ${product.name}. Is it still available?`,
  });

  return (
    <>
      <Reveal>
        <p className="text-sm font-medium text-copper">{isDemo ? "Product preview" : "Available now"}</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-petrol">
          {product.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-muted">
          {isDemo
            ? "This is a visual preview for layout review, not live stock. Real listings come from the admin dashboard and only published, available items appear publicly."
            : "Published and available in the showroom. WhatsApp opens with a draft you can review before sending."}
        </p>
      </Reveal>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal delay={0.05}>
          <ExpandableGallery images={images} title={product.name} blurUrls={blurUrls} />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <p className="text-sm text-ink-muted">Condition</p>
            <p className="mt-1 font-medium text-petrol">{product.condition}</p>
            <p className="mt-5 text-sm text-ink-muted">Price</p>
            <p className="mt-1 text-xl font-semibold text-copper">{product.priceLabel}</p>
            <div className="mt-6 rounded-xl bg-paper-2 p-4 text-sm leading-6 text-ink-muted">
              <p className="font-medium text-ink">What happens next?</p>
              <p className="mt-1">WhatsApp opens with a prepared draft. Review it and press Send. Attach photos inside WhatsApp if needed.</p>
            </div>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-full bg-[#1f7a5a] px-5 py-3 text-sm font-semibold text-white">
              {isDemo ? "Ask about this sample" : "Ask about this item"}
            </a>
            {isDemo ? (
              <p className="mt-3 text-xs text-ink-muted">Sample preview only. No live stock is advertised here.</p>
            ) : null}
          </div>
        </Reveal>
      </div>
    </>
  );
}
