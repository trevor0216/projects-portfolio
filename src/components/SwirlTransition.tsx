"use client";

import gsap from "gsap";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { CLOUD_BROWNS, puffRing } from "./cloudShape";

type Swirl = { href: string; from: DOMRect; color: string; reverse: boolean };
const SwirlContext = createContext<(swirl: Swirl) => void>(() => {});

const SIZE = 1000;
/** Every layer is solid at least this far from its center. */
const SOLID = 300;
const COVER_SECONDS = 0.75;
const REVEAL_SECONDS = 0.7;

// Puffs step outward along each of five arms, so the edge spirals as it turns.
const EDGE = puffRing(500, 500, 330, 330, 20, (i) => 1 + (i % 4) * 0.11);

const SPIRAL = [0, 1, 2]
  .map((arm) => {
    const point = (i: number) => {
      const angle = (arm / 3) * Math.PI * 2 + i * 0.3;
      const r = 12 + i * 12;
      return [500 + Math.cos(angle) * r, 500 + Math.sin(angle) * r];
    };
    // Curve through the midpoints, so the line stays smooth at full size.
    let d = `M${point(0).map((n) => n.toFixed(1)).join(" ")}`;
    for (let i = 1; i < 26; i++) {
      const [x, y] = point(i);
      const [nx, ny] = point(i + 1);
      d += ` Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`;
    }
    return d;
  })
  .join(" ");

/** Reports when a navigation has landed. Suspense keeps pages prerenderable. */
function PathWatcher({ onChange }: { onChange: () => void }) {
  const pathname = usePathname();
  useEffect(() => {
    const frame = requestAnimationFrame(() => requestAnimationFrame(onChange));
    return () => cancelAnimationFrame(frame);
  }, [pathname, onChange]);
  return null;
}

export function SwirlProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const overlay = useRef<HTMLDivElement>(null);
  const blob = useRef<HTMLDivElement>(null);
  const state = useRef<"idle" | "covering" | "covered" | "revealing">("idle");
  const spin = useRef(1);
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  const reveal = useCallback(() => {
    if (state.current !== "covered") return;
    state.current = "revealing";
    clearTimeout(timeout.current);

    // The page we left can stay in the DOM, hidden, so pick the visible heading.
    [...document.querySelectorAll<HTMLElement>("[data-page-heading]")]
      .find((el) => el.getClientRects().length > 0)
      ?.focus({ preventScroll: true });

    const done = () => {
      state.current = "idle";
      gsap.set(overlay.current, { autoAlpha: 0 });
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.to(overlay.current, { autoAlpha: 0, duration: 0.25, onComplete: done });
      return;
    }
    const layers = blob.current!.children;
    gsap
      .timeline({ onComplete: done })
      .to(blob.current, {
        scale: 0,
        rotation: `-=${400 * spin.current}`,
        duration: REVEAL_SECONDS,
        ease: "power2.inOut",
      })
      .to(layers[1], { scale: 0.75, rotation: -50 * spin.current, duration: REVEAL_SECONDS, ease: "power1.in" }, 0)
      .to(layers[2], { scale: 0.5, rotation: -110 * spin.current, duration: REVEAL_SECONDS, ease: "power1.in" }, 0);
  }, []);

  const start = useCallback(
    ({ href, from, color, reverse }: Swirl) => {
      if (state.current !== "idle") return;
      state.current = "covering";
      spin.current = reverse ? -1 : 1;
      router.prefetch(href);

      const covered = () => {
        state.current = "covered";
        router.push(href);
        // Never leave a visitor stuck behind the overlay.
        timeout.current = setTimeout(reveal, 5000);
      };
      const root = overlay.current!;
      root.style.setProperty("--swirl", color);
      const { innerWidth: w, innerHeight: h } = window;
      const full = (Math.hypot(w, h) / 2 / SOLID) * 1.04;
      const layers = blob.current!.children;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(layers, { scale: 1, rotation: 0 });
        gsap.set(blob.current, { x: w / 2, y: h / 2, scale: full, rotation: 0 });
        gsap.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, onComplete: covered });
        return;
      }
      gsap.set(root, { autoAlpha: 1 });
      gsap
        .timeline({ onComplete: covered })
        .fromTo(
          blob.current,
          {
            x: from.left + from.width / 2,
            y: from.top + from.height / 2,
            scale: Math.min(from.width, 220) / (SIZE * 0.85),
            rotation: 0,
          },
          { x: w / 2, y: h / 2, scale: full, rotation: 400 * spin.current, duration: COVER_SECONDS, ease: "power2.inOut" },
        )
        .fromTo(
          layers[1],
          { scale: 0.8, rotation: -60 * spin.current },
          { scale: 1, rotation: 0, duration: COVER_SECONDS, ease: "power1.out" },
          0,
        )
        .fromTo(
          layers[2],
          { scale: 0.55, rotation: -130 * spin.current },
          { scale: 1, rotation: 0, duration: COVER_SECONDS, ease: "power1.out" },
          0,
        );
    },
    [reveal, router],
  );

  useEffect(() => () => clearTimeout(timeout.current), []);

  return (
    <SwirlContext value={start}>
      {children}
      <Suspense>
        <PathWatcher onChange={reveal} />
      </Suspense>
      <div ref={overlay} aria-hidden="true" className="invisible fixed inset-0 z-50 overflow-hidden">
        <div
          ref={blob}
          className="absolute will-change-transform"
          style={{ width: SIZE, height: SIZE, left: -SIZE / 2, top: -SIZE / 2 }}
        >
          <svg viewBox="0 0 1000 1000" className="absolute inset-0 overflow-visible">
            <path d={EDGE} fill="#4f2f1a" stroke="#231f1c" strokeWidth="5" />
          </svg>
          <svg viewBox="0 0 1000 1000" className="absolute inset-0 overflow-visible">
            <path d={EDGE} fill="#64401f" />
          </svg>
          <svg viewBox="0 0 1000 1000" className="absolute inset-0 overflow-visible">
            <path d={EDGE} fill="var(--swirl)" />
            <path d={SPIRAL} fill="none" stroke="#4f2f1a" strokeWidth="9" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </SwirlContext>
  );
}

type SwirlLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  href: string;
  color?: string;
  reverse?: boolean;
};

/** A normal link that swirls. New-tab clicks and no-JavaScript visits still work. */
export function SwirlLink({ href, color = CLOUD_BROWNS[0], reverse = false, ...props }: SwirlLinkProps) {
  const start = useContext(SwirlContext);
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    start({ href, color, reverse, from: event.currentTarget.getBoundingClientRect() });
  }
  return <Link href={href} onClick={handleClick} {...props} />;
}
