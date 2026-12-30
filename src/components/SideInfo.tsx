"use client";

import { motion, type Variants } from "motion/react";
import { Rough } from "./Rough";
import { SwirlLink } from "./SwirlTransition";

const side: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  gone: { opacity: 0, y: -6, transition: { duration: 0.2 } },
};
const column = `absolute top-[60px] flex w-[44%] flex-col gap-2 min-[380px]:gap-4 text-center font-hand md:top-[15%] md:w-[clamp(170px,20vw,270px)] md:gap-[5vh] [@media(max-height:500px)_and_(orientation:landscape)]:top-[62px] [@media(max-height:500px)_and_(orientation:landscape)]:gap-2`;
const drawing = `mx-auto block w-[clamp(48px,9.5vh,84px)] overflow-visible md:w-[clamp(96px,10vw,150px)] [@media(max-height:500px)_and_(orientation:landscape)]:w-[60px]`;
const heading = "mt-1.5 block text-[clamp(1.2rem,2.1vw,1.9rem)] leading-none";
const detail = `mt-1 block text-balance text-[0.85rem] min-[380px]:text-[clamp(0.95rem,1.35vw,1.25rem)] leading-[1.1] [@media(max-height:500px)_and_(orientation:landscape)]:text-[0.85rem]`;
const more = `mt-1.5 inline-block text-[0.85rem] min-[380px]:text-[clamp(0.95rem,1.35vw,1.25rem)] leading-tight text-[#80512f] underline decoration-wavy decoration-1 underline-offset-4 transition-transform duration-200 group-hover:-rotate-2 group-hover:scale-110 [@media(max-height:500px)_and_(orientation:landscape)]:text-[0.85rem]`;

function GradCap() {
  return (
    <svg viewBox="0 0 160 110" className={drawing} aria-hidden="true">
      <Rough draw={0.3} seed={401} d="M42 54 L42 84 C60 98 100 98 118 84 L118 54" fill="#fffdf8" />
      <Rough draw={0} seed={402} d="M80 16 L152 46 L80 74 L8 46Z" fill="#231f1c" />
      <Rough
        draw={0.6}
        seed={403}
        d="M80 45 C110 47 132 54 138 62 L138 88"
        stroke="#8a5a37"
        strokeWidth={4}
      />
      <Rough draw={0.9} seed={404} d="M138 86 L130 104 L146 104Z" stroke="#80512f" fill="#80512f" />
    </svg>
  );
}

function HongKong() {
  return (
    <svg viewBox="0 0 160 110" className={drawing} aria-hidden="true">
      <Rough
        draw={0}
        seed={411}
        d="M2 60 C20 34 34 40 46 26 C62 10 78 34 92 28 C112 16 134 40 158 56"
        strokeWidth={2.5}
      />
      <Rough draw={0.2} seed={412} d="M16 88 L16 52 L32 52 L32 88Z" fill="#fffdf8" />
      <Rough draw={0.3} seed={413} d="M38 88 L38 38 L49 22 L60 34 L60 88Z" fill="#fffdf8" />
      <Rough draw={0.6} seed={414} d="M38 60 L60 34 M38 60 L60 86 M38 38 L60 60" strokeWidth={2} />
      <Rough draw={0.4} seed={415} d="M68 88 L68 56 L84 56 L84 88Z" fill="#8a5a37" />
      <Rough
        draw={0.5}
        seed={416}
        d="M92 88 L94 32 L98 26 L99 10 L102 20 L105 10 L106 26 L110 32 L112 88Z"
        fill="#231f1c"
      />
      <Rough draw={0.6} seed={417} d="M120 88 L120 46 L138 46 L138 88Z" fill="#fffdf8" />
      <Rough
        draw={0.8}
        seed={418}
        d="M125 55 L133 55 M125 64 L133 64 M125 73 L133 73 M20 62 L28 62 M20 71 L28 71"
        strokeWidth={2}
      />
      <Rough draw={0.9} seed={419} d="M2 90 C30 86 60 93 90 89 C120 86 140 92 158 89" />
      <Rough
        draw={1.1}
        seed={420}
        d="M4 104 C14 100 22 107 32 103 M84 103 C98 99 110 107 124 102"
        strokeWidth={2.5}
      />
      <Rough draw={1} seed={421} d="M56 98 L55 74 C66 78 72 88 73 98Z" fill="#80512f" strokeWidth={2.5} />
      <Rough draw={1} seed={422} d="M52 98 L52 82 C44 86 40 92 38 98Z" fill="#8a5a37" strokeWidth={2.5} />
      <Rough draw={1.2} seed={423} d="M34 100 L78 99 L70 109 L42 109Z" fill="#231f1c" strokeWidth={2.5} />
    </svg>
  );
}

