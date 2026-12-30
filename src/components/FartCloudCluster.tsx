"use client";

import { AnimatePresence } from "motion/react";
import { projects } from "@/data/projects";
import { CLOUD_ASPECT, FartCloud } from "./FartCloud";
import { FartTrail } from "./FartTrail";

/** Widest a cloud gets, as a share of the free space, for 0 to 6 clouds. */
const SHARE = [0, 0.5, 0.46, 0.42, 0.38, 0.33, 0.33];

/** Resting places beside him, from 0 to 1 across the free space, for 1 to 6 clouds. */
const ARCS: [number, number][][] = [
  [],
  [[0.6, 0.45]],
  [[0.72, 1], [0.12, 0.22]],
  [[0.6, 0.95], [0.25, 0.48], [0.66, 0.05]],
  [[0.66, 0.98], [0.18, 0.76], [0.26, 0.2], [0.76, 0.12]],
  [[0.68, 1], [0.2, 0.92], [0.02, 0.4], [0.4, 0.02], [0.76, 0.44]],
  [[0.66, 1], [0.18, 0.95], [0.72, 0.5], [0, 0.42], [0.34, 0], [0.86, 0.02]],
];

export type Stage = {
  width: number;
  height: number;
  narrow: boolean;
  /** The character's box after he has shuffled aside. */
  jan: { left: number; top: number; width: number; height: number };
};

function restingPlace(i: number, n: number, { width, height, narrow, jan }: Stage) {
  if (narrow) {
    // Two staggered columns: shrink the clouds if a short screen can't stack them.
    const stacked = (jan.top - 66) / ((n - 1) / 2 + 1) / CLOUD_ASPECT;
    const w = Math.min(230, width * 0.47, stacked);
    const h = w * CLOUD_ASPECT;
    const top = h / 2 + 62; // clear of "about me"
    const bottom = jan.top - h / 2 - 4;
    const step = n > 1 ? Math.min(h * 0.95, (bottom - top) / (n - 1)) : 0;
    return { x: width * (i % 2 ? 0.73 : 0.27), y: bottom - i * step, width: w };
  }
  const left = width * 0.03;
  const free = jan.left - left;
  const w = Math.max(140, Math.min(400, free * SHARE[n], (height * 0.4) / CLOUD_ASPECT));
  const h = w * CLOUD_ASPECT;
  const top = height * 0.03 + h / 2;
  const bottom = Math.max(top, height * 0.93 - h / 2);
  const [u, v] = ARCS[n][i];
  return { x: left + w / 2 + u * (free - w), y: top + v * (bottom - top), width: w };
}

export function FartCloudCluster({ out, stage, reduced }: { out: boolean; stage: Stage; reduced: boolean }) {
  const { jan } = stage;
  const bum = { x: jan.left + jan.width * 0.15, y: jan.top + jan.height * 0.72 };
  const places = projects.map((_, i) => restingPlace(i, projects.length, stage));
  return (
    <>
      <AnimatePresence>
        {out &&
          projects.map((project, i) => (
            <FartTrail key={project.slug} index={i} from={bum} to={places[i]} reduced={reduced} />
          ))}
      </AnimatePresence>
      <ul aria-label="Projects">
        <AnimatePresence>
          {out &&
            projects.map((project, i) => (
              <FartCloud
                key={project.slug}
                project={project}
                index={i}
                count={projects.length}
                from={bum}
                reduced={reduced}
                {...places[i]}
              />
            ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
