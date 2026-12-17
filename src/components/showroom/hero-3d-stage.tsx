"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useSyncExternalStore } from "react";

const HeroPhone3D = dynamic(() => import("@/components/three/hero-phone-3d").then((m) => m.HeroPhone3D), {
  ssr: false,
  loading: () => (
    <div className="flex h-[440px] w-full items-center justify-center sm:h-[560px]">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-sea-mist/50 border-t-copper" aria-label="Loading" />
    </div>
  ),
});

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduce(onChange: () => void) {
  const query = window.matchMedia(REDUCE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReduceSnapshot() {
  return window.matchMedia(REDUCE_QUERY).matches;
}

function getReduceServerSnapshot() {
  return false;
}

let cachedWebgl: boolean | null = null;
function getWebglSnapshot() {
  if (cachedWebgl !== null) return cachedWebgl;
  try {
    const canvas = document.createElement("canvas");
    cachedWebgl = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    cachedWebgl = false;
  }
  return cachedWebgl;
}

function getWebglServerSnapshot() {
  return null;
}

function subscribeNoop() {
  return () => {};
}

export function Hero3DStage() {
  const reduce = useSyncExternalStore(subscribeReduce, getReduceSnapshot, getReduceServerSnapshot);
  const supported = useSyncExternalStore(subscribeNoop, getWebglSnapshot, getWebglServerSnapshot);

  if (reduce || supported === false) {
    return (
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-8 rounded-[3rem] bg-copper/20 blur-3xl" aria-hidden="true" />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
            alt="Phones and gadgets on a desk"
            width={1200}
            height={1500}
            className="h-auto w-full object-cover"
            loading="eager"
            preload
          />
        </div>
      </div>
    );
  }

  if (supported === null) {
    return (
      <div className="flex h-[440px] w-full items-center justify-center sm:h-[560px]">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-sea-mist/50 border-t-copper" aria-label="Loading" />
      </div>
    );
  }

  return <HeroPhone3D />;
}
