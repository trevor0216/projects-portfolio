import rough from "roughjs";
import type { Options } from "roughjs/bin/core";

const generator = rough.generator();

// Rounded so the server and browser always render identical markup.
const round = (d: string) =>
  d.replace(/-?\d+\.\d+(e-?\d+)?/g, (n) => String(Math.round(+n * 10) / 10));

type Props = {
  d: string;
  seed: number;
  /** Sketch the line in, starting after this many seconds. */
  draw?: number;
} & Omit<Options, "seed">;

/** Any SVG path, redrawn as if by hand. A fixed seed keeps the wobble stable. */
export function Rough({ d, seed, draw, ...options }: Props) {
  const drawable = generator.path(d, {
    stroke: "#231f1c",
    strokeWidth: 3.5,
    roughness: 0.9,
    bowing: 0.8,
    fillStyle: "solid",
    ...options,
    seed,
  });
  return generator
    .toPaths(drawable)
    .map((p, i) => (
      <path
        key={i}
        d={round(p.d)}
        stroke={p.stroke}
        strokeWidth={p.strokeWidth}
        fill={p.fill ?? "none"}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...(draw !== undefined && {
          pathLength: 1,
          className: p.fill && p.fill !== "none" ? "ink-fill" : "ink-line",
          style: { animationDelay: `${draw}s` },
        })}
      />
    ));
}
