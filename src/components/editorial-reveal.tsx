"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";

type EditorialRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function EditorialReveal({
  children,
  className,
  delay = 0,
}: EditorialRevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
