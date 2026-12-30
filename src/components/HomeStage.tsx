"use client";

import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { projects } from "@/data/projects";
import { AboutButton } from "./AboutButton";
import { Character, type Pose } from "./Character";
import { ClickMeHint } from "./ClickMeHint";
import { ContactNote } from "./ContactNote";
import { CLOUD_STAGGER } from "./FartCloud";
import { FartCloudCluster, type Stage } from "./FartCloudCluster";
import { Rough } from "./Rough";
import { SideInfo } from "./SideInfo";
import { SpeechBubble } from "./SpeechBubble";

const wait = (seconds: number) => new Promise((done) => setTimeout(done, seconds * 1000));

const LINES = {
  hello: "Hi, I'm Jan\u00a0Tai",
  relieved: "Much better. Click one to look\u00a0inside",
};

/** Phones scroll a little rather than squash many clouds together. */
const rows = (projects.length - 1) / 2 + 1;
const minHeights = {
  "--need": `${Math.max(660, Math.round((rows * 112 + 276) / 0.91))}px`,
  "--need-short": `${projects.length > 3 ? 470 : 370}px`,
} as CSSProperties;

/** On wide screens he shuffles right, so the clouds have room on his left. */
const shuffle = (width: number, narrow: boolean) => (narrow ? 0 : width * 0.23);

