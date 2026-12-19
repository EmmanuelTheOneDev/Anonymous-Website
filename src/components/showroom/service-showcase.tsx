"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

type Service = {
  title: string;
  line: string;
  href: string;
  image: string;
  span: string;
};

const services: Service[] = [
  {
    title: "Phones",
    line: "Available now",
    href: "/phones",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80",
    span: "col-span-1 sm:col-span-2 lg:col-span-2",
  },
  {
    title: "Gadgets",
    line: "Laptops, watches and more",
    href: "/gadgets",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=80",
    span: "col-span-1 sm:col-span-2 lg:col-span-2",
  },
  {
    title: "Swap",
    line: "Trade your current phone",
    href: "/swap-your-phone",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80",
    span: "col-span-1 sm:col-span-2 lg:col-span-2",
  },
  {
    title: "Source",
    line: "We find the exact device",
    href: "/source-a-gadget",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    span: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    title: "Repairs",
    line: "Faults checked and fixed",
    href: "/fix-my-device",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80",
    span: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
];

export function ServiceShowcase() {
  const reduce = useReducedMotion();
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {services.map((s, i) => (
        <motion.div
          key={s.href}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          className={s.span}
        >
          <Link
            href={s.href}
            className="group relative flex h-[240px] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 shadow-[0_14px_36px_rgba(22,73,74,0.14)] transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(22,73,74,0.24)] lg:h-[320px]"
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.09]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c2020]/95 via-[#0c2020]/35 to-[#0c2020]/10 transition-opacity duration-300 group-hover:opacity-80" />
            <div className="relative p-5 sm:p-6">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm text-sea-mist/90">{s.line}</p>
                </div>
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:translate-x-1 group-hover:border-copper group-hover:bg-copper"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
