"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, type Variants } from "motion/react";
import type { Dictionary } from "@/i18n";
import { EASE } from "@/lib/motion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/** Headline lines slide up from behind a mask. */
const lineReveal: Variants = {
  hidden: { y: "112%" },
  show: { y: "0%", transition: { duration: 1.05, ease: EASE } },
};

export function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative border-b border-line"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="shell flex min-h-svh flex-col pb-8 pt-28 md:pb-10 md:pt-36"
      >
        <motion.p
          variants={fadeUp}
          className="flex items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
        >
          <span className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="status-dot size-1.5 rounded-full bg-paper"
            />
            {dict.status}
          </span>
          <span className="hidden sm:inline">{dict.role}</span>
        </motion.p>

        <h1
          id="hero-title"
          aria-label={dict.titleFull}
          className="mt-8 text-[clamp(2.5rem,7.8vw,7.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-paper md:mt-12"
        >
          <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
            <motion.span variants={lineReveal} className="block">
              {dict.titleTop}
            </motion.span>
          </span>
          <span className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
            <motion.span variants={lineReveal} className="block text-muted">
              {dict.titleAccent}
            </motion.span>
          </span>
        </h1>

        <div className="mt-auto grid gap-10 pt-16 md:grid-cols-12 md:items-end md:gap-6 md:pt-24">
          <motion.p
            variants={fadeUp}
            className="max-w-md text-lg leading-relaxed text-muted md:col-span-7 md:text-xl"
          >
            {dict.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-3 md:col-span-5 md:justify-end"
          >
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 border border-paper bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-transparent hover:text-paper"
            >
              {dict.viewProjects}
              <ArrowDown
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-2 border border-line px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink"
            >
              {dict.contactMe}
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        <motion.a
          variants={fadeUp}
          href="#work"
          aria-label={dict.scrollLabel}
          className="mt-14 inline-flex items-center gap-4 self-start font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors duration-300 hover:text-paper md:mt-20"
        >
          <span>{dict.scroll}</span>
          <span
            aria-hidden="true"
            className="scroll-line relative block h-10 w-px overflow-hidden bg-line"
          />
        </motion.a>
      </motion.div>
    </section>
  );
}