export function HomeStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const janRef = useRef<HTMLDivElement>(null);
  const introDone = useRef(false);
  const busy = useRef(false);

  const reduced = useReducedMotion() ?? false;
  const x = useMotionValue(0);
  const kick = useMotionValue(0);
  const [stage, setStage] = useState<Stage | null>(null);
  const [visible, setVisible] = useState(false);
  const [pose, setPose] = useState<Pose>("idle");
  // What he's saying. Empty until he arrives.
  const [line, setLine] = useState("");
  // He looks uncomfortable from the moment he stops walking until he lets it out.
  const [uneasy, setUneasy] = useState(false);
  const [hinting, setHinting] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [out, setOut] = useState(false);

  // Measure from layout boxes, which ignore transforms such as the walk-in.
  useEffect(() => {
    const el = stageRef.current!;
    const measure = () => {
      const jan = janRef.current!;
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (!width) return;
      const narrow = width < 768 || width < height * 0.95;
      setStage({
        width,
        height,
        narrow,
        jan: {
          left: jan.offsetLeft + shuffle(width, narrow),
          top: jan.offsetTop,
          width: jan.offsetWidth,
          height: jan.offsetHeight,
        },
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The entrance. It runs once; coming back from a project keeps the scene as it was.
  useEffect(() => {
    if (introDone.current) return;
    let cancelled = false;
    let walk: ReturnType<typeof animate> | undefined;

    async function enter() {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      await wait(still ? 0.1 : 0.5);
      if (cancelled) return;
      if (still) {
        x.set(0);
        setUneasy(true);
        setVisible(true);
      } else {
        const distance = window.innerWidth / 2 + janRef.current!.offsetWidth;
        x.set(-distance);
        setPose("walk");
        setVisible(true);
        walk = animate(x, 0, {
          duration: Math.min(3.4, 1.7 + distance / 700),
          ease: [0.3, 0.3, 0.65, 1],
        });
        await walk;
        if (cancelled) return;
        setPose("idle");
        setUneasy(true);
        await wait(0.35);
        if (cancelled) return;
        setPose("wave");
      }
      setLine(LINES.hello);
      await wait(2.1);
      if (cancelled) return;
      setPose("idle");
      setHinting(true);
      introDone.current = true;
    }
    enter();
    return () => {
      cancelled = true;
      walk?.stop();
    };
  }, [x]);

  // Keep him in the right spot if the window is resized while clouds are out.
  useEffect(() => {
    if (out && stage && !busy.current) x.set(shuffle(stage.width, stage.narrow));
  }, [out, stage, x]);

  async function letOut(on: Stage) {
    const aside = shuffle(on.width, on.narrow);
    setHinting(false);
    setShowInfo(false);
    setUneasy(false);
    if (reduced) {
      x.set(aside);
      setOut(true);
    } else {
      setPose("push");
      animate(x, aside, { duration: 0.6, ease: [0.4, 0, 0.2, 1] });
      await wait(0.5);
      setOut(true);
      for (let i = 0; i < projects.length; i++) {
        animate(kick, [0, 9, 0], { duration: 0.24, ease: "easeOut" });
        await wait(CLOUD_STAGGER);
      }
      await wait(0.25);
      setPose("idle");
    }
    setLine(LINES.relieved);
  }

  async function pullBack() {
    setOut(false);
    if (reduced) {
      x.set(0);
    } else {
      await wait(0.45 + projects.length * 0.07);
      await animate(x, 0, { duration: 0.6, ease: "easeInOut" });
    }
    setUneasy(true);
    setLine(LINES.hello);
    setHinting(true);
  }

  /** Run one scene change at a time, and none before he has finished walking in. */
  async function play(scene: (on: Stage) => Promise<void>) {
    if (busy.current || !introDone.current || !stage) return;
    busy.current = true;
    await scene(stage);
    busy.current = false;
  }

  const toggleProjects = () => play(out ? pullBack : letOut);

  // The clouds and the doodles share the same space, so only one shows at a time.
  function toggleAbout() {
    if (!out) {
      if (!busy.current) setShowInfo(!showInfo);
      return;
    }
    play(async () => {
      await pullBack();
      setShowInfo(true);
    });
  }

  const talking = line !== "";
  // On phones the bubble makes way for whatever is above him.
  const showBubble = talking && !((out || showInfo) && stage?.narrow);

  return (
    <div
      ref={stageRef}
      style={minHeights}
      className="relative min-h-(--need) md:min-h-[540px] [@media(max-height:500px)_and_(orientation:landscape)]:min-h-(--need-short) flex-1 overflow-hidden"
    >
      {talking && <AboutButton open={showInfo} onClick={toggleAbout} />}
      {/* This box stays put when he moves, so it must not catch clicks meant for clouds. */}
      <div
        ref={janRef}
        className="pointer-events-none absolute bottom-[9%] z-10 left-1/2 -ml-[calc(var(--jan)*0.348)] h-(--jan) w-[calc(var(--jan)*0.696)] [--jan:clamp(210px,33vh,300px)] md:[--jan:clamp(240px,46vh,430px)] [@media(max-height:500px)_and_(orientation:landscape)]:[--jan:185px]"
      >
        <motion.div
          className="h-full"
          style={{ x }}
          initial={false}
          animate={{ opacity: visible ? 1 : 0 }}
          transition={{ duration: reduced ? 0.4 : 0 }}
        >
          <motion.div className="relative h-full" style={{ x: kick }}>
            <svg
              viewBox="0 0 320 30"
              className="absolute inset-x-0 -bottom-[3%] w-full overflow-visible"
              aria-hidden="true"
            >
              <Rough seed={2} d="M58 12 C130 7 220 16 286 10" strokeWidth={2.5} />
              <Rough seed={8} d="M110 21 C160 17 200 23 240 19" strokeWidth={2} />
            </svg>
            <button
              type="button"
              onClick={toggleProjects}
              aria-expanded={out}
              aria-label={
                out ? "Jan's stomach. Put the projects back" : "Jan's stomach. Click to see his projects"
              }
              className="pointer-events-auto relative block h-full w-full cursor-pointer touch-manipulation rounded-[40%]"
            >
              <Character pose={pose} uneasy={uneasy} rumbling={hinting && !reduced} />
            </button>
            <div aria-live="polite">
              <AnimatePresence mode="wait">
                {showBubble && <SpeechBubble key={line}>{line}</SpeechBubble>}
              </AnimatePresence>
            </div>
            <AnimatePresence>{hinting && <ClickMeHint key="hint" />}</AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
      <AnimatePresence>{showInfo && <SideInfo key="info" />}</AnimatePresence>
      {talking && <ContactNote />}
      {stage && <FartCloudCluster out={out} stage={stage} reduced={reduced} />}
    </div>
  );
}
