"use client";

import { motion } from "motion/react";
import { CLOUD_BROWNS } from "./cloudShape";
import { CLOUD_STAGGER } from "./FartCloud";
import { Rough } from "./Rough";

type Point = { x: number; y: number };
type Props = {
  index: number;
  from: Point;
  to: Point & { width: number };
  reduced: boolean;
};

/** The gas between him and a cloud: a thin jet at his end, wide at the cloud. */
export function FartTrail({ index, from, to, reduced }: Props) {
  const color = CLOUD_BROWNS[index % CLOUD_BROWNS.length];
  // Shoots out sideways first, then rises.
  const bend = { x: from.x + (to.x - from.x) * 0.6, y: from.y + (to.y - from.y) * 0.1 };
  const along = (t: number, offset = 0) => {
    const x = (1 - t) ** 2 * from.x + 2 * (1 - t) * t * bend.x + t * t * to.x;
    const y = (1 - t) ** 2 * from.y + 2 * (1 - t) * t * bend.y + t * t * to.y;
    const dx = (1 - t) * (bend.x - from.x) + t * (to.x - bend.x);
    const dy = (1 - t) * (bend.y - from.y) + t * (to.y - bend.y);
    const length = Math.hypot(dx, dy) || 1;
    return { x: x - (dy / length) * offset, y: y + (dx / length) * offset };
  };
  const spread = (t: number) => 5 + to.width * 0.21 * t ** 1.2;
  const line = (points: Point[]) =>
    points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  // Overlapping lumps that swell toward the cloud, nudged side to side.
  const plume = Array.from({ length: 26 }, (_, i) => {
    const t = (i / 25) ** 1.15;
    const wobble = Math.sin(i * 2.4 + index * 1.7);
    return { ...along(t, spread(t) * 0.42 * wobble), r: spread(t) * (0.85 + 0.2 * Math.cos(i * 1.9)) };
  });
  const curl = (t: number, side: number) => {
    const { x, y } = along(t, spread(t) * side);
    const r = 5 + spread(t) * 0.3;
    return `M${x + r * 2} ${y + r * 0.7} C${x + r * 0.6} ${y + r} ${x - r} ${y + r * 0.8} ${x - r} ${y - r * 0.1} C${x - r} ${y - r} ${x + r * 0.5} ${y - r} ${x + r * 0.45} ${y - r * 0.1} C${x + r * 0.4} ${y + r * 0.35} ${x - r * 0.3} ${y + r * 0.3} ${x - r * 0.25} ${y - r * 0.15}`;
  };
  const delay = index * CLOUD_STAGGER;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ transformOrigin: `${from.x}px ${from.y}px` }}
        initial={{ opacity: 0, scale: reduced ? 1 : 0.35 }}
        animate={{
          opacity: 1,
          scale: 1,
          transition: reduced
            ? { duration: 0.3 }
            : {
                // Trails behind the cloud instead of racing ahead of it.
                scale: { duration: 1.2, delay: delay + 0.1, ease: [0.3, 0.6, 0.3, 1] },
                opacity: { duration: 0.8, delay: delay + 0.35 },
              },
        }}
        exit={{ opacity: 0, scale: reduced ? 1 : 0.1, transition: { duration: 0.35 } }}
      >
        <svg className="h-full w-full overflow-visible">
          {/* Opacity sits on the group, so overlapping lumps blend into one haze. */}
          <g fill={color} opacity=".16">
            {plume.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={p.r * 1.3} />
            ))}
          </g>
          <g fill={color} opacity=".24">
            {plume.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={p.r * 0.8} />
            ))}
          </g>
          <g fill={color} opacity=".3">
            {[0.3, 0.46, 0.6].map((t, i) => {
              const p = along(t, spread(t) * (i % 2 ? 1.9 : -1.9));
              return <circle key={t} cx={p.x} cy={p.y} r={5 + i * 3} />;
            })}
          </g>
          <g opacity=".6">
            <Rough seed={300 + index} d={curl(0.38, -0.3)} stroke={color} strokeWidth={2.5} roughness={0.5} />
            <Rough seed={310 + index} d={curl(0.58, 0.45)} stroke={color} strokeWidth={2.5} roughness={0.5} />
          </g>
        </svg>
      </motion.div>
      {!reduced && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.4, delay }}
          >
            {[-0.75, -0.3, 0.15, 0.55].map((a, i) => {
              const [cos, sin] = [-Math.cos(a), Math.sin(a)];
              const at = (r: number) => ({ x: from.x + cos * r, y: from.y + sin * r });
              return (
                <Rough key={a} seed={330 + i} d={line([at(22), at(58 + (i % 2) * 18)])} strokeWidth={4} />
              );
            })}
          </motion.g>
        </svg>
      )}
    </>
  );
}
