"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only cursor: a precise dot (no lag, so aiming never suffers) and a ring
 * that eases behind it, grows over links, and carries a label over `[data-cursor]`.
 * Off on touch devices and under reduced motion, where the system cursor stays.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = dot.current;
    const r = ring.current;
    const l = label.current;
    if (!fine || reduce || !d || !r || !l) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = 0;
    let y = 0;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const t = `translate3d(${x}px, ${y}px, 0)`;
      d.style.transform = t;
      r.style.transform = t;
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      root.classList.add("cursor-on");
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>("a, button, [role='tab'], [data-cursor]");
      const text = target?.dataset.cursor ?? "";
      r.dataset.state = target ? (text ? "label" : "link") : "";
      l.textContent = text;
    };
    const onLeave = () => root.classList.remove("cursor-on");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-cursor", "cursor-on");
    };
  }, []);

  return (
    <div aria-hidden className="cursor-layer">
      <div ref={ring} className="cursor-ring">
        <span ref={label} />
      </div>
      <div ref={dot} className="cursor-dot">
        <span />
      </div>
    </div>
  );
}
