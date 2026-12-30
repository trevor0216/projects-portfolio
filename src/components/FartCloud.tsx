"use client";

import { motion } from "motion/react";
import type { Project } from "@/data/projects";
import { billow, circle, CLOUD_BROWNS } from "./cloudShape";
import { Rough } from "./Rough";
import { SwirlLink } from "./SwirlTransition";

export const CLOUD_ASPECT = 236 / 320;
export const CLOUD_STAGGER = 0.26;

const DARK = "#3d2413";

/** A burst of gas: haze behind, a lumpy heap in front, and curls inside. */
function Puff({ seed, color }: { seed: number; color: string }) {
  const lumps = billow(seed);
  return (
    <svg viewBox="0 0 320 236" className="block h-full w-full overflow-visible" aria-hidden="true">
      <g fill={color} opacity=".2">
        {lumps.map((l, i) => (
          <circle key={i} cx={l.x + (i % 3) * 5 - 5} cy={l.y + (i % 2) * 8 - 6} r={l.r + 11} />
        ))}
      </g>
      {lumps.map((l, i) => (
        <Rough key={i} seed={seed * 20 + i} d={circle(l)} stroke={DARK} strokeWidth={5} roughness={1.4} fill={color} />
      ))}
      <g fill={color}>
        <ellipse cx="160" cy="114" rx="112" ry="68" />
        {lumps.map((l, i) => (
          <circle key={i} cx={l.x} cy={l.y} r={l.r - 1} />
        ))}
      </g>
      {/* Creases where the lumps fold over each other. */}
      <g opacity=".45">
        {lumps.map((l, i) => {
          if (i % 2) return null;
          const turn = Math.atan2(l.y - 114, l.x - 160);
          const at = (angle: number, r: number) =>
            `${(l.x + Math.cos(turn + angle) * l.r * r).toFixed(1)} ${(l.y + Math.sin(turn + angle) * l.r * r).toFixed(1)}`;
          return (
            <Rough
              key={i}
              seed={seed * 40 + i}
              d={`M${at(1.2, 0.72)} Q${at(1.9, 0.95)} ${at(2.7, 0.62)}`}
              stroke={DARK}
              strokeWidth={3}
            />
          );
        })}
      </g>
    </svg>
  );
}

type Props = {
  project: Project;
  index: number;
  count: number;
  /** Center of the cloud's resting place, and its width, in stage pixels. */
  x: number;
  y: number;
  width: number;
  /** Where it comes out. */
  from: { x: number; y: number };
  reduced: boolean;
};

export function FartCloud({ project, index, count, x, y, width, from, reduced }: Props) {
  const height = width * CLOUD_ASPECT;
  const color = CLOUD_BROWNS[index % CLOUD_BROWNS.length];
  const away = { x: from.x - x, y: from.y - y };
  const delay = index * CLOUD_STAGGER;

  return (
    <motion.li
      className="absolute"
      style={{ left: x - width / 2, top: y - height / 2, width, height }}
      initial={reduced ? { opacity: 0 } : { ...away, scale: 0, rotate: -50 }}
      animate={
        reduced
          ? { opacity: 1 }
          : {
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              transition: {
                // Sideways is quicker than upward, which bends the path.
                x: { delay, duration: 1.1, ease: [0.12, 0.8, 0.3, 1] },
                y: { delay, duration: 1.45, ease: [0.4, 0.1, 0.2, 1] },
                scale: { delay, duration: 1.3, ease: [0.2, 0.9, 0.3, 1] },
                rotate: { delay, duration: 1.4, ease: "easeOut" },
              },
            }
      }
      exit={
        reduced
          ? { opacity: 0 }
          : {
              ...away,
              scale: 0,
              rotate: -40,
              transition: { duration: 0.5, delay: (count - 1 - index) * 0.07, ease: [0.6, 0, 0.8, 0.4] },
            }
      }
    >
      <motion.div
        className="h-full"
        animate={reduced ? undefined : { y: [0, -9, 0], rotate: [-1.2, 1.2, -1.2] }}
        transition={{ duration: 3.4 + index * 0.45, repeat: Infinity, ease: "easeInOut" }}
      >
        <SwirlLink
          href={`/projects/${project.slug}`}
          color={color}
          aria-label={`Open project: ${project.title}. ${project.subtitle}`}
          className="group block h-full rounded-[45%]"
        >
          <motion.span
            className="relative block h-full"
            whileHover={
              reduced
                ? undefined
                : { scale: 1.1, rotate: [0, -4, 4, -2, 0], transition: { duration: 0.5 } }
            }
            whileTap={{ scale: 0.96 }}
          >
            <Puff seed={index + 1} color={color} />
            <span className="absolute inset-x-[15%] inset-y-[16%] flex flex-col items-center justify-center text-balance text-center font-hand text-[#fffaf0]">
              <span className="line-clamp-2 leading-[0.95]" style={{ fontSize: Math.max(width < 165 ? 14 : 16, width * 0.088) }}>
                {project.title}
              </span>
              <span className="mt-[4%] line-clamp-4 leading-[1.05]" style={{ fontSize: Math.max(width < 165 ? 11 : 12.5, width * 0.056) }}>
                {project.subtitle}
              </span>
            </span>
          </motion.span>
        </SwirlLink>
      </motion.div>
    </motion.li>
  );
}
