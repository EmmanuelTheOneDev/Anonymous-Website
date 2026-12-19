"use client";
import { useCallback, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { PanInfo } from "motion/react";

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
  const [direction, setDirection] = useState(0);
  const reduce = useReducedMotion();

  const go = useCallback(
    (next: number) => {
      if (!images.length) return;
      const count = images.length;
      const wrapped = ((next % count) + count) % count;
      setDirection(next > index ? 1 : next < index ? -1 : 0);
      setIndex(wrapped);
    },
    [images.length, index],
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x;
    const velocity = info.velocity.x;
    if (swipe < -50 || velocity < -500) goNext();
    else if (swipe > 50 || velocity > 500) goPrev();
  };

  const hasMultiple = images.length > 1;

  return (
    <div className="rounded-2xl border border-line bg-white p-3">
      <div className="relative block h-72 w-full overflow-hidden rounded-xl sm:h-96">
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={images[index] ?? index}
            custom={direction}
            initial={reduce ? false : { opacity: 0, x: direction >= 0 ? 40 : -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: direction >= 0 ? -40 : 40 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 touch-pan-y"
            drag={hasMultiple && !reduce ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={onDragEnd}
          >
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative block h-full w-full"
              aria-expanded={open}
              aria-label={open ? "Close product gallery" : "Expand product gallery"}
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
                priority={index === 0}
              />
            </button>
          </motion.div>
        </AnimatePresence>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-petrol shadow-sm transition hover:bg-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-petrol shadow-sm transition hover:bg-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          </>
        )}

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
          <span className="rounded-full bg-black/65 px-3 py-1 text-sm text-white backdrop-blur">
            {index + 1} / {images.length}
          </span>
          <span className="rounded-full bg-black/65 px-3 py-1 text-sm text-white backdrop-blur">
            {open ? "Tap image to close" : hasMultiple ? "Swipe or tap to view" : "Tap to expand"}
          </span>
        </div>
      </div>

      {hasMultiple && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => go(i)}
              aria-label={`View ${title} image ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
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
      )}

      {open ? (
        <p className="mt-3 text-sm text-ink-muted">
          {hasMultiple
            ? "Swipe, use the arrows, or tap thumbnails to compare angles. Keyboard users can Tab to controls and press Enter."
            : "This is the only photo for this listing."}
        </p>
      ) : null}
    </div>
  );
}
