"use client";
import { motion, useReducedMotion } from "motion/react";

type Step = {
  title: string;
  text: string;
  icon: "message" | "reply" | "check" | "delivery";
};

const steps: Step[] = [
  {
    title: "Tell us what you need",
    text: "A phone, a gadget, a swap, a source or a repair. One short message is enough to start.",
    icon: "message",
  },
  {
    title: "We reply fast",
    text: "A real person picks it up and gets back to you quickly, whatever you need.",
    icon: "reply",
  },
  {
    title: "We check it properly",
    text: "Devices are inspected and values are agreed after a physical check. No guesswork.",
    icon: "check",
  },
  {
    title: "Collect or we deliver",
    text: "Payment and pickup or delivery are sorted directly with you. Simple from start to finish.",
    icon: "delivery",
  },
];

function StepIcon({ name }: { name: Step["icon"] }) {
  if (name === "message") {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-full w-full">
        <path d="M12 16a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v21a6 6 0 0 1-6 6H27L16 50V43a6 6 0 0 1-4-5.6V16Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <path d="M21 23h22M21 31h15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "reply") {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-full w-full">
        <rect x="10" y="14" width="44" height="30" rx="6" stroke="currentColor" strokeWidth="3" />
        <path d="M20 51 27 44" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="m25 30 5 5 10-11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-full w-full">
        <rect x="15" y="10" width="34" height="44" rx="7" stroke="currentColor" strokeWidth="3" />
        <rect x="24" y="7" width="16" height="7" rx="3" stroke="currentColor" strokeWidth="3" />
        <path d="m23 34 7 7 12-14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M8 20h29v20H8z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d="M37 27h10l8 8v5H37z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="19" cy="45" r="5" stroke="currentColor" strokeWidth="3" />
      <circle cx="45" cy="45" r="5" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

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
          <div className="relative flex h-[140px] items-center justify-center overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[#e5f0ed] via-white to-[#f2f6f5] text-petrol shadow-[0_12px_32px_rgba(22,73,74,0.12)] sm:h-[200px]">
            <div className="h-24 w-24 transition-transform duration-500 group-hover:scale-110">
              <StepIcon name={step.icon} />
            </div>
          </div>
          <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-petrol">
            {step.title}
          </h3>
          <p className="mt-2 text-base leading-7 text-ink-muted">{step.text}</p>
        </motion.div>
      ))}
    </div>
  );
}
