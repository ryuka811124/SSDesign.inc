"use client";

import { MotionConfig, motion } from "framer-motion";

/**
 * One entrance movement. It moves position only and never hides content,
 * so text and image are readable before JavaScript has loaded.
 */
export function SlideIn({
  x = 0,
  y = 0,
  delay = 0,
  className,
  children,
}: {
  x?: number;
  y?: number;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ x, y }}
        animate={{ x: 0, y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 0.8, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
