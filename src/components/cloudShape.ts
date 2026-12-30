export const CLOUD_BROWNS = ["#80512f", "#6d4327", "#8a5a37"] as const;

/** A closed ring of puffs. `radius` can vary per puff to make spiral arms. */
export function puffRing(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  puffs: number,
  radius: (i: number) => number = () => 1,
  turn = 0,
) {
  const point = (i: number) => {
    const angle = turn + ((i % puffs) / puffs) * Math.PI * 2;
    const r = radius(i % puffs);
    return [cx + Math.cos(angle) * rx * r, cy + Math.sin(angle) * ry * r];
  };
  let [px, py] = point(0);
  let d = `M${px.toFixed(1)} ${py.toFixed(1)}`;
  for (let i = 1; i <= puffs; i++) {
    const [x, y] = point(i);
    const bulge = (Math.hypot(x - px, y - py) * 0.56).toFixed(1);
    d += ` A${bulge} ${bulge} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
    [px, py] = [x, y];
  }
  return d + "Z";
}

export type Lump = { x: number; y: number; r: number };

/** Repeatable "random" numbers, so the server and browser draw the same puff. */
function dice(seed: number) {
  let n = seed * 7919 + 17;
  return () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
}

/** A lopsided heap of lumps, sized for a 320 x 236 viewBox. */
export function billow(seed: number): Lump[] {
  const roll = dice(seed);
  const count = 11;
  return Array.from({ length: count }, (_, i) => {
    const angle = ((i + roll() * 0.5) / count) * Math.PI * 2;
    // Bigger lumps on the far side, smaller ones back toward him.
    const far = (1 - Math.cos(angle)) / 2;
    return {
      x: Math.round(160 + Math.cos(angle) * 104),
      y: Math.round(114 + Math.sin(angle) * 62),
      r: Math.round(29 + far * 12 + roll() * 11),
    };
  });
}

export const circle = ({ x, y, r }: Lump) =>
  `M${x - r} ${y} a${r} ${r} 0 1 1 ${r * 2} 0 a${r} ${r} 0 1 1 ${-r * 2} 0Z`;
