"use client";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link> & { variant?: "primary" | "secondary" };

export function MotionLink({ variant = "primary", className = "", ...props }: Props) {
  const reduce = useReducedMotion();
  const base =
    variant === "primary"
      ? "rounded-full bg-copper px-5 py-3 text-sm font-semibold text-white"
      : "rounded-full border border-white/35 px-5 py-3 text-sm font-semibold text-white";
  if (reduce) return <Link {...props} className={`${base} ${className}`} />;
  return (
    <motion.div whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.98 }} className="inline-block">
      <Link {...props} className={`${base} inline-block transition-colors ${className}`} />
    </motion.div>
  );
}
