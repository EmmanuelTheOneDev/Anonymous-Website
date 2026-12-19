import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { DemoProductCard } from "@/components/showroom/demo-product-card";
import { ExpandableGallery } from "@/components/showroom/expandable-gallery";
import { getPublicConfig } from "@/lib/config";
import { cleanProductName, shortProductName } from "@/lib/product-display";
import { getShowroomProducts } from "@/lib/showroom-products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { products, source } = await getShowroomProducts();
  const product = products.find((p) => p.id === slug);
  if (!product) notFound();

  const isDemo = source === "demo";
  const images = product.gallery.length ? [product.image, ...product.gallery] : [product.image];
  const blurUrls = isDemo && "galleryBlur" in product ? [product.imageBlur, ...product.galleryBlur] : undefined;
  const cfg = getPublicConfig(process.env);
  const wa = buildWhatsAppLink({
    phone: cfg.whatsappNumber,
    message: `Hello Anonymous phones/gadgets, I'm interested in ${shortProductName(product.name)}. Is it still available?`,
  });

  const similar = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <>
      <Reveal>
        <p className="text-base font-medium text-copper">{isDemo ? "Product preview" : "Available now"}</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-petrol">
          {shortProductName(product.name)}
        </h1>
        {shortProductName(product.name) !== cleanProductName(product.name) ? (
          <details className="mt-3 max-w-2xl text-base text-ink-muted">
            <summary className="cursor-pointer font-medium text-petrol">Full specification</summary>
            <p className="mt-2 leading-7">{cleanProductName(product.name)}</p>
          </details>
        ) : null}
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
            <p className="text-base text-ink-muted">Condition</p>
            <p className="mt-1 text-lg font-medium text-petrol">{product.condition}</p>
            <p className="mt-5 text-base text-ink-muted">Price</p>
            <p className="mt-1 text-xl font-semibold text-copper">{product.priceLabel}</p>

            {product.description ? (
              <div className="mt-6">
                <p className="text-base text-ink-muted">Description</p>
                <p className="mt-1 text-base leading-7 text-ink">{product.description}</p>
              </div>
            ) : null}

            <div className="mt-6 rounded-xl bg-paper-2 p-4 text-base leading-7 text-ink-muted">
              <p className="font-medium text-ink">Before you message us</p>
              <ul className="mt-2 space-y-1.5">
                <li>• Confirm availability and the final price on WhatsApp.</li>
                <li>• Ask for any extra photos or details you need.</li>
                <li>• You can inspect the device in person before paying.</li>
              </ul>
            </div>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="tap-target mt-5 rounded-full bg-[#1f7a5a] px-5 text-base font-semibold text-white">
              {isDemo ? "Ask about this sample" : "Ask about this item"}
            </a>
            {isDemo ? (
              <p className="mt-3 text-sm text-ink-muted">Sample preview only. No live stock is advertised here.</p>
            ) : null}
          </div>
        </Reveal>
      </div>

      {similar.length > 0 ? (
        <Reveal delay={0.15}>
          <section className="mt-14 border-t border-line pt-10" aria-labelledby="similar-products">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-base font-medium text-copper">More like this</p>
                <h2 id="similar-products" className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-petrol sm:text-3xl">
                  Similar products
                </h2>
              </div>
              <p className="text-base text-ink-muted">{similar.length} in {product.category.toLowerCase()}s</p>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {similar.map((item, i) => (
                <DemoProductCard key={item.id} product={item} index={i} />
              ))}
            </div>
          </section>
        </Reveal>
      ) : null}
    </>
  );
}