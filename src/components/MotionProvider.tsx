"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * - LazyMotion + domAnimation: ships only the animation features this site
 *   uses (springs, enter/exit), which keeps the JS small on low-end phones.
 *   Components must use `m.*` (not `motion.*`); `strict` enforces that.
 * - reducedMotion="user": every animation respects the visitor's
 *   prefers-reduced-motion setting.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
