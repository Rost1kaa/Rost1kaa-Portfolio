"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUpItem, staggerContainer } from "@/lib/motion";

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Delay before the first child, in seconds. */
  delay?: number;
  /** Gap between children, in seconds. */
  stagger?: number;
  amount?: number;
};

/** Wraps children that use <StaggerItem> and reveals them one by one. */
export function Stagger({
  children,
  className,
  delay = 0,
  stagger = 0.08,
  amount = 0.15,
}: StaggerProps) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount, margin: "0px 0px -6% 0px" }}
    >
      {children}
    </motion.div>
  );
}

/** One child of a <Stagger> group. */
export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUpItem}>
      {children}
    </motion.div>
  );
}
