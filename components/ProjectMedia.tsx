"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { ProjectImage } from "@/data/projects";
import { EASE } from "@/lib/motion";

type ProjectMediaProps = {
  image?: ProjectImage;
  alt: string;
  title: string;
  sizes: string;
};

/**
 * Project preview used on cards. Shows the real screenshot when one exists;
 * projects without a verified screenshot get a typographic cover instead.
 */
export function ProjectMedia({ image, alt, title, sizes }: ProjectMediaProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative aspect-[16/10] overflow-hidden border border-line bg-elevated transition-colors duration-500 group-hover:border-[#3d3d3d]"
    >
      {image ? (
        <motion.div
          className="size-full"
          initial={{ scale: 1.06 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.3, ease: EASE }}
        >
          <Image
            src={image.src}
            alt={alt || title}
            width={image.width}
            height={image.height}
            sizes={sizes}
            className="size-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </motion.div>
      ) : (
        <div className="flex size-full items-end p-6 md:p-9">
          <div>
            <span
              aria-hidden="true"
              className="mb-5 block h-px w-10 bg-muted/70 transition-all duration-500 group-hover:w-20 group-hover:bg-paper md:mb-6"
            />
            <p className="text-balance text-[clamp(1.9rem,4.2vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-paper/85 transition-colors duration-500 group-hover:text-paper">
              {title}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
