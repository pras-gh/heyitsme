"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Frames a project visual: plays its CSS motion only while on screen, and tilts a
 * few degrees toward the pointer on desktop. Direct style writes; no re-renders.
 */
export default function VisualFrame({ children, cursorLabel }: { children: ReactNode; cursorLabel?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.dataset.inview = "";
        else delete el.dataset.inview;
      },
      { threshold: 0.2 },
    );
    io.observe(el);

    const tilt =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!tilt) return () => io.disconnect();

    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const px = (e.clientX - b.left) / b.width - 0.5;
      const py = (e.clientY - b.top) / b.height - 0.5;
      el.style.setProperty("--ry", `${(px * 7).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
    };
    const onLeave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-cursor={cursorLabel}
      className="visual-frame relative aspect-[16/10] overflow-hidden rounded-[2px] border border-white/10 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(120,150,210,0.07),transparent_60%),#060607]"
    >
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.7)]" />
    </div>
  );
}
