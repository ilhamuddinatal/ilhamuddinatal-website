"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`min-w-0 max-w-full ${className ?? ""}`}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
      <span className="text-gradient">{children}</span>
    </h2>
  );
}

export function PageShell({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <main className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-32 sm:px-8">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-96" aria-hidden />
      <Reveal>
        <h1 className="relative text-4xl font-extrabold tracking-tight sm:text-5xl">
          <span className="text-gradient">{title}</span>
        </h1>
        {intro && <p className="relative mt-4 max-w-2xl leading-relaxed text-soft">{intro}</p>}
      </Reveal>
      <div className="relative mt-12">{children}</div>
    </main>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="glass rounded-3xl p-10 text-center">
      <p className="text-xl font-bold">{title}</p>
      <p className="mx-auto mt-3 max-w-xl leading-relaxed text-soft">{text}</p>
    </div>
  );
}
