"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface FadeInChapterProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  immediate?: boolean;
}

export function FadeInChapter({
  children,
  className,
  delay = 0,
  yOffset = 16,
  immediate = false,
}: FadeInChapterProps) {
  const clampedOffset = Math.min(20, Math.max(12, yOffset));

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y: clampedOffset }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.48,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: clampedOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
