"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const steps = [
  {
    title: "Tell us what you need",
    text: "A phone, a gadget, a swap, a source or a repair. One short message is enough to start.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "We reply fast",
    text: "A real person picks it up and gets back to you quickly, whatever you need.",
    image: "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "We check it properly",
    text: "Devices are inspected and values are agreed after a physical check. No guesswork.",
    image: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Collect or we deliver",
    text: "Payment and pickup or delivery are sorted directly with you. Simple from start to finish.",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80",
  },
];

export function HowItWorks() {
  const reduce = useReducedMotion();
  return (
    <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="pointer-events-none absolute left-0 right-0 top-[132px] hidden h-px bg-gradient-to-r from-transparent via-sea-mist to-transparent lg:block" aria-hidden="true" />
      {steps.map((step, i) => (
        <motion.div
          key={step.title}
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="group relative"
        >
          <div className="relative h-[200px] overflow-hidden rounded-2xl border border-white/10 shadow-[0_12px_32px_rgba(22,73,74,0.12)]">
            <Image
              src={step.image}
              alt={step.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c2020]/70 to-transparent transition-opacity duration-300 group-hover:opacity-70" />
          </div>
          <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-petrol">
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-ink-muted">{step.text}</p>
        </motion.div>
      ))}
    </div>
  );
}
