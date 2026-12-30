"use client";

import { motion } from "motion/react";
import { Rough } from "./Rough";

/** Top-left label that shows and hides the doodles about Jan. */
export function AboutButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className="absolute left-3 top-3 z-20 cursor-pointer rounded-xl px-3 py-2.5 font-hand text-2xl leading-none md:left-7 md:top-6 md:text-3xl [@media(max-height:500px)_and_(orientation:landscape)]:top-0.5 [@media(max-height:500px)_and_(orientation:landscape)]:text-2xl"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      whileHover={{ rotate: -3, scale: 1.05, transition: { duration: 0.2 } }}
    >
      about me
      <svg
        viewBox="0 0 120 10"
        className="absolute inset-x-3 bottom-0 w-[calc(100%-1.5rem)] overflow-visible"
        aria-hidden="true"
      >
        <Rough
          seed={541}
          d="M2 5 C34 1 80 9 118 3"
          strokeWidth={open ? 5 : 2.5}
          stroke={open ? "#80512f" : "#231f1c"}
        />
      </svg>
    </motion.button>
  );
}
