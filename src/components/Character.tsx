"use client";

import { motion, type Variants } from "motion/react";
import { Rough } from "./Rough";

export type Pose = "walk" | "wave" | "idle" | "push";

/**
 * Jan, as separately moving body parts. To use different art, keep the
 * `pose` prop and the 320 x 460 viewBox, and replace what's inside.
 */
const INK = "#231f1c";
const SKIN = "#f3d3b1";
const SHIRT = "#fffdf8";

const loop = (duration: number) => ({
  duration,
  repeat: Infinity,
  ease: "easeInOut" as const,
});
const STRIDE = 0.76;
const settle = { type: "spring" as const, stiffness: 160, damping: 16 };

const swing = (deg: number): Variants => ({
  walk: { rotate: [deg, -deg, deg], transition: loop(STRIDE) },
  wave: { rotate: 0, transition: settle },
  idle: { rotate: 0, transition: settle },
  push: { rotate: 0, transition: settle },
});

const whole: Variants = {
  walk: {
    y: [0, -9, 0],
    rotate: [-1.5, 1.5, -1.5],
    scaleX: 1,
    scaleY: 1,
    transition: { y: loop(STRIDE / 2), rotate: loop(STRIDE) },
  },
  wave: { y: 0, rotate: 0, scaleX: 1, scaleY: 1, transition: settle },
  idle: { y: 0, rotate: 0, scaleX: 1, scaleY: 1, transition: settle },
  push: {
    y: 0,
    rotate: [0, 5, 5, 3],
    scaleX: [1, 1.12, 1.12, 0.96, 1],
    scaleY: [1, 0.84, 0.84, 1.07, 1],
    transition: { duration: 0.75, ease: "easeInOut" },
  },
};

const breathe: Variants = {
  walk: { scaleY: 1, scaleX: 1 },
  wave: { scaleY: [1, 1.018, 1], scaleX: [1, 1.012, 1], transition: loop(3) },
  idle: { scaleY: [1, 1.018, 1], scaleX: [1, 1.012, 1], transition: loop(3) },
  push: { scaleY: 1, scaleX: 1 },
};

const headBob: Variants = {
  walk: { y: [0, 3, 0], rotate: 0, transition: loop(STRIDE / 2) },
  wave: { y: 0, rotate: [0, -4, 0], transition: loop(1.6) },
  idle: { y: [0, -2.5, 0], rotate: 0, transition: loop(3) },
  push: { y: 5, rotate: 4, transition: { duration: 0.25 } },
};

const farArm: Variants = {
  walk: { rotate: [16, -16, 16], transition: loop(STRIDE) },
  wave: {
    rotate: [0, -118, -96, -122, -96, -118, 0],
    transition: { duration: 2, ease: "easeInOut" },
  },
  idle: { rotate: 0, transition: settle },
  push: { rotate: -22, transition: settle },
};

const nearArm: Variants = {
  walk: { rotate: [-18, 18, -18], transition: loop(STRIDE) },
  wave: { rotate: 0, transition: settle },
  idle: { rotate: [0, 1.5, 0], transition: loop(3) },
  push: { rotate: -14, transition: settle },
};

function Leg({ seed }: { seed: number }) {
  return (
    <>
      <Rough seed={seed} d="M104 372 L104 424 L146 424 L150 372Z" fill={SKIN} />
      <Rough seed={seed + 1} d="M103 408 L103 430 L147 430 L147 408Z" fill={SHIRT} strokeWidth={3} />
      <Rough
        seed={seed + 2}
        d="M100 424 C94 434 93 446 99 450 L166 450 C176 448 175 435 163 431 C154 428 149 426 146 422 Z"
        fill={SHIRT}
      />
      <Rough seed={seed + 3} d="M98 443 L171 443" strokeWidth={2.5} />
      <Rough seed={seed + 4} d="M86 334 L88 388 C108 394 138 394 158 388 L166 334Z" fill={INK} />
    </>
  );
}

