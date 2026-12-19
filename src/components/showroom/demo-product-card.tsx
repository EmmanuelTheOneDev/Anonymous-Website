"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { DemoProduct } from "@/lib/demo-products";
import { shortProductName } from "@/lib/product-display";

export const detailLinkClass =
  "inline-flex w-full items-center justify-center gap-2 rounded-full border border-petrol/25 px-5 py-2.5 text-sm font-semibold text-petrol transition-colors hover:border-petrol hover:bg-petrol hover:text-white";

export function DemoProductCard({ product, index }: { product: DemoProduct; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_36px_rgba(22,73,74,0.08)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(22,73,74,0.16)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
        <Image
          src={product.gallery[0] ?? product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          placeholder="blur"
          blurDataURL={product.galleryBlur?.[0] ?? product.imageBlur}
          loading="lazy"
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#132627]/45 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-petrol backdrop-blur">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-petrol">
          {shortProductName(product.name)}
        </h3>
        <p className="mt-1 text-base text-ink-muted">{product.condition}</p>
        <p className="mt-3 text-lg font-semibold text-copper">{product.priceLabel}</p>
        <div className="mt-auto pt-5">
          <Link href={`/products/${product.id}`} className={`${detailLinkClass} tap-target text-base`}>
            More details <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
