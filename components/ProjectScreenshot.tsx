"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE } from "@/lib/motion";

type ProjectScreenshotProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sizes: string;
  /** Load immediately (used for the cover image on a details page). */
  eager?: boolean;
};

/** A framed, full-width real screenshot that fades in when it enters view. */
export function ProjectScreenshot({
  src,
  width,
  height,
  alt,
  sizes,
  eager = false,
}: ProjectScreenshotProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative aspect-[16/10] overflow-hidden border border-line bg-elevated"
    >
      <motion.div
        className="size-full"
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className="size-full object-cover"
        />
      </motion.div>
    </motion.figure>
  );
}
