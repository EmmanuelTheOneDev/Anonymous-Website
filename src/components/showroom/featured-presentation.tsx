"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { DemoProduct } from "@/lib/demo-products";
import { shortProductName } from "@/lib/product-display";

export function FeaturedPresentation({ items }: { items: DemoProduct[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const product = items[index];

  useEffect(() => {
    if (paused || reduce || items.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused, reduce, items.length]);

  if (items.length === 0) return null;

  const go = (dir: number) => setIndex((i) => (i + dir + items.length) % items.length);

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-line bg-petrol shadow-[0_24px_70px_rgba(22,73,74,0.22)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative h-[380px] sm:h-[460px] lg:h-[540px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            initial={reduce ? false : { opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -60 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 75vw"
              className="object-cover"
              loading={index === 0 ? "eager" : "lazy"}
              preload={index === 0}
              placeholder="blur"
              blurDataURL={product.imageBlur}
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c2020]/95 via-[#0c2020]/70 to-[#0c2020]/10" />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-end p-6 sm:p-10 lg:p-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={product.id}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-lg"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sea-mist">
                {product.category}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-serif)] text-4xl leading-none text-white sm:text-5xl lg:text-6xl">
                {shortProductName(product.name)}
              </h3>
              <p className="mt-4 text-lg font-semibold text-sea-mist">{product.priceLabel}</p>
              <p className="mt-2 text-sm text-sea-mist/90">{product.condition}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute right-4 top-4 z-20 flex gap-2 sm:right-6 sm:top-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous product"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur transition-colors hover:bg-white/15"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next product"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur transition-colors hover:bg-white/15"
          >
            →
          </button>
        </div>

        <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 sm:bottom-6 sm:right-6" aria-hidden="true">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${item.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-7 bg-copper" : "w-1.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-5 sm:px-10">
        <p className="text-sm text-sea-mist/90">
          Phones and gadgets, one after another. Tap through to see what is here today.
        </p>
        <Link
          href="/phones"
          className="tap-target gap-2 rounded-full bg-white/10 px-5 text-base font-semibold text-white transition-colors hover:bg-white/20"
        >
          See everything <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
