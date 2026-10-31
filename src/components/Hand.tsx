"use client";

import * as m from "motion/react-m";
import { PlayingCard } from "./PlayingCard";

/**
 * The one orchestrated moment on the page: an A♠ K♠ hand is dealt in once.
 * Reduced-motion users get a plain fade (see MotionProvider).
 */
export function Hand() {
  return (
    <div
      className="relative mx-auto h-[140px] w-[172px] sm:h-[156px] sm:w-[192px]"
      aria-hidden="true"
    >
      <m.div
        className="absolute top-3 left-0 origin-bottom"
        initial={{ opacity: 0, x: 56, y: -36, rotate: 0 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: -10 }}
        transition={{ type: "spring", stiffness: 130, damping: 17, delay: 0.1 }}
      >
        <PlayingCard rank="A" suit="spade" />
      </m.div>
      <m.div
        className="absolute top-3 right-0 origin-bottom"
        initial={{ opacity: 0, x: 56, y: -36, rotate: 0 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 10 }}
        transition={{ type: "spring", stiffness: 130, damping: 17, delay: 0.28 }}
      >
        <PlayingCard rank="K" suit="spade" />
      </m.div>
    </div>
  );
}
