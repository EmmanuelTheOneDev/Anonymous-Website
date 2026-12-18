"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export function ExpandableGallery({
  images,
  title,
  blurUrls,
}: {
  images: string[];
  title: string;
  blurUrls?: string[];
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div className="rounded-2xl border border-line bg-white p-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative block h-72 w-full overflow-hidden rounded-xl sm:h-96"
        aria-expanded={open}
        aria-label={open ? "Close product gallery" : "Expand product gallery"}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={images[index]}
            initial={reduce ? false : { opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            <Image
              src={images[index]}
              alt={`${title} angle ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              placeholder="blur"
              blurDataURL={blurUrls?.[index]}
              quality={85}
            />
          </motion.div>
        </AnimatePresence>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">
          {open ? "Close gallery" : "Expand gallery"}
        </span>
      </button>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`View ${title} image ${i + 1}`}
            className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${i === index ? "border-copper" : "border-transparent hover:border-sea-mist"}`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
              placeholder="blur"
              blurDataURL={blurUrls?.[i]}
              quality={75}
            />
          </button>
        ))}
      </div>
      {open ? (
        <p className="mt-3 text-xs text-ink-muted">
          Use the thumbnails to compare angles and detail views. Keyboard users can Tab to each thumbnail and press Enter.
        </p>
      ) : null}
    </div>
  );
}