function Bamboo() {
  return (
    <svg viewBox="0 0 160 110" className={drawing} aria-hidden="true">
      <Rough draw={0.1} seed={431} d="M46 106 L49 8 L63 9 L61 106Z" fill="#fffdf8" />
      <Rough draw={0.3} seed={432} d="M78 106 L80 26 L94 27 L93 106Z" fill="#8a5a37" />
      <Rough draw={0.5} seed={433} d="M110 106 L111 46 L123 46 L123 106Z" fill="#fffdf8" />
      <Rough
        draw={0.6}
        seed={434}
        d="M46 40 L64 41 M45 73 L64 74 M78 56 L96 57 M77 83 L95 84 M109 76 L125 76"
      />
      <Rough
        draw={0.8}
        seed={435}
        d="M63 38 C74 22 92 12 108 12 C102 26 82 38 63 38Z"
        fill="#231f1c"
        strokeWidth={2.5}
      />
      <Rough
        draw={0.9}
        seed={436}
        d="M47 71 C34 60 20 56 8 60 C16 72 32 76 47 71Z"
        fill="#231f1c"
        strokeWidth={2.5}
      />
      <Rough
        draw={1}
        seed={437}
        d="M123 73 C132 60 144 54 154 56 C150 68 138 76 123 73Z"
        fill="#231f1c"
        strokeWidth={2.5}
      />
      <Rough draw={1.1} seed={438} d="M30 107 C62 104 100 109 138 106" />
    </svg>
  );
}

function Magnifier() {
  return (
    <svg viewBox="0 0 160 110" className={drawing} aria-hidden="true">
      <Rough draw={0.1} seed={441} d="M100 66 L134 98 L126 106 L92 74Z" fill="#8a5a37" />
      <Rough
        draw={0.3}
        seed={442}
        d="M72 8 C94 8 110 24 110 45 C110 66 94 82 72 82 C50 82 34 66 34 45 C34 24 50 8 72 8Z"
        fill="#fffdf8"
      />
      <Rough
        draw={0.7}
        seed={443}
        d="M52 40 L92 39 L92 63 L52 64Z M64 39 L64 30 L80 30 L80 39 M52 50 L92 50"
        strokeWidth={3}
      />
      <Rough draw={1} seed={444} d="M22 18 L12 10 M18 34 L6 33" strokeWidth={3} />
    </svg>
  );
}

/** Who he is, sketched on either side of him when "about me" is open. */
export function SideInfo() {
  return (
    <motion.div id="about-jan" initial="hidden" animate="shown" exit="gone">
      <motion.div variants={side} className={`${column} left-[4%] md:left-[7%]`}>
        <SwirlLink href="/experience" className="group block rounded-2xl">
          <Bamboo />
          <span className={`${heading} md:text-[clamp(1.5rem,2.9vw,2.7rem)]`}>CBAMBOO</span>
          <span className={detail}>first hire and GTM lead</span>
          <span className={detail}>$7.8M pipeline, $300K ARR</span>
          <span className={more}>my experience</span>
        </SwirlLink>
        <SwirlLink href="/education" className="group block rounded-2xl">
          <GradCap />
          <span className={heading}>Carnegie Mellon</span>
          <span className={detail}>master&apos;s in Information Systems Management</span>
          <span className={detail}>graduating December 2027</span>
          <span className={more}>my education</span>
        </SwirlLink>
      </motion.div>
      <motion.div variants={side} className={`${column} right-[4%] md:right-[7%]`}>
        <SwirlLink href="/right-now" className="group block rounded-2xl">
          <Magnifier />
          <span className={heading}>right now</span>
          <span className={detail}>looking for a summer 2027 internship</span>
          <span className={more}>what I&apos;m up to</span>
        </SwirlLink>
        <div>
          <HongKong />
          <p className={heading}>from Hong Kong</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
