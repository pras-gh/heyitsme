"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/** One-shot fade-up as an element enters the frame. Opacity + transform only. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: reduce ? 0.4 : 1.1, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Headline lines rise out of a mask, one after another — the title-card move. */
export function Lines({
  lines,
  className,
  lineClasses = [],
  delay = 0,
  stagger = 0.12,
  as: Tag = "h2",
}: {
  lines: readonly ReactNode[];
  className?: string;
  /** Extra classes per line, by index (serialisable, so server components can pass it). */
  lineClasses?: readonly string[];
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const reduce = useReducedMotion();
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        // The mask watches the viewport, not the moving line: a line parked below a
        // tight mask is fully clipped and would never count as "in view".
        <motion.span
          key={i}
          className="-mb-[0.14em] block overflow-hidden pb-[0.14em]"
          initial="hidden"
          whileInView="shown"
          viewport={VIEWPORT}
        >
          <motion.span
            className={`block ${lineClasses[i] ?? ""}`}
            variants={{
              hidden: reduce ? { opacity: 0 } : { y: "112%" },
              shown: reduce ? { opacity: 1 } : { y: "0%" },
            }}
            transition={{ duration: reduce ? 0.4 : 1.25, delay: reduce ? 0 : delay + i * stagger, ease: EASE }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}
