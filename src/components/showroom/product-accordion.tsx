"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { DemoProduct } from "@/lib/demo-products";

export function ProductAccordion({ items }: { items: DemoProduct[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce || items.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused, reduce, items.length]);

  return (
    <div
      className="flex h-[420px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-petrol shadow-[0_20px_60px_rgba(6,25,25,0.28)] lg:h-[560px] lg:flex-row"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {items.map((item, i) => {
        const isActive = i === active;
        return (
          <button
            key={item.id}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`group relative min-h-0 flex-1 overflow-hidden border-b border-white/10 text-left transition-[flex] duration-700 ease-out last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0 ${
              isActive ? "lg:flex-[4]" : "lg:flex-[1]"
            }`}
            aria-pressed={isActive}
            aria-label={`Show ${item.name}`}
          >
            <Image
              src={item.gallery[1] ?? item.gallery[0] ?? item.image}
              alt={item.name}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className={`object-cover transition-transform duration-700 ${isActive ? "scale-100" : "scale-105 group-hover:scale-100"}`}
              placeholder="blur"
              blurDataURL={
                item.galleryBlur?.[1] ?? item.galleryBlur?.[0] ?? item.imageBlur
              }
              quality={85}
            />
            <div
              className={`absolute inset-0 transition-colors duration-500 ${
                isActive
                  ? "bg-gradient-to-t from-[#132627]/90 via-[#132627]/25 to-transparent"
                  : "bg-[#132627]/55 group-hover:bg-[#132627]/35"
              }`}
            />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-sea-mist/90">
                {item.category}, {item.condition}
              </p>
              <h3
                className={`mt-2 font-[family-name:var(--font-display)] font-semibold text-white ${
                  isActive ? "text-2xl" : "text-base"
                }`}
              >
                {item.name}
              </h3>
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="mt-2 text-sm text-sea-mist">{item.priceLabel}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </button>
        );
      })}
    </div>
  );
}
