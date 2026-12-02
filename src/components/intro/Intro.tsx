"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import EnterButton from "./EnterButton";
import TypedName, { type CursorMode } from "./TypedName";

const Entity = dynamic(() => import("./Entity"), { ssr: false });

const WORDS = ["Prasoon", "Pathak"] as const;
const TOTAL = WORDS.join("").length;
const HOME = "/home";

/** The scene's timeline, in ms. Tune the storytelling here. */
const T = {
  entityIn: 600, // the form starts to materialise out of the black
  cursorIn: 1100, // a cursor appears in the empty frame
  typeStart: 2100, // first letter
  settle: 1100, // after the last letter, before Enter appears
  cursorOut: 2300, // after the last letter, the cursor retires
  exit: 1150, // Enter → homepage
  exitReduced: 450,
};

/**
 * Keystroke rhythm: ms before each letter, as a person would type it — uneven,
 * the doubled O quicker, a breath (and the space bar) between the names.
 * Fixed rather than random so the scene feels the same every time.
 */
const KEYSTROKES = [
  0, 118, 86, 152, 104, 72, 164, // P R A S O O N
  540, //                           space, then P
  96, 138, 82, 156, 112, //         A T H A K
];
const gapBefore = (i: number) => KEYSTROKES[i] ?? 110;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * The opening scene: black, a name that types itself, a floating form behind it,
 * and a single way in.
 */
export default function Intro() {
  const router = useRouter();
  const reduced = usePrefersReducedMotion();

  const [count, setCount] = useState(0);
  const [cursor, setCursor] = useState<CursorMode>("hidden");
  const [entityOn, setEntityOn] = useState(false);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const timers = useRef<number[]>([]);
  const pointer = useRef({ x: 0, y: 0 });
  const leaveAt = useRef<number | null>(null);

  // Mouse parallax: the name drifts a few pixels against the form.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 40, damping: 18, mass: 1 });
  const sy = useSpring(py, { stiffness: 40, damping: 18, mass: 1 });
  const nameX = useTransform(sx, (v) => v * -7);
  const nameY = useTransform(sy, (v) => v * -5);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const finishTyping = useCallback(() => {
    clearTimers();
    setEntityOn(true);
    setCount(TOTAL);
    setCursor("gone");
    setReady(true);
  }, []);

  // The timeline.
  useEffect(() => {
    if (reduced === null) return;
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

    if (reduced) {
      at(150, finishTyping); // no typing: the name simply resolves
      return clearTimers;
    }

    at(T.entityIn, () => setEntityOn(true));
    at(T.cursorIn, () => setCursor("blink"));
    let t = T.typeStart;
    for (let i = 0; i < TOTAL; i++) {
      t += gapBefore(i);
      at(t, () => {
        setCount(i + 1);
        setCursor("typing");
      });
    }
    at(t + 450, () => setCursor("blink"));
    at(t + T.settle, () => setReady(true));
    at(t + T.cursorOut, () => setCursor("gone"));

    return clearTimers;
  }, [reduced, finishTyping]);

  useEffect(() => {
    router.prefetch(HOME);
  }, [router]);

  const enter = useCallback(() => {
    if (leaveAt.current !== null) return;
    clearTimers();
    leaveAt.current = performance.now();
    setLeaving(true);
    window.setTimeout(() => router.push(HOME), reduced ? T.exitReduced : T.exit);
  }, [reduced, router]);

  // Keyboard: Enter fast-forwards the typing, then enters. Escape skips the scene.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return enter();
      if (e.key !== "Enter" || e.repeat) return;
      if ((e.target as HTMLElement | null)?.closest("button")) return; // the button handles itself
      if (ready) enter();
      else finishTyping();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, enter, finishTyping]);

  // Pointer parallax — fine pointers only, and never under reduced motion.
  useEffect(() => {
    if (reduced !== false || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.current.x = x;
      pointer.current.y = y;
      px.set(x);
      py.set(y);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, px, py]);

  return (
    <main className="fixed inset-0 overflow-hidden bg-ink text-paper">
      <h1 className="sr-only">Prasoon Pathak</h1>

      <motion.div
        className="absolute inset-0 origin-center"
        initial={false}
        animate={leaving ? { opacity: 0, scale: reduced ? 1 : 1.08 } : { opacity: 1, scale: 1 }}
        transition={{ duration: (reduced ? T.exitReduced : T.exit) / 1000, ease: [0.7, 0, 0.25, 1] }}
      >
        <div aria-hidden className="intro-atmosphere absolute inset-0" />

        <div
          aria-hidden
          className={`absolute inset-0 transition-[opacity,transform] duration-[3600ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:duration-700 ${
            entityOn ? "scale-100 opacity-100" : "scale-[0.94] opacity-0"
          }`}
        >
          {reduced !== null && <Entity pointer={pointer} leaveAt={leaveAt} reduced={reduced} />}
        </div>

        <div className="absolute inset-0 grid place-items-center px-4">
          <motion.div className="relative" style={{ x: nameX, y: nameY }}>
            <TypedName words={WORDS} count={count} cursor={cursor} />

            <div className="absolute inset-x-0 top-full mt-[clamp(2.75rem,8vh,4.5rem)] flex justify-center">
              <AnimatePresence>
                {ready && <EnterButton key="enter" onEnter={enter} reduced={!!reduced} />}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div aria-hidden className="intro-vignette pointer-events-none absolute inset-0" />
      <div aria-hidden className="intro-grain pointer-events-none absolute inset-0" />
    </main>
  );
}
