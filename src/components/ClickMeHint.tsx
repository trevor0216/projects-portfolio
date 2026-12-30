"use client";

import { motion } from "motion/react";
import { Rough } from "./Rough";

export function ClickMeHint() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-[92%] top-[22%] w-[76px] md:w-[clamp(84px,14vh,120px)]"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.15 } }}
    >
      <motion.div
        animate={{ rotate: [-4, 4, -4], x: [0, -5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="block whitespace-nowrap text-center font-hand text-[1.25rem] md:pl-3 md:text-[clamp(1.4rem,3.4vh,1.8rem)] leading-[0.95]">
          click my
          <br />
          stomach
        </span>
        <svg viewBox="0 0 110 60" className="block w-full overflow-visible">
          <Rough seed={3} d="M88 6 C88 36 54 48 14 40" strokeWidth={3} />
          <Rough seed={4} d="M30 26 L12 40 L32 53" strokeWidth={3} />
        </svg>
      </motion.div>
    </motion.div>
  );
}