/** Every couple of seconds something moves in there. */
const RUMBLE = { duration: 0.75, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" as const };

type CharacterProps = {
  pose: Pose;
  /** A worried mouth and a bead of sweat. */
  uneasy?: boolean;
  /** A wobbling belly. */
  rumbling?: boolean;
};

export function Character({ pose, uneasy = false, rumbling = false }: CharacterProps) {
  return (
    <motion.svg
      viewBox="0 0 320 460"
      className="block h-full w-full overflow-visible"
      aria-hidden="true"
      initial={false}
      animate={pose}
    >
      <motion.g variants={whole} style={{ originX: 0.5, originY: 1 }}>
        <motion.g id="arm-far" variants={farArm} style={{ originX: 0.15, originY: 0.1 }}>
          <Rough
            seed={11}
            d="M246 228 C262 246 270 262 272 278 C276 294 296 292 296 276 C295 252 284 232 268 214Z"
            fill={SKIN}
          />
          <Rough
            seed={12}
            d="M222 182 C250 184 272 202 282 226 L250 244 C240 230 230 218 220 212Z"
            fill={SHIRT}
          />
        </motion.g>

        <g transform="translate(72 0)">
          <motion.g id="leg-far" variants={swing(-27)} style={{ originX: 0.5, originY: 0.08 }}>
            <Leg seed={21} />
          </motion.g>
        </g>
        <motion.g id="leg-near" variants={swing(27)} style={{ originX: 0.5, originY: 0.08 }}>
          <Leg seed={31} />
        </motion.g>

        <motion.g id="body" variants={breathe} style={{ originX: 0.5, originY: 1 }}>
          <motion.g
            style={{ originX: 0.5, originY: 0.7 }}
            animate={
              rumbling
                ? { rotate: [0, -2.2, 2.2, -1.8, 1.4, 0], scaleX: [1, 1.04, 0.99, 1.045, 1, 1] }
                : { rotate: 0, scaleX: 1 }
            }
            transition={rumbling ? RUMBLE : { duration: 0.2 }}
          >
            <Rough
              seed={41}
              d="M78 280 C48 290 38 326 52 352 C64 372 96 374 124 368 L232 366 C254 352 260 322 256 292Z"
              fill={INK}
            />
            <Rough
              seed={42}
              d="M118 166 C86 186 68 226 66 268 C65 290 68 300 76 306 C126 326 220 326 262 302 C284 270 278 218 246 186 C228 168 200 160 176 160 C154 158 132 160 118 166Z"
              fill={SHIRT}
            />
            <g>
              <Rough seed={43} d="M96 190 C140 204 206 204 250 191" strokeWidth={6} />
              <Rough seed={44} d="M79 220 C130 238 218 238 269 221" strokeWidth={6} />
              <Rough seed={45} d="M69 252 C124 274 224 274 276 252" strokeWidth={6} />
              <Rough seed={46} d="M67 283 C124 306 220 306 270 284" strokeWidth={6} />
            </g>
          </motion.g>
          {rumbling && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={RUMBLE}>
              <Rough seed={81} d="M48 206 C38 216 54 222 44 234 C36 244 52 250 42 262" />
              <Rough seed={82} d="M28 216 C20 224 32 230 24 240 C18 246 28 252 22 258" strokeWidth={3} />
              <Rough seed={83} d="M304 252 C314 260 300 268 310 278 C318 286 304 292 312 302" />
            </motion.g>
          )}
        </motion.g>

        <motion.g id="head" variants={headBob} style={{ originX: 0.5, originY: 1 }}>
          <Rough
            seed={51}
            d="M112 96 C108 44 146 24 184 26 C226 28 248 58 246 98 C246 142 220 168 182 168 C140 168 114 142 112 96Z"
            fill={SKIN}
          />
          <Rough seed={52} d="M160 156 C174 164 196 164 210 155" strokeWidth={2.5} />
          <Rough
            seed={54}
            d="M112 112 C98 80 100 40 132 20 C150 6 172 12 184 6 C200 0 226 12 238 30 C250 44 252 60 247 78 C238 72 232 62 224 58 C214 68 202 60 194 56 C184 68 170 62 162 58 C156 70 148 74 142 78 C142 90 138 98 134 104 C126 98 118 102 112 112Z"
            fill={INK}
          />
          <Rough seed={53} d="M126 98 C110 88 98 100 104 114 C108 126 122 128 128 120Z" fill={SKIN} />
          <ellipse cx="164" cy="125" rx="11" ry="6.5" fill="#e3a27c" opacity=".55" />
          <ellipse cx="231" cy="125" rx="9" ry="6.5" fill="#e3a27c" opacity=".55" />
          <Rough seed={55} d="M168 84 C174 79 182 79 187 83" />
          <Rough seed={56} d="M212 83 C218 79 225 79 230 84" />
          <Rough seed={57} d="M204 104 C212 110 210 117 201 117" strokeWidth={3} />
          {pose === "push" ? (
            <>
              <Rough seed={58} d="M170 95 L186 103 L170 111" />
              <Rough seed={59} d="M230 95 L215 103 L230 111" />
              <Rough seed={60} d="M188 136 C193 130 197 140 202 134 C206 130 210 138 214 133" />
            </>
          ) : (
            <>
              <motion.g
                animate={{ scaleY: [1, 1, 0.08, 1] }}
                transition={{ duration: 3.6, times: [0, 0.94, 0.97, 1], repeat: Infinity }}
              >
                <ellipse cx="179" cy="102" rx="4.6" ry="6" fill={INK} />
                <ellipse cx="221" cy="102" rx="4.6" ry="6" fill={INK} />
              </motion.g>
              {uneasy ? (
                <>
                  <Rough seed={62} d="M184 136 C189 129 194 139 200 133 C206 128 210 138 217 132" />
                  <Rough
                    seed={63}
                    d="M250 60 C243 72 243 80 250 81 C258 80 257 71 250 60Z"
                    fill="#fffdf8"
                    strokeWidth={2.5}
                  />
                </>
              ) : (
                <Rough seed={61} d="M184 130 C192 143 210 143 217 130" />
              )}
            </>
          )}
        </motion.g>

        <motion.g id="arm-near" variants={nearArm} style={{ originX: 0.6, originY: 0.08 }}>
          <Rough
            seed={71}
            d="M88 246 C82 268 84 288 90 300 C98 316 122 314 125 298 C129 282 128 264 128 248Z"
            fill={SKIN}
          />
          <Rough
            seed={72}
            d="M116 172 C92 188 80 216 80 246 C98 254 118 256 135 252 C140 228 146 208 146 192"
            fill={SHIRT}
          />
          <Rough seed={73} d="M85 222 C100 230 122 232 138 229" strokeWidth={6} />
        </motion.g>
      </motion.g>
    </motion.svg>
  );
}
