"use client";

import { motion } from "motion/react";
import { Rough } from "./Rough";

export function SpeechBubble({ children }: { children: string }) {
  return (
    <motion.div
      className="pointer-events-none absolute bottom-full left-1/2 mb-1 w-[clamp(210px,38vh,300px)]"
      style={{ x: "-50%", originX: 0.6, originY: 1 }}
      initial={{ opacity: 0, scale: 0.3, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.18 } }}
      transition={{ type: "spring", stiffness: 320, damping: 17 }}
    >
      <svg viewBox="0 0 300 150" className="block w-full overflow-visible" aria-hidden="true">
        <Rough
          seed={5}
          d="M40 14 C100 4 210 4 262 14 C296 22 296 96 264 106 C240 112 210 113 186 113 C186 126 192 136 200 146 C180 142 162 130 156 114 C110 115 70 114 40 108 C2 98 4 24 40 14Z"
          fill="#fffdf8"
          strokeWidth={3}
        />
      </svg>
      <p className="absolute inset-x-6 top-[8%] flex h-[64%] items-center justify-center text-center font-hand text-[clamp(1.35rem,3.7vh,1.9rem)] leading-[1.05]">
        {children}
      </p>
    </motion.div>
  );
}
