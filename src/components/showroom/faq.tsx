"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SHOP_ADDRESS } from "@/lib/site";

const faqs = [
  {
    q: "Do I need to pay online?",
    a: "No. Prices and payment are agreed directly with us. There is no online checkout or card step on this site.",
  },
  {
    q: "How fast will I get a response?",
    a: "We aim to reply quickly to every enquiry, whether buying, swapping, sourcing or repairs. Send the details and a real person will pick it up.",
  },
  {
    q: "How does a swap work?",
    a: "Tell us your current device and what you want. We agree the final swap value after a physical inspection, so there is no automated pricing.",
  },
  {
    q: "Can you find a device that isn't listed?",
    a: "Yes. Share the model, specs and your budget and we will check what we can source for you.",
  },
  {
    q: "How do repairs work?",
    a: "Describe the fault and we will coordinate diagnosis and repair with trusted technicians, keeping you updated along the way.",
  },
  {
    q: "Where are you located?",
    a: `${SHOP_ADDRESS}. Pickup and delivery arrangements are agreed with you directly.`,
  },
  {
    q: "Are the listed devices actually available?",
    a: "We only show devices that are available. Stock changes quickly, so confirm with us before you travel.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-petrol sm:text-4xl">
          Questions? Answered.
        </h2>
        <p className="mt-4 max-w-sm text-sm leading-7 text-ink-muted">
          The things people ask us most. If yours is not here, just ask and we will reply fast.
        </p>
      </div>
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className={`text-base font-medium transition-colors ${isOpen ? "text-petrol" : "text-ink"}`}>
                  {item.q}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen ? "rotate-45 border-copper bg-copper text-white" : "border-line text-petrol"
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="answer"
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pr-12 text-sm leading-7 text-ink-muted">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
